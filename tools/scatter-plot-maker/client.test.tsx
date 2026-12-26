import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Maker from "./client"
import m from "./messages/en.json"
import { analyze } from "./core/scatter"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.clearAllMocks()
  vi.unstubAllGlobals()
})

test("uses proportional spacing, preserves repeats and separates groups", () => {
  const data = analyze(
    'Distance,Time,Group\n1,6,A\n2,8,"B,C"\n5,15,A\n5,15,A',
    "en",
    true,
    false
  )
  expect(data.kind).toBe("valid")
  if (data.kind !== "valid") return
  const [a, b, c, d] = data.points
  expect((c!.x - b!.x) / (b!.x - a!.x)).toBeCloseTo(3)
  expect(c).toEqual(d)
  expect(data.groups).toEqual(["A", "B,C"])
  expect(b!.text).toBe("B,C · Distance = 2 · Time = 8")
  expect(data.x.name).toBe("Distance")
  expect(data.y.name).toBe("Time")
})
test("plots constant axes, close measurements and unlabelled decimal commas", () => {
  expect(analyze("0;0\n0;0", "en", false, false)).toMatchObject({
    points: [
      { x: 0.5, y: 0.5 },
      { x: 0.5, y: 0.5 },
    ],
  })
  expect(
    analyze("999999999.9998,0\n999999999.9999,0", "en", false, false)
  ).toMatchObject({ points: [{ x: 0 }, { x: 1 }] })
  expect(analyze("1,5;−3,5\n2,5;-4,5", "de", false, true)).toMatchObject({
    points: [{ text: "X = 1,5 · Y = -3,5" }, { text: "X = 2,5 · Y = -4,5" }],
  })
  expect(analyze("X\tY\n2\t-2\n4\t-4", "en", true, true)).toMatchObject({
    points: [
      { x: 0.5, y: 0.5 },
      { x: 1, y: 0 },
    ],
  })
})
test("keeps semicolons in group names and reports source rows across blank lines", () => {
  expect(analyze("\n1,2,A;Q\n3,4,B;Q\n\n", "en", false, false)).toMatchObject({
    groups: ["A;Q", "B;Q"],
  })
  expect(analyze("sep=;\nX;Y\n1;2\n3;bad", "en", true, false)).toEqual({
    kind: "invalid",
    row: 4,
  })
  expect(analyze("\nX,Y\n1,2\n\n3,", "en", true, false)).toEqual({
    kind: "invalid",
    row: 5,
  })
})
test("reports invalid headers, malformed tables, size limits and invalid coordinates", () => {
  const kind = (text: string) => analyze(text, "en", true, false).kind
  expect(kind("")).toBe("empty")
  for (const s of ["sep=;\n\n", 'a,b\n"oops', "A,B,C,D\n1,2,3,4"])
    expect(kind(s)).toBe("format")
  expect(analyze("1.5;2\n3;4\n5;6", "de", true, false).kind).toBe("header")
  for (const s of ["1,2\n3,4", "x,,z"]) expect(kind(s)).toBe("header")
  for (const s of [
    "0".repeat(50001),
    "x,y\n2,4",
    "a".repeat(25) + ",y\n3,4\n5,6",
    "x,y,g\n1,2,A\n3,4," + "g".repeat(25),
    "a,b\n" + "1,2\n".repeat(501),
  ])
    expect(kind(s)).toBe("limit")
  expect(kind("x,y,g\n1,2,A\n3,4,B\n5,6,C\n7,8,D\n8,9,E")).toBe("groups")
  for (const s of [
    "a,b\n1,2\n4,",
    "a,b\n1,2\n4",
    "a,b\n1,2\n0.00001,1",
    "a,b,g\n1,2,A\n1,2,",
  ])
    expect(analyze(s, "en", true, false)).toEqual({ kind: "invalid", row: 3 })
  expect(analyze("1,2\n4,x", "en", false, false)).toEqual({
    kind: "invalid",
    row: 2,
  })
})
test("plots multiple series, escapes XML and recovers after an export failure", async () => {
  const prototype = Object.getPrototypeOf(
    document.createElementNS("http://www.w3.org/2000/svg", "text")
  )
  vi.spyOn(prototype, "getComputedTextLength")
    .mockReturnValueOnce(900)
    .mockReturnValue(30)
  const create = vi.fn(() => "blob:local")
  const revoke = vi.fn()
  vi.stubGlobal("URL", { createObjectURL: create, revokeObjectURL: revoke })
  vi.stubGlobal(
    "Image",
    class {
      naturalWidth = 540
      naturalHeight = 558
      decode = async () => {}
    }
  )
  const drawImage = vi.fn()
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    drawImage,
  } as unknown as CanvasRenderingContext2D)
  const blob = new Blob(["test"])
  vi.spyOn(HTMLCanvasElement.prototype, "toBlob")
    .mockImplementationOnce((cb) => cb(null))
    .mockImplementation((cb) => cb(blob))
  render(<Maker lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  expect(screen.getByRole("img").querySelectorAll("title")).toHaveLength(14)
  expect(
    screen.getByRole("img").querySelector("text")?.getAttribute("textLength")
  ).toBeTruthy()
  click(m.png)
  expect((await screen.findByRole("alert")).textContent).toBe(m.failed)
  fireEvent.click(screen.getByLabelText(m.zero))
  expect(screen.queryByRole("alert")).toBeNull()
  click(m.png)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(blob, "scatter-plot.png")
  )
  expect(revoke).toHaveBeenCalledTimes(2)
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.example)
  change(m.title, "X".repeat(46))
  expect(screen.getByRole("alert").textContent).toBe(m.limit)
  change(m.title, "")
  change(m.data, "x,y\n1,2\n3,bad")
  expect(screen.getByRole("alert").textContent).toBe(
    m.invalid.replace("{row}", "3")
  )
  change(m.data, "1,2\n3,4")
  expect(screen.getByRole("alert").textContent).toBe(m.header)
  fireEvent.click(screen.getByLabelText(m.names))
  expect(screen.getByRole("img").querySelectorAll("title")).toHaveLength(2)
  change(m.title, "a & b")
  change(m.data, "1,2,<script>\n3,4,<script>")
  click(m.svg)
  const [file, name] = vi.mocked(downloadBlob).mock.calls.at(-1)!
  expect(name).toBe("scatter-plot.svg")
  const xml = await file.text()
  expect(xml).toContain("&lt;script&gt;")
  expect(xml).toContain("a &amp; b")
})
