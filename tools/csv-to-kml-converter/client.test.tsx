import { afterEach, expect, test, vi } from "vitest"
import { act, cleanup, render, screen, fireEvent } from "@testing-library/react"
import { parse } from "@workspace/record-csv/coordinates"
import { convert, type Kind } from "./core/convert"
import Client from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})
function run(text: string, kind: Kind = "placemarks") {
  const t = parse(text, m, "").table!
  return convert(t, t.mapping, kind)
}
function doc(xml: string) {
  const parsed = new DOMParser().parseFromString(xml, "application/xml")
  expect(parsed.documentElement.namespaceURI).toBe(
    "http://www.opengis.net/kml/2.2"
  )
  return parsed
}
test("preserves coordinate order, absolute altitude and plain text descriptions", () => {
  const x = run(
    'name,lat,lon,alt,notes\n"A, B & C",+.5,180,0,"<img src=x> & café"\n,-90,-180,,'
  )
  const d = doc(x.xml!)
  expect(d.querySelector("name")?.textContent).toBe("A, B & C")
  const html = d.querySelector("description")!.textContent!
  const balloon = new DOMParser().parseFromString(html, "text/html").body
  expect(balloon.children).toHaveLength(0)
  expect(balloon.textContent).toBe("<img src=x> & café")
  expect(d.querySelectorAll("altitudeMode")).toHaveLength(1)
  expect(d.querySelector("altitudeMode")?.textContent).toBe("absolute")
  expect(
    Array.from(d.querySelectorAll("coordinates"), (e) => e.textContent)
  ).toEqual(["180,0.5,0", "-180,-90"])
  expect(d.querySelector("LineString")).toBeNull()
})
test("keeps the full ordered ground path separate from the first five preview points", () => {
  const x = run(
    "lat;lon;ele\n48,12;-2,34;23\n1;2;-3\n3;4;5\n5;6;\n7;8;\n9;10;",
    "path"
  )
  expect(x.count).toBe(6)
  const preview = doc(x.preview!)
  expect(preview.querySelectorAll("Point")).toHaveLength(5)
  expect(preview.querySelector("LineString coordinates")?.textContent).toBe(
    "-2.34,48.12 2,1 4,3 6,5 8,7"
  )
  expect(
    doc(x.xml!).querySelector("LineString coordinates")?.textContent
  ).toMatch(/ 10,9$/)
})
test("prevents one-point paths and partial exports", () => {
  expect(run("1,2", "path").error).toBe("shortPath")
  expect(run("1,2\n3,181")).toEqual({ error: "badLon", row: 2 })
  expect(run("lat,lon,altitude\n1,2,bad").error).toBe("badEle")
  expect(run("lat,lon,time\n1,2,bad").count).toBe(1)
})
test("offers a live example, skips optional fields, downloads KML and clears", async () => {
  const url = vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:test")
  vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {})
  const click = vi
    .spyOn(HTMLAnchorElement.prototype, "click")
    .mockImplementation(() => {})
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  const preview = () =>
    screen.getByLabelText<HTMLTextAreaElement>(m.preview).value
  expect(preview()).toContain("<description>")
  fireEvent.change(screen.getByLabelText(m.description), {
    target: { value: "-1" },
  })
  expect(preview()).not.toContain("<description>")
  fireEvent.change(screen.getByLabelText(m.type), { target: { value: "path" } })
  expect(preview()).toContain("LineString")
  fireEvent.click(screen.getByText(m.download))
  expect(click).toHaveBeenCalled()
  const blob = url.mock.calls[0]![0] as Blob
  expect(blob.type).toBe("application/vnd.google-earth.kml+xml")
  expect(await blob.text()).toBe(preview())
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.queryByLabelText(m.preview)).toBeNull()
})
test("loads a UTF-8 file, exposes header and delimiter overrides, and prevents stale downloads on failure", async () => {
  const { container } = render(<Client lang="en" messages={m} />)
  const input = container.querySelector("input[type=file]")!
  const open = (bytes: BlobPart) =>
    fireEvent.change(input, {
      target: { files: [new File([bytes], "locations.csv")] },
    })
  open("lat;lon\n1;2\n3;4")
  await screen.findByLabelText(m.preview)
  fireEvent.change(screen.getByLabelText(m.delimiter), {
    target: { value: ";" },
  })
  fireEvent.click(screen.getByLabelText(m.header))
  screen.getByText(m.badLat.replace("{row}", "1"))
  fireEvent.click(screen.getByLabelText(m.header))
  screen.getByLabelText(m.preview)
  open(new Uint8Array([255]))
  await screen.findByText(m.readError)
  expect(screen.queryByLabelText(m.preview)).toBeNull()
  expect(screen.getByText(m.download).hasAttribute("disabled")).toBe(true)
  const area = screen.getByLabelText<HTMLTextAreaElement>(m.source)
  area.select()
  fireEvent.paste(area)
  fireEvent.change(area, { target: { value: "1,2\n".repeat(6) } })
  screen.getByText(m.partial)
  fireEvent.change(area, { target: { value: "" } })
  screen.getByText(m.prompt)
  open("x".repeat(2 ** 21 + 1))
  await screen.findByText(m.readError)
})

test("blocks export while loading and ignores a file superseded by an edit", async () => {
  const { container } = render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  const file = new File(["1,2"], "new.csv")
  let finish!: (value: ArrayBuffer) => void
  const read = new Promise<ArrayBuffer>((resolve) => {
    finish = resolve
  })
  vi.spyOn(file, "arrayBuffer").mockReturnValue(read)
  fireEvent.change(container.querySelector("input[type=file]")!, {
    target: { files: [file] },
  })
  expect(screen.queryByLabelText(m.preview)).toBeNull()
  for (const action of [m.download, m.copy])
    expect(
      screen.getByRole("button", { name: action }).hasAttribute("disabled")
    ).toBe(true)
  fireEvent.change(screen.getByLabelText(m.source), {
    target: { value: "3,4" },
  })
  await act(async () => {
    finish(new TextEncoder().encode("1,2").buffer)
    await read
  })
  expect(screen.getByLabelText<HTMLTextAreaElement>(m.preview).value).toContain(
    ">4,3<"
  )
})
