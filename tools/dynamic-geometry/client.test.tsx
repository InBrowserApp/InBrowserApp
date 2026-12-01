import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"
import GeometryClient from "./client"
import { example, serializeSketch } from "./document"
import messages from "./messages/en.json"

const button = (name: string) => screen.getByRole("button", { name })
const click = (name: string) => fireEvent.click(button(name))
const canvas = () => screen.getByRole("application") as unknown as SVGSVGElement
const objects = () => canvas().querySelectorAll("[data-id]")
const storeKey = "dynamic-geometry:v1"

function show() {
  return render(<GeometryClient messages={messages} language="en" />)
}

function enableCanvasInput() {
  const matrix = new DOMMatrix()
  Object.defineProperties(canvas(), {
    getScreenCTM: { value: () => matrix },
    setPointerCapture: { value: () => undefined },
  })
}

function down(target: Element, x: number, y: number) {
  fireEvent.pointerDown(target, {
    clientX: x,
    clientY: y,
    pointerId: 1,
    button: 0,
    isPrimary: true,
  })
}

afterEach(() => {
  cleanup()
  localStorage.clear()
  vi.restoreAllMocks()
})

describe("geometry sketchpad", () => {
  it("loads a triangle and tracks dependent measurements when dragging and undoing", () => {
    show()
    expect(objects()).toHaveLength(0)
    click(messages.example)
    enableCanvasInput()
    expect(objects()).toHaveLength(7)
    const before = canvas().querySelector("text")?.textContent
    const point = canvas().querySelector('[data-id="3"] circle')!
    down(point, 435, 140)
    fireEvent.pointerMove(canvas(), {
      clientX: 475,
      clientY: 100,
      pointerId: 1,
    })
    fireEvent.pointerUp(canvas(), { pointerId: 1 })
    expect(canvas().querySelector("text")?.textContent).not.toBe(before)
    fireEvent.keyDown(canvas(), { key: "z", ctrlKey: true })
    expect(canvas().querySelector("text")?.textContent).toBe(before)
    click(messages.redo)
    expect(canvas().querySelector("text")?.textContent).not.toBe(before)
    click(messages.newSketch)
    expect(objects()).toHaveLength(0)
    click(messages.undo)
    expect(objects()).toHaveLength(7)
  })

  it("constructs dependent objects with the toolbar and removes downstream constructions", () => {
    show()
    enableCanvasInput()
    click(messages.segment)
    down(canvas(), 250, 250)
    down(canvas(), 500, 250)
    expect(objects()).toHaveLength(3)
    fireEvent.change(screen.getByLabelText(messages.construction), {
      target: { value: "perpendicular" },
    })
    expect(screen.getByRole("status").textContent).toBe(messages.nextLine)
    down(canvas().querySelector('[data-id="3"] line')!, 300, 250)
    down(canvas(), 375, 100)
    expect(objects()).toHaveLength(5)
    expect(
      canvas().querySelector('[data-id="5"] line')?.getAttribute("x1")
    ).toBe("375")
    fireEvent.keyDown(canvas(), { key: "Escape" })
    down(canvas().querySelector('[data-id="1"] circle')!, 250, 250)
    fireEvent.keyDown(canvas(), { key: "Delete" })
    expect(objects()).toHaveLength(2)
  })

  it("creates points by keyboard and restores them on remount", () => {
    const first = show()
    enableCanvasInput()
    vi.spyOn(document, "elementFromPoint").mockReturnValue(canvas())
    click(messages.point)
    expect(screen.getByRole("status").textContent).toBe(messages.pointHint)
    fireEvent.keyDown(canvas(), { key: "ArrowUp" })
    fireEvent.keyDown(canvas(), { key: "Enter" })
    expect(objects()).toHaveLength(1)
    first.unmount()
    show()
    expect(objects()).toHaveLength(1)
  })

  it("changes the viewport without changing the sketch and exports the SVG", () => {
    localStorage.setItem(storeKey, serializeSketch(example))
    show()
    enableCanvasInput()
    const before = canvas().querySelector("polygon")?.getAttribute("points")
    click(messages.zoomIn)
    expect(canvas().querySelector("polygon")?.getAttribute("points")).not.toBe(
      before
    )
    click(messages.zoomOut)
    click(messages.resetView)
    expect(canvas().querySelector("polygon")?.getAttribute("points")).toBe(
      before
    )
    click(messages.grid)
    expect(button(messages.grid).getAttribute("aria-pressed")).toBe("false")
    down(canvas(), 350, 250)
    fireEvent.pointerMove(canvas(), {
      clientX: 390,
      clientY: 260,
      pointerId: 1,
    })
    fireEvent.pointerCancel(canvas(), { pointerId: 1 })
    expect(canvas().querySelector("polygon")?.getAttribute("points")).not.toBe(
      before
    )
    const link = vi
      .spyOn(HTMLAnchorElement.prototype, "click")
      .mockImplementation(() => {})
    click(messages.exportImage)
    click(messages.saveSketch)
    expect(link).toHaveBeenCalledTimes(2)
    expect(localStorage.getItem(storeKey)).toBe(serializeSketch(example))
  })

  it("preserves an open sketch when an import fails and replaces it on successful import", async () => {
    const { container } = show()
    click(messages.example)
    const input = container.querySelector('input[type="file"]')!
    const open = vi
      .spyOn(HTMLInputElement.prototype, "click")
      .mockImplementation(() => {})
    click(messages.importSketch)
    expect(open).toHaveBeenCalledOnce()
    fireEvent.change(input, { target: { files: [{ text: async () => "{}" }] } })
    await waitFor(() =>
      expect(screen.getByRole("status").textContent).toBe(messages.invalidFile)
    )
    expect(objects()).toHaveLength(7)
    fireEvent.change(input, {
      target: { files: [{ text: async () => serializeSketch([]) }] },
    })
    await waitFor(() => expect(objects()).toHaveLength(0))
  })
})
