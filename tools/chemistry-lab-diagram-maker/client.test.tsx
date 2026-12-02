import { act } from "react"
import { createRoot, type Root } from "react-dom/client"
import { afterEach, beforeEach, expect, test, vi } from "vitest"

import { diagramSvg } from "./board"
import Client from "./client"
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
  canvas = container.querySelector<SVGSVGElement>(
    `svg[aria-label="${messages.board}"]`
  )!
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

function piece(id: number) {
  return canvas.querySelector<SVGGElement>(`[data-piece="${id}"]`)!
}

function key(target: Element, key: string, shiftKey = false) {
  act(() => {
    target.dispatchEvent(
      new KeyboardEvent("keydown", { bubbles: true, key, shiftKey })
    )
  })
}

function pointer(
  target: Element,
  type: string,
  clientX: number,
  clientY: number,
  pointerId = 1
) {
  act(() => {
    target.dispatchEvent(
      new PointerEvent(type, {
        bubbles: true,
        button: 0,
        clientX,
        clientY,
        pointerId,
      })
    )
  })
}

function label(value: string) {
  const input = container.querySelector("input")!
  act(() => {
    input.focus()
  })
  input.value = value
  key(input, "Enter")
}

test("adds a new piece, labels and rotates it and restores its earlier state", () => {
  expect(canvas.querySelectorAll("[data-piece]")).toHaveLength(4)
  click(messages.beaker)
  expect(piece(5).getAttribute("aria-label")).toBe(messages.beaker)
  label("  Water & salt  ")
  expect(piece(5).getAttribute("aria-label")).toBe("Water & salt")
  click(messages.rotate)
  expect(piece(5).querySelector("g")?.getAttribute("transform")).toBe(
    "rotate(90)"
  )
  click(messages.undo)
  expect(piece(5).querySelector("g")?.getAttribute("transform")).toBe(
    "rotate(0)"
  )
  click(messages.undo)
  expect(piece(5).getAttribute("aria-label")).toBe(messages.beaker)
  click(messages.redo)
  expect(piece(5).getAttribute("aria-label")).toBe("Water & salt")
  click(messages.remove)
  expect(piece(5)).toBeNull()
  click(messages.clear)
  expect(button(messages.download).disabled).toBe(true)
  click(messages.undo)
  expect(canvas.querySelectorAll("[data-piece]")).toHaveLength(4)
})

test("supports keyboard selection, movement and removal without changing other equipment", () => {
  key(piece(3), "Enter")
  expect(piece(3).getAttribute("aria-pressed")).toBe("true")
  key(piece(3), "ArrowRight", true)
  expect(piece(3).getAttribute("transform")).toBe("translate(452 193)")
  expect(piece(4).getAttribute("transform")).toBe("translate(428 294)")
  key(piece(3), "Escape")
  expect(piece(3).getAttribute("aria-pressed")).toBe("false")
  key(piece(3), "Delete")
  expect(piece(3)).toBeNull()
  click(messages.undo)
  expect(piece(3).getAttribute("transform")).toBe("translate(452 193)")
})

test("commits one move per drag and keeps taps or canceled moves stationary", () => {
  const original = piece(3).getAttribute("transform")
  pointer(piece(3), "pointerdown", 428, 193)
  pointer(canvas, "pointermove", 432, 195)
  pointer(canvas, "pointerup", 432, 195)
  expect(piece(3).getAttribute("transform")).toBe(original)
  pointer(piece(3), "pointerdown", 428, 193)
  pointer(canvas, "pointermove", 500, 193, 2)
  pointer(canvas, "pointermove", 500, 200)
  expect(piece(3).getAttribute("transform")).toBe("translate(500 200)")
  pointer(canvas, "pointercancel", 500, 200)
  expect(piece(3).getAttribute("transform")).toBe(original)
  pointer(piece(3), "pointerdown", 428, 193)
  pointer(canvas, "pointermove", 515, 172)
  pointer(canvas, "pointerup", 520, 180)
  expect(piece(3).getAttribute("transform")).toBe("translate(520 180)")
  click(messages.undo)
  expect(piece(3).getAttribute("transform")).toBe(original)
  pointer(canvas, "pointerdown", 26, 26)
  expect(piece(3).getAttribute("aria-pressed")).toBe("false")
})

test("exports the vector shapes and escaped labels without the grid or editor markup", () => {
  key(piece(3), " ")
  label("Sand & water < 25 mL")
  const section = piece(3).parentElement as unknown as SVGGElement
  const xml = diagramSvg(section)
  expect(xml).toContain("Sand &amp; water &lt; 25 mL")
  expect(xml).toContain('viewBox="0 0 720 420"')
  expect(xml).toContain("<path")
  expect(xml).not.toMatch(/<pattern|data-editor|aria-pressed|data-piece/)
})

test("keeps a pending label when dragging the same piece commits it on blur", () => {
  key(piece(3), "Enter")
  const input = container.querySelector("input")!
  act(() => {
    input.focus()
  })
  input.value = "Filter paper"
  pointer(piece(3), "pointerdown", 428, 193)
  pointer(canvas, "pointermove", 500, 210)
  pointer(canvas, "pointerup", 500, 210)
  expect(piece(3).getAttribute("aria-label")).toBe("Filter paper")
  expect(piece(3).getAttribute("transform")).toBe("translate(500 210)")
})
