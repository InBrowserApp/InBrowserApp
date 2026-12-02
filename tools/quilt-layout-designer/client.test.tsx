// @vitest-environment jsdom
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import english from "./messages/en.json"
import { decodeBlock, parsePattern } from "./pattern"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

const title = "Quilt Layout Designer"
const storage = "inbrowser:quilt-layout"
function setup() {
  return render(<Client messages={english} lang="en" title={title} />)
}
function button(name: string) {
  return screen.getByRole("button", { name })
}
function stored() {
  return parsePattern(localStorage.getItem(storage)!)
}
function chart() {
  return screen.getByRole("application", { name: english.chart })
}
function project() {
  fireEvent.keyDown(button(english.project), { key: "ArrowDown" })
}

afterEach(() => {
  cleanup()
  localStorage.clear()
  vi.restoreAllMocks()
  vi.clearAllMocks()
})

it("rotates triangle blocks, chooses fabrics, and erases with a recoverable stroke", () => {
  setup()
  fireEvent.click(button(english.rotate))
  fireEvent.change(screen.getByLabelText(english.primary), {
    target: { value: "2" },
  })
  fireEvent.change(screen.getByLabelText(english.secondary), {
    target: { value: "3" },
  })
  fireEvent.keyDown(chart(), { key: " " })
  expect(decodeBlock(stored().cells[0]!)).toEqual({
    shape: "hst",
    first: 2,
    second: 3,
    rotation: 1,
  })
  fireEvent.click(button(english.eraser))
  fireEvent.keyDown(chart(), { key: "Enter" })
  expect(stored().cells[0]).toBe(0)
  fireEvent.click(button(english.undo))
  expect(decodeBlock(stored().cells[0]!)).toMatchObject({ second: 3 })
  fireEvent.keyDown(chart(), { key: "z", ctrlKey: true, shiftKey: true })
  expect(stored().cells[0]).toBe(0)
  fireEvent.click(button(english.square))
  expect(screen.queryByLabelText(english.secondary)).toBeNull()
  fireEvent.click(button(english.fill))
  fireEvent.keyDown(chart(), { key: " " })
  expect(decodeBlock(stored().cells[0]!)).toEqual({ shape: "square", first: 2 })
  fireEvent.click(button(english.pan))
  fireEvent.change(screen.getByLabelText(english.primary), {
    target: { value: "4" },
  })
  expect(button(english.pencil).getAttribute("aria-pressed")).toBe("true")
  fireEvent.click(button(english.zoomIn))
  fireEvent.click(button(english.zoomOut))
  fireEvent.click(button(english.fit))
})

it("edits a used fabric, adds a custom fabric once, and applies dimensions", () => {
  const { unmount } = setup()
  fireEvent.change(screen.getByLabelText("Change A color"), {
    target: { value: "#112233" },
  })
  expect(stored().palette[0]).toBe("#112233")
  fireEvent.change(screen.getByLabelText(english.customColor), {
    target: { value: "#332211" },
  })
  fireEvent.click(button(english.addColor))
  fireEvent.click(button(english.addColor))
  expect(stored().palette.filter((hex) => hex === "#332211")).toHaveLength(1)
  fireEvent.change(screen.getByLabelText(english.width), {
    target: { value: "8" },
  })
  fireEvent.change(screen.getByLabelText(english.unit), {
    target: { value: "centimeter" },
  })
  fireEvent.change(screen.getByLabelText(english.size), {
    target: { value: "12.5" },
  })
  fireEvent.click(button(english.resize))
  expect(screen.getByText("100 × 100 cm")).toBeDefined()
  unmount()
  setup()
  expect(screen.getByText("100 × 100 cm")).toBeDefined()
})

it("keeps the existing layout after a failed import and reopens an exported project", async () => {
  const { container } = setup()
  const sample = stored()
  project()
  fireEvent.click(screen.getByRole("menuitem", { name: english.save }))
  const [blob, filename] = vi.mocked(downloadBlob).mock.calls[0]!
  project()
  fireEvent.click(screen.getByRole("menuitem", { name: english.newChart }))
  expect(screen.getByText(english.empty)).toBeDefined()
  const input = container.querySelector<HTMLInputElement>('input[type="file"]')!
  vi.spyOn(input, "click")
  project()
  fireEvent.click(screen.getByRole("menuitem", { name: english.open }))
  expect(input.click).toHaveBeenCalledOnce()
  fireEvent.change(input, { target: { files: [new File(["{}"], "bad.json")] } })
  expect((await screen.findByRole("alert")).textContent).toBe(
    english.invalidProject
  )
  expect(stored().cells.some(Boolean)).toBe(false)
  fireEvent.change(input, {
    target: { files: [new File([await blob.text()], filename)] },
  })
  await waitFor(() => expect(stored()).toEqual(sample))
  project()
  fireEvent.click(screen.getByRole("menuitem", { name: english.example }))
  expect(stored()).toEqual(sample)
  vi.spyOn(window, "open").mockReturnValue(null)
  fireEvent.click(button(english.print))
  expect(screen.getByRole("alert").textContent).toBe(english.printUnavailable)
})

it("preserves the physical size when switching between inches and centimeters", () => {
  setup()
  fireEvent.change(screen.getByLabelText(english.unit), {
    target: { value: "centimeter" },
  })
  expect(screen.getByLabelText(english.size)).toHaveProperty("value", "15.24")
  fireEvent.click(button(english.resize))
  expect(screen.getByText("91.44 × 121.92 cm")).toBeDefined()
  fireEvent.change(screen.getByLabelText(english.unit), {
    target: { value: "inch" },
  })
  expect(screen.getByLabelText(english.size)).toHaveProperty("value", "6")
  fireEvent.click(button(english.resize))
  expect(screen.getByText("36 × 48 in")).toBeDefined()
})
