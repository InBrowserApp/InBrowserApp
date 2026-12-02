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
import messages from "./messages/en.json"
import { parsePattern } from "./pattern"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

const key = "inbrowser:cross-stitch-pattern"

afterEach(() => {
  cleanup()
  localStorage.clear()
  vi.clearAllMocks()
})

function setup() {
  return render(
    <Client messages={messages} lang="en" title="Cross Stitch Pattern Maker" />
  )
}

function button(name: string) {
  return screen.getByRole("button", { name })
}

function project() {
  fireEvent.keyDown(button(messages.project), { key: "ArrowDown" })
}

function stored() {
  return parsePattern(localStorage.getItem(key)!)
}

it("uses keyboard drawing, erasing, fill, undo and redo and restores saved work", () => {
  const { unmount } = setup()
  const chart = screen.getByRole("application", { name: messages.chart })
  fireEvent.keyDown(chart, { key: "ArrowRight" })
  fireEvent.keyDown(chart, { key: "ArrowDown" })
  fireEvent.keyDown(chart, { key: " " })
  expect(stored().cells[21]).toBe(3)
  fireEvent.click(button(messages.eraser))
  fireEvent.keyDown(chart, { key: "Enter" })
  expect(stored().cells[21]).toBe(0)
  fireEvent.click(button(messages.undo))
  expect(stored().cells[21]).toBe(3)
  fireEvent.keyDown(chart, { key: "z", ctrlKey: true, shiftKey: true })
  expect(stored().cells[21]).toBe(0)
  fireEvent.click(button(messages.fill))
  fireEvent.click(button("DMC 444"))
  fireEvent.keyDown(chart, { key: " " })
  expect(stored().cells[21]).toBe(6)
  expect(stored().cells[0]).toBe(6)
  fireEvent.click(button(messages.symbols))
  expect(chart.querySelector("text")?.textContent).toBe("F")
  fireEvent.click(button(messages.stitches))
  expect(chart.querySelector("text")).toBeNull()
  unmount()
  setup()
  expect(stored().cells[21]).toBe(6)
  expect(screen.getByText("DMC 444")).toBeDefined()
})

it("keeps artwork while adjusting size, fabric and custom floss", () => {
  setup()
  const width = screen.getByRole("spinbutton", { name: messages.width })
  fireEvent.change(width, { target: { value: "28" } })
  fireEvent.click(button(messages.resize))
  expect(stored().width).toBe(28)
  expect(screen.getByText("2 × 1.29 in")).toBeDefined()
  const fabric = screen.getByRole("spinbutton", { name: messages.fabric })
  fireEvent.change(fabric, { target: { value: "28" } })
  fireEvent.keyDown(fabric, { key: "Enter" })
  fireEvent.blur(fabric)
  expect(stored().fabric).toBe(28)
  expect(screen.getByText("1 × 0.64 in")).toBeDefined()
  fireEvent.click(button(messages.addColor))
  expect(stored().palette.at(-1)?.hex).toBe("#995244")
  fireEvent.click(button(messages.addColor))
  expect(stored().palette.filter(({ hex }) => hex === "#995244")).toHaveLength(
    1
  )
  fireEvent.click(button(messages.zoomIn))
  expect(button(messages.zoomOut)).not.toHaveProperty("disabled", true)
  fireEvent.click(button(messages.fit))
  expect(button(messages.zoomOut)).toHaveProperty("disabled", true)
})

it("exports projects, rejects invalid imports and allows recovering a cleared chart", async () => {
  const { container } = setup()
  project()
  fireEvent.click(screen.getByRole("menuitem", { name: messages.save }))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("cross-stitch-pattern.json")
  project()
  fireEvent.click(screen.getByRole("menuitem", { name: messages.newChart }))
  expect(screen.getByText(messages.empty)).toBeDefined()
  fireEvent.click(button(messages.undo))
  expect(stored().cells.filter(Boolean)).toHaveLength(88)

  const fileInput = container.querySelector('input[type="file"]')!
  const invalid = new File(["{}"], "bad.json")
  fireEvent.change(fileInput, { target: { files: [invalid] } })
  await screen.findByRole("alert")
  expect(stored().cells.filter(Boolean)).toHaveLength(88)
  const projectFile = new File([await blob.text()], name)
  fireEvent.change(fileInput, { target: { files: [projectFile] } })
  await waitFor(() => expect(screen.queryByRole("alert")).toBeNull())
  expect(stored().cells.filter(Boolean)).toHaveLength(88)

  project()
  fireEvent.click(screen.getByRole("menuitem", { name: messages.example }))
  expect(stored().cells.filter(Boolean)).toHaveLength(88)
})

it("uses pointer capture to interpolate a drag and undoes the whole stroke", () => {
  setup()
  const chart = screen.getByRole("application", { name: messages.chart })
  const svg = chart.querySelector("svg")!
  vi.spyOn(svg, "getBoundingClientRect").mockReturnValue(
    new DOMRect(0, 0, 200, 180)
  )
  const capture = vi.fn()
  Object.defineProperty(svg, "setPointerCapture", { value: capture })

  fireEvent.pointerDown(svg, {
    isPrimary: false,
    pointerId: 2,
    clientX: 5,
    clientY: 5,
  })
  fireEvent.pointerDown(svg, {
    isPrimary: true,
    pointerId: 1,
    button: 2,
    clientX: 5,
    clientY: 5,
  })
  fireEvent.pointerDown(svg, {
    isPrimary: true,
    pointerId: 1,
    clientX: -5,
    clientY: 5,
  })
  expect(capture).not.toHaveBeenCalled()

  fireEvent.pointerDown(svg, {
    isPrimary: true,
    pointerId: 1,
    clientX: 5,
    clientY: 5,
  })
  fireEvent.pointerMove(svg, { pointerId: 1, clientX: 6, clientY: 5 })
  fireEvent.pointerMove(svg, { pointerId: 1, clientX: -5, clientY: 5 })
  fireEvent.pointerMove(svg, { pointerId: 2, clientX: 45, clientY: 5 })
  fireEvent.pointerMove(svg, { pointerId: 1, clientX: 45, clientY: 5 })
  fireEvent.lostPointerCapture(svg, { pointerId: 1 })
  fireEvent.pointerMove(svg, { pointerId: 1, clientX: 65, clientY: 5 })
  expect(capture).toHaveBeenCalledWith(1)
  expect(stored().cells.slice(0, 7)).toEqual([3, 3, 3, 3, 3, 0, 0])
  fireEvent.click(button(messages.undo))
  expect(stored().cells.slice(0, 7)).toEqual([0, 0, 0, 0, 0, 0, 0])
  fireEvent.click(button(messages.redo))
  expect(stored().cells.slice(0, 7)).toEqual([3, 3, 3, 3, 3, 0, 0])

  fireEvent.click(button(messages.fill))
  fireEvent.pointerDown(svg, {
    isPrimary: true,
    pointerId: 1,
    clientX: 5,
    clientY: 5,
  })
  fireEvent.pointerMove(svg, { pointerId: 1, clientX: 7, clientY: 14 })
  expect(stored().cells[20]).toBe(0)
})

it("opens the project picker and tells the user when a print popup is blocked", () => {
  const { container } = setup()
  const input = container.querySelector<HTMLInputElement>('input[type="file"]')!
  const click = vi.spyOn(input, "click")
  project()
  fireEvent.click(screen.getByRole("menuitem", { name: messages.open }))
  expect(click).toHaveBeenCalledOnce()

  const open = vi.spyOn(window, "open").mockReturnValue(null)
  try {
    fireEvent.click(button(messages.print))
    expect(screen.getByRole("alert").textContent).toBe(
      messages.printUnavailable
    )
  } finally {
    open.mockRestore()
  }
})

it("selects a thread from the palette and lets the next stroke draw again", () => {
  setup()
  fireEvent.click(button(messages.eraser))
  fireEvent.click(button("DMC 500"))
  expect(button(messages.pencil).getAttribute("aria-pressed")).toBe("true")
  const chart = screen.getByRole("application", { name: messages.chart })
  fireEvent.keyDown(chart, { key: "ArrowLeft" })
  fireEvent.keyDown(chart, { key: "ArrowUp" })
  fireEvent.keyDown(chart, { key: "Enter" })
  expect(stored().cells[0]).toBe(8)
})

it("pans a zoomed chart with a mouse drag without changing stitches", () => {
  setup()
  const chart = screen.getByRole("application", { name: messages.chart })
  const viewport = chart.parentElement!
  const svg = chart.querySelector("svg")!
  Object.defineProperty(svg, "setPointerCapture", { value: vi.fn() })
  fireEvent.click(button(messages.zoomIn))
  fireEvent.click(button(messages.pan))
  const original = stored().cells

  fireEvent.pointerDown(svg, {
    isPrimary: true,
    pointerType: "touch",
    pointerId: 1,
    clientX: 60,
    clientY: 70,
  })
  fireEvent.pointerMove(svg, { pointerId: 1, clientX: 10, clientY: 10 })
  expect(viewport.scrollLeft).toBe(0)

  fireEvent.pointerDown(svg, {
    isPrimary: true,
    pointerType: "mouse",
    pointerId: 2,
    clientX: 60,
    clientY: 70,
  })
  fireEvent.pointerMove(svg, { pointerId: 2, clientX: 10, clientY: 10 })
  expect(viewport.scrollLeft).toBe(50)
  expect(viewport.scrollTop).toBe(60)
  fireEvent.keyDown(chart, { key: " " })
  expect(stored().cells).toEqual(original)
})

it("announces where the cursor is and the symbol and color of the current stitch", () => {
  setup()
  const chart = screen.getByRole("application", { name: messages.chart })
  const status = chart.querySelector('[aria-live="polite"]')!
  expect(status.textContent).toContain("Column 1, row 1. Empty stitch")
  fireEvent.keyDown(chart, { key: " " })
  expect(status.textContent).toContain("Column 1, row 1. DMC 321 · C")
})
