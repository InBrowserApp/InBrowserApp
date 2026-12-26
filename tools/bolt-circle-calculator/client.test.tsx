import {
  cleanup,
  render,
  screen,
  fireEvent,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { initial, calculate, convert, fixed } from "./core/layout"
import { drawing } from "./dxf"
import Tool from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)

test("six positions and the adjacent chord agree with a 100 mm bolt circle", () => {
  const layout = calculate(initial, "mm", "pcd", false, "en").layout!
  expect(layout.spacing).toBeCloseTo(50, 10)
  expect(layout.step).toBe(60)
  expect(layout.positions.map((p) => [fixed(p.x), fixed(p.y)])).toEqual([
    ["50", "0"],
    ["25", "43.30127019"],
    ["-25", "43.30127019"],
    ["-50", "0"],
    ["-25", "-43.30127019"],
    ["25", "-43.30127019"],
  ])
})
test("recovers an odd PCD and translates a clockwise layout from a negative first angle", () => {
  const layout = calculate(
    {
      ...initial,
      count: "５",
      start: "-90",
      centerX: "10",
      centerY: "-3",
      size: String(80 * Math.sin(Math.PI / 5)),
    },
    "mm",
    "spacing",
    true,
    "en"
  ).layout!
  expect(layout.pcd).toBeCloseTo(80, 10)
  expect(layout.positions.map((p) => p.angle)).toEqual([270, 198, 126, 54, 342])
  expect(layout.positions[0]!.x).toBeCloseTo(10)
  expect(layout.positions[0]!.y).toBeCloseTo(-43)
})
test("round trips local dimensions with blank optional fields", () => {
  const input = { ...initial, centerX: "-25,4", centerY: "", size: "50,8" }
  const inches = convert(input, "in", "de")
  expect(inches).toEqual({ ...input, size: "2", centerX: "-1" })
  expect(convert(inches, "mm", "de")).toEqual(input)
  const layout = calculate(inches, "in", "pcd", false, "de").layout!
  expect(layout.positions[0]).toMatchObject({ x: 0, y: 0 })
})
test("checks invalid dimensions and distinguishes touching holes from overlaps", () => {
  expect(
    calculate(
      {
        size: "0",
        hole: "-1",
        start: "361",
        count: "2.5",
        centerX: "1e7",
        centerY: "-1000001",
      },
      "mm",
      "pcd",
      false,
      "en"
    ).errors
  ).toEqual({
    size: "lengthError",
    hole: "lengthError",
    start: "angleError",
    count: "countError",
    centerX: "centerError",
    centerY: "centerError",
  })
  expect(
    calculate({ ...initial, count: "360" }, "mm", "pcd", false, "en").layout!
      .positions
  ).toHaveLength(360)
  for (const count of ["x", "1", "361"])
    expect(
      calculate({ ...initial, count }, "mm", "pcd", false, "en").layout
    ).toBeUndefined()
  expect(
    calculate({ ...initial, hole: "50" }, "mm", "pcd", false, "en").layout!
      .overlap
  ).toBe(false)
  expect(
    calculate({ ...initial, hole: "50.1" }, "mm", "pcd", false, "en").layout!
      .overlap
  ).toBe(true)
})
test("DXF carries inch units and only actual hole circles", () => {
  const layout = calculate(
    { ...initial, hole: "0.25", size: "4", count: "4" },
    "in",
    "pcd",
    false,
    "en"
  ).layout!
  const dxf = drawing(layout, "in")
  expect(dxf).toMatch(/\$INSUNITS\r?\n70\r?\n1\r?\n/)
  expect(dxf.match(/\nCIRCLE\r?\n/g)).toHaveLength(4)
  expect(dxf.match(/\n40\r?\n0.125\r?\n/g)).toHaveLength(4)
})
const change = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
const click = (label: string) =>
  fireEvent.click(screen.getByRole("button", { name: label }))
test("changes measurement and units, suppresses invalid output and resets", () => {
  render(<Tool messages={m} lang="en" />)
  expect(screen.getAllByRole("row")).toHaveLength(7)
  click(m.pcd)
  click(m.spacing)
  expect((screen.getByLabelText(m.spacing) as HTMLInputElement).value).toBe(
    "50"
  )
  change(m.unit, "in")
  change(m.direction, "cw")
  change(m.count, "20")
  expect(screen.getAllByRole("row")).toHaveLength(21)
  change(m.hole, "0.01")
  change(m.hole, "3")
  screen.getByText(m.overlap)
  expect(screen.queryByText(m.dxf)).toBeNull()
  change(m.count, "0")
  screen.getByText(m.countError)
  expect(screen.queryByText(m.csv)).toBeNull()
  click(m.pcd)
  click(m.reset)
  click(m.csv)
  expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "bolt-circle.csv")
})
test("switching dimensions preserves the pattern during invalid edits and at limits", () => {
  render(<Tool messages={m} lang="en" />)
  const size = () => screen.getAllByRole("textbox")[1] as HTMLInputElement
  change(m.hole, "-1")
  click(m.spacing)
  expect(size().value).toBe("50")
  fireEvent.change(screen.getAllByRole("textbox").at(-1)!, {
    target: { value: "8" },
  })
  expect(screen.getAllByRole("row")[1]!.children[2]!.textContent).toBe("50")
  click(m.reset)
  change(m.pcd, "0.001")
  click(m.spacing)
  expect(size().value).toBe("0.001")
  expect(screen.getAllByRole("row")).toHaveLength(7)
  change(m.pcd, "")
  click(m.spacing)
  expect(
    screen.getByRole("button", { name: m.spacing }).getAttribute("aria-pressed")
  ).toBe("true")
})
test("copies coordinates and retries failed DXF downloads", async () => {
  const writeText = vi.fn()
  const old = Object.getOwnPropertyDescriptor(navigator, "clipboard")
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText },
    configurable: true,
  })
  try {
    render(<Tool messages={m} lang="sv" />)
    click(m.copy)
    await screen.findByText(m.copied)
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("3\t120\t-25\t43,30127019")
    )
    change(m.hole, "6")
    vi.mocked(downloadBlob).mockImplementationOnce(() => {
      throw new Error("failed")
    })
    click(m.dxf)
    await screen.findByText(m.dxfError)
    click(m.dxf)
    await waitFor(() => expect(screen.queryByText(m.dxfError)).toBeNull())
    expect(downloadBlob).toHaveBeenCalledWith(
      expect.any(Blob),
      "bolt-circle.dxf"
    )
  } finally {
    if (old) Object.defineProperty(navigator, "clipboard", old)
    else Reflect.deleteProperty(navigator, "clipboard")
  }
})
