import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { exportPng } from "@workspace/ui/lib/svg-to-png"
import Maker from "./client"
import { analyze } from "./core/chart"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
vi.mock("@workspace/ui/lib/svg-to-png", () => ({ exportPng: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.clearAllMocks()
  vi.unstubAllGlobals()
})

function layout(text: string) {
  const result = analyze(text)
  if (result.kind !== "valid") throw new Error(result.kind)
  return result.chart
}
test("links reports before their manager and preserves peer order", () => {
  const chart = layout(
    '"Lee, Sam",Alex,"Sales, US"\n\nKai,Alex\nAlex,,Director'
  )
  const [sam, kai, alex] = chart.people
  expect(sam).toMatchObject({ name: "Lee, Sam", role: "Sales, US" })
  expect(alex!.children).toEqual([sam, kai])
  expect(sam!.x + chart.box).toBeLessThan(kai!.x)
  expect(alex!.x).toBe((sam!.x + kai!.x) / 2)
  expect(sam!.y).toBeGreaterThan(alex!.y)
  expect(chart.scale).toBe(3)
})
test("accepts pasted tabs, including commas inside cells", () => {
  const data = "A, B\t\tDirector\r\n\t\t\r\n林\tA, B\tDesigner"
  expect(layout(data).people[0]!.children[0]!.name).toBe("林")
  expect(layout('Alex,,CEO\nSam,Alex,"Finance\tCo"').people[1]!.role).toBe(
    "Finance\tCo"
  )
  expect(analyze(",,").kind).toBe("empty")
  expect(layout("A").people[0]!.role).toBe("")
})
test("reports disconnected loops, missing links and malformed data", () => {
  for (const value of ["A\nB,C\nC,B", "A\nB,B"])
    expect(analyze(value).kind).toBe("cycle")
  for (const value of ["A\nB", "A,B\nB,A"])
    expect(analyze(value).kind).toBe("roots")
  for (const value of ['"X,Y', ",,Admin", "A,B,C,D", "A\u0001", '"A\nB",,Role'])
    expect(analyze(value).kind).toBe("invalid")
  expect(analyze("A\nB,Other")).toEqual({ kind: "unknown", name: "Other" })
  expect(analyze("A\n A ,A")).toEqual({ kind: "duplicate", name: "A" })
  expect(analyze("  ")).toEqual({ kind: "empty" })
})
const wide = Array.from({ length: 100 }, (_, i) =>
  i ? "Employee " + i + ",A" : "A"
).join("\n")
test("keeps large trees available as SVG while bounding raster output", () => {
  expect(layout(wide).scale).toBe(0)
  for (const value of [wide + "\nMore,A", "X".repeat(61), "X".repeat(50001)])
    expect(analyze(value).kind).toBe("limit")
})
test("restores an editable chart, disables stale exports and cleans up PNG URLs", async () => {
  const prototype = Object.getPrototypeOf(
    document.createElementNS("http://www.w3.org/2000/svg", "text")
  )
  vi.spyOn(prototype, "getComputedTextLength")
    .mockReturnValueOnce(900)
    .mockReturnValue(45)
  const revokeObjectURL = vi.fn()
  vi.stubGlobal("URL", { createObjectURL: () => "blob:chart", revokeObjectURL })
  const png = new Blob(["PNG"])
  vi.mocked(exportPng).mockRejectedValueOnce(new Error()).mockResolvedValue(png)
  render(<Maker messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const edit = (value: string) =>
    fireEvent.change(screen.getByLabelText(m.data), { target: { value } })
  expect(
    screen.getByRole("img").querySelector("text")?.hasAttribute("textLength")
  ).toBe(true)
  expect(screen.getByRole("img").querySelector("desc")?.textContent).toContain(
    "Alex → Sam (Sales lead)"
  )
  click(m.size)
  click(m.fit)
  click(m.png)
  expect((await screen.findByRole("alert")).textContent).toBe(m.failed)
  click(m.png)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(png, "org-chart.png")
  )
  expect(revokeObjectURL).toHaveBeenCalledTimes(2)
  click(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(m.data))
  fireEvent.paste(screen.getByRole("textbox"))
  click(m.example)
  edit("A\nB,$&")
  expect(screen.getByRole("alert").textContent).toContain("$&")
  expect(screen.queryByRole("img")).toBeNull()
  edit("A\nB")
  expect(screen.getByRole("alert").textContent).toBe(m.roots)
  edit("A")
  click(m.size)
  click(m.fit)
  const input = screen.getByRole<HTMLTextAreaElement>("textbox")
  const view = screen.getByRole("region")
  view.scrollTop = 500
  input.setSelectionRange(1, 1)
  fireEvent.paste(input)
  expect(view.scrollTop).toBe(500)
  input.select()
  fireEvent.paste(input)
  expect(view.scrollTop).toBe(0)
  edit(wide)
  const centered = view.scrollLeft
  expect(centered).toBeGreaterThan(0)
  view.scrollLeft = 0
  input.select()
  fireEvent.paste(input)
  expect(view.scrollLeft).toBe(centered)
  click(m.fit)
  click(m.size)
  expect(
    screen.getByRole("button", { name: m.png }).hasAttribute("disabled")
  ).toBe(true)
  click(m.svg)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "org-chart.svg")
  )
})
