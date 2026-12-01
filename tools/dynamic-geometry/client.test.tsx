import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"
import GeometryClient from "./client"
import { example, newSketch, serializeSketch } from "./document"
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

  it("finds, renames, locks and hides objects without losing edits during a drag", () => {
    show()
    click(messages.example)
    enableCanvasInput()
    click(messages.objects)
    const panel = within(
      screen.getByRole("complementary", { name: messages.objects })
    )
    fireEvent.change(panel.getByRole("searchbox"), {
      target: { value: "point 2" },
    })
    fireEvent.click(panel.getByRole("button", { name: "Point 2" }))
    const point = () =>
      canvas().querySelector('[data-id="2"] circle:last-of-type')
    const lock = () =>
      panel.getByRole("button", { name: messages.lockPosition })
    const move = () => {
      down(point()!, 540, 315)
      fireEvent.pointerMove(canvas(), {
        clientX: 575,
        clientY: 305,
        pointerId: 1,
      })
      fireEvent.pointerUp(canvas(), { pointerId: 1 })
    }
    const original = point()?.getAttribute("cx")
    fireEvent.click(lock())
    move()
    expect(point()?.getAttribute("cx")).toBe(original)
    fireEvent.click(lock())
    const name = panel.getByRole("textbox", { name: messages.objectName })
    fireEvent.change(name, { target: { value: "B prime" } })
    fireEvent.blur(name)
    move()
    expect(point()?.getAttribute("cx")).not.toBe(original)
    expect(canvas().querySelector('[data-id="2"] text')?.textContent).toBe(
      "B prime"
    )
    click(messages.undo)
    expect(point()?.getAttribute("cx")).toBe(original)
    expect(canvas().querySelector('[data-id="2"] text')?.textContent).toBe(
      "B prime"
    )
    fireEvent.change(panel.getByRole("searchbox"), {
      target: { value: "B prime" },
    })
    fireEvent.click(panel.getByRole("button", { name: "B prime Point" }))
    const toggleVisibility = () =>
      fireEvent.click(
        panel.getByRole("button", { name: messages.objectHidden })
      )
    toggleVisibility()
    expect(point()).toBeNull()
    toggleVisibility()
    expect(point()).not.toBeNull()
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
    localStorage.setItem(storeKey, serializeSketch(newSketch(example)))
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
    fireEvent.keyDown(button(messages.exportDrawing), { key: "Enter" })
    fireEvent.click(
      screen.getByRole("menuitem", { name: messages.exportImage })
    )
    click(messages.saveSketch)
    expect(link).toHaveBeenCalledTimes(2)
    expect(JSON.parse(localStorage.getItem(storeKey)!)).toEqual(
      JSON.parse(serializeSketch(newSketch(example)))
    )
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
      target: { files: [{ text: async () => serializeSketch(newSketch()) }] },
    })
    await waitFor(() => expect(objects()).toHaveLength(0))
  })
})

it("adds, renames and revisits pages with independent shapes and undo", () => {
  show()
  click(messages.example)
  click(messages.addPage)
  expect(objects()).toHaveLength(0)
  const name = screen.getByLabelText(messages.pageName)
  fireEvent.change(name, { target: { value: "Functions" } })
  fireEvent.blur(name)
  const pages = screen.getByLabelText(messages.pages)
  expect(screen.getByRole("option", { name: "Functions" })).toBeTruthy()
  fireEvent.change(pages, { target: { value: "0" } })
  expect(objects()).toHaveLength(7)
  click(messages.duplicatePage)
  expect(objects()).toHaveLength(7)
  click(messages.deletePage)
  expect(objects()).toHaveLength(0)
  click(messages.undo)
  expect(objects()).toHaveLength(7)
})

it("can correct a formula, edit it in place and save an object color in the sketch", () => {
  show()
  click(messages.graph)
  const field = screen.getByLabelText(messages.expression)
  fireEvent.change(field, { target: { value: "x+" } })
  click(messages.plot)
  expect(screen.getByRole("status").textContent).toBe(
    messages.invalidExpression
  )
  fireEvent.change(field, { target: { value: "x^2" } })
  click(messages.plot)
  expect(canvas().querySelector('[data-id="1"] path')).toBeTruthy()
  const color = screen.getByLabelText(messages.objectColor)
  fireEvent.input(color, { target: { value: "#e11d48" } })
  fireEvent.change(color, { target: { value: "#e11d48" } })
  click(messages.editGraph)
  fireEvent.change(screen.getByLabelText(messages.expression), {
    target: { value: "sin(x)" },
  })
  click(messages.apply)
  expect(objects()).toHaveLength(1)
  expect(
    JSON.parse(localStorage.getItem(storeKey)!).pages[0].shapes[0]
  ).toMatchObject({
    expression: "sin(x)",
    color: "#e11d48",
  })
})

it("keeps the latest selected sketch when an older file finishes reading afterward", async () => {
  const { container } = show()
  const input = container.querySelector('input[type="file"]')!
  let finishFirst!: (value: string) => void
  const first = new Promise<string>((resolve) => {
    finishFirst = resolve
  })
  fireEvent.change(input, { target: { files: [{ text: () => first }] } })
  fireEvent.change(input, {
    target: {
      files: [{ text: async () => serializeSketch(newSketch(example)) }],
    },
  })
  await waitFor(() => expect(objects()).toHaveLength(7))
  await act(async () => finishFirst(serializeSketch(newSketch())))
  expect(objects()).toHaveLength(7)
})
