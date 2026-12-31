import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { convert, type Result } from "./core/library"
import Client from "./client"
import { example } from "./example"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const file = (xml: string) => new File([xml], "Library.xml")
const wrap = (s: string) =>
  "<plist><dict><key>Tracks</key><dict>" + s + "</dict></dict></plist>"
const track = (id: number) =>
  "<key>" +
  id +
  "</key><dict><key>Track ID</key><integer>" +
  id +
  "</integer></dict>"

test("reads sparse metadata across UTF-8 chunks and keeps paths private", async () => {
  const title = "京".repeat(90000)
  const xml = example
    .replace("Harbour Lights", title + " &amp; <![CDATA[<sky>]]>")
    .replace("Studio 7", '=1+2;@text, "A"')
    .replace(
      "<key>Rating",
      "<key>Location</key><string>file:///private</string><key>Rating"
    )
  const r = await convert(file(xml))
  if ("error" in r) throw Error(r.error)
  const all = r.groups[0]!
  expect(all.preview[0]![0]).toHaveLength(512)
  const s = await all.file.text()
  expect(s).toContain(title + ' & <sky>,"\'=1+2;\'@text, ""A"""')
  expect(s).toContain(",180000,80,")
  expect(s).not.toContain("private")
})
test("reports missing items including entries with no ID and ignores folders", async () => {
  const r = await convert(
    file(
      example
        .replace(
          "<key>Playlists</key><array>",
          "<key>Playlists</key><array><dict><key>Folder</key><true/></dict>"
        )
        .replace(
          "<key>Playlist Items</key><array>",
          "<key>Playlist Items</key><array><dict/><dict><key>Track ID</key><integer>99</integer></dict>"
        )
    )
  )
  expect(r).toMatchObject({
    groups: [{ total: 2 }, { name: "Weekend", missing: 2, total: 3 }],
  })
})
test("rejects incomplete, inconsistent, unrelated or oversized XML", async () => {
  for (const bad of [
    "<other/>",
    wrap("unexpected" + track(1)),
    example.replace(
      "<key>Playlists</key><array>",
      "<key>Playlists</key><array><key>bad</key>"
    ),
    "<plist/>",
    wrap("<key>1</key>"),
    wrap(track(1) + track(1)),
    wrap(track(1).replace("integer>1", "integer>2")),
    example.slice(0, -4),
    example.replace("<integer>7", "<integer>7.2"),
    example.replace("Window Seat", "&unknown;"),
    example.replace(
      "<key>Album",
      "<key>Name</key><string>duplicate</string><key>Album"
    ),
    "<!DOCTYPE plist [<!ENTITY x 'y'>]>" + wrap(""),
  ]) {
    expect(await convert(file(bad))).toEqual({ error: "invalid" })
  }
  expect(await convert(file(wrap("")))).toEqual({ error: "empty" })
  expect(await convert({ size: 129 * 1024 ** 2 } as File)).toEqual({
    error: "large",
  })
  const repeated = example
    .replace("Window Seat", "京".repeat(55000))
    .replace(
      "<key>Playlist Items</key><array>",
      "<key>Playlist Items</key><array>" +
        "<dict><key>Track ID</key><integer>42</integer></dict>".repeat(900)
    )
  expect(await convert(file(repeated))).toEqual({ error: "large" })
})
test("switches between all tracks and a playlist with repeats, replaces and clears", async () => {
  vi.stubGlobal(
    "Worker",
    class {
      onmessage!: (e: MessageEvent<Result>) => void
      async postMessage(f: File) {
        this.onmessage(new MessageEvent("message", { data: await convert(f) }))
      }
      terminate() {}
    }
  )
  const { container } = render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  await screen.findByText("Window Seat")
  fireEvent.click(screen.getByText(m.download))
  expect(vi.mocked(downloadBlob).mock.calls[0]![1]).toBe("itunes-library.csv")
  const choose = () =>
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "1" } })
  choose()
  expect(screen.getAllByText("Window Seat")).toHaveLength(2)
  fireEvent.click(screen.getByText(m.download))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[1]!
  expect(name).toBe("itunes-playlist-1.csv")
  expect(
    (await blob.text())
      .trim()
      .split("\r\n")
      .slice(1)
      .map((l) => l.split(",")[0])
  ).toEqual(["Window Seat", "Harbour Lights", "Window Seat"])
  const load = (s: string) =>
    fireEvent.change(container.querySelector("input")!, {
      target: { files: [file(s)] },
    })
  load(
    example.replace(
      /<key>Playlist Items<\/key>[\s\S]*?<\/array>/,
      "<key>Playlist Items</key><array><dict/></array>"
    )
  )
  await screen.findByRole("combobox")
  choose()
  expect(screen.queryByText(m.download)).toBeNull()
  expect(screen.getByText(m.missing)).toBeTruthy()
  load(wrap(Array.from({ length: 12 }, (_, i) => track(i)).join("")))
  await screen.findByText("12")
  expect(container.querySelectorAll("tbody tr")).toHaveLength(10)
  expect(screen.getByText(m.preview, { exact: false })).toBeTruthy()
  load("<doc/>")
  await screen.findByText(m.invalid)
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.chooseFile)).toBeTruthy()
})
test("distinguishes inaccessible files from malformed XML", async () => {
  const xml = file(example)
  vi.spyOn(xml, "slice").mockImplementation(() => {
    throw new DOMException("Unavailable", "NotReadableError")
  })
  expect(await convert(xml)).toEqual({ error: "error" })
})
test("reports worker startup failure", () => {
  vi.stubGlobal("Worker", undefined)
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText(m.error)).toBeTruthy()
})
