import { act } from "react"
import { createRoot, type Root } from "react-dom/client"
import { afterEach, beforeEach, expect, test, vi } from "vitest"

import Client from "./client"
import { exportSvg } from "./drawing"
import messages from "./messages/en.json"

let container: HTMLDivElement
let root: Root
let canvas: SVGSVGElement

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true)
  container = document.createElement("div")
  document.body.append(container)
  root = createRoot(container)
  act(() => root.render(<Client messages={messages} />))
  canvas = container.querySelector<SVGSVGElement>('svg[role="application"]')!
  Object.assign(canvas, {
    getScreenCTM: () => new DOMMatrix(),
    setPointerCapture: vi.fn(),
  })
})

afterEach(() => {
  act(() => root.unmount())
  container.remove()
  vi.unstubAllGlobals()
})

function button(name: string) {
  return [...container.querySelectorAll("button")].find(
    (candidate) =>
      (candidate.getAttribute("aria-label") ?? candidate.textContent) === name
  )!
}

function click(name: string) {
  act(() => button(name).click())
}

function key(key: string, options: KeyboardEventInit = {}) {
  act(() => {
    canvas.dispatchEvent(
      new KeyboardEvent("keydown", { bubbles: true, key, ...options })
    )
  })
}

function pointer(type: string, x: number, y: number, pointerId = 1) {
  act(() => {
    canvas.dispatchEvent(
      new PointerEvent(type, {
        bubbles: true,
        button: 0,
        clientX: x,
        clientY: y,
        pointerId,
      })
    )
  })
}

function tap(x: number, y: number) {
  pointer("pointerdown", x, y)
  pointer("pointerup", x, y)
}

function atoms() {
  return [...canvas.querySelectorAll("text")].map((label) => label.textContent)
}

test("draws from the keyboard and restores a cleared diagram with undo and redo", () => {
  expect(atoms()).toHaveLength(6)
  click(messages.clear)
  expect(button(messages.download).disabled).toBe(true)
  click("O")
  key(" ")
  click(messages.single)
  key("Enter")
  key("ArrowRight")
  key("ArrowRight")
  key("Enter")
  expect(atoms()).toEqual(["O", "C"])
  expect(canvas.querySelectorAll("line")).toHaveLength(1)
  key("z", { ctrlKey: true })
  expect(atoms()).toEqual(["O"])
  key("z", { metaKey: true, shiftKey: true })
  expect(atoms()).toEqual(["O", "C"])
  click(messages.undo)
  click(messages.undo)
  click(messages.undo)
  expect(atoms()).toHaveLength(6)
  click(messages.redo)
  expect(atoms()).toHaveLength(0)
})

test("uses a single drag or two taps to edit the graph and ignores canceled gestures", () => {
  click(messages.clear)
  click(messages.triple)
  pointer("pointerdown", 200, 210)
  pointer("pointermove", 280, 200)
  pointer("pointerup", 340, 210)
  expect(atoms()).toEqual(["C", "C"])
  expect(canvas.querySelectorAll("line")).toHaveLength(3)
  click(messages.double)
  tap(270, 210)
  expect(canvas.querySelectorAll("line")).toHaveLength(2)
  click(messages.move)
  tap(340, 210)
  tap(380, 240)
  expect(canvas.querySelector("text:last-child")?.getAttribute("x")).toBe("380")
  pointer("pointerdown", 380, 240)
  pointer("pointermove", 480, 240)
  expect(canvas.querySelector("text:last-child")?.getAttribute("x")).toBe("480")
  pointer("pointercancel", 480, 240)
  expect(canvas.querySelector("text:last-child")?.getAttribute("x")).toBe("380")
  click(messages.erase)
  tap(290, 225)
  expect(canvas.querySelectorAll("line")).toHaveLength(0)
  expect(atoms()).toEqual(["C", "C"])
})

test("serializes a tightly bounded SVG with the drawing content", () => {
  const drawing = canvas.querySelector<SVGGElement>("g")!
  const svg = exportSvg(drawing, [{ x: 100, y: 100, element: "C" }])
  expect(svg).toContain('viewBox="64 64 72 72"')
  expect(svg).toContain(">C</text>")
  expect(svg).not.toContain("<pattern")
})

test("cancels an unfinished bond and commits a moved atom once", () => {
  click(messages.clear)
  click(messages.single)
  tap(150, 200)
  key("Escape")
  tap(300, 200)
  expect(atoms()).toHaveLength(0)
  tap(400, 200)
  expect(atoms()).toEqual(["C", "C"])
  click(messages.move)
  tap(500, 290)
  pointer("pointerup", 225, 200, 3)
  pointer("pointerdown", 300, 200)
  pointer("pointerdown", 400, 200, 2)
  pointer("pointermove", 410, 270, 2)
  pointer("pointermove", 240, 250)
  pointer("pointerup", 240, 250)
  expect(canvas.querySelector("text")?.getAttribute("x")).toBe("240")
  click(messages.undo)
  expect(canvas.querySelector("text")?.getAttribute("x")).toBe("300")
})
