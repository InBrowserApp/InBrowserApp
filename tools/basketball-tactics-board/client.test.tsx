import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import BasketballTacticsBoard from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(
    function (this: HTMLCanvasElement) {
      const noop = () => {}
      return {
        canvas: this,
        setTransform: noop,
        scale: noop,
        transform: noop,
        fillRect: noop,
        strokeRect: noop,
        roundRect: noop,
        beginPath: noop,
        arc: noop,
        moveTo: noop,
        lineTo: noop,
        bezierCurveTo: noop,
        closePath: noop,
        stroke: noop,
        fill: noop,
        fillText: noop,
        save: noop,
        restore: noop,
        setLineDash: noop,
      } as unknown as CanvasRenderingContext2D
    }
  )
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.clearAllMocks()
})

function view(name: string) {
  return screen.getByRole("tabpanel", { name })
}

function open(name: string) {
  fireEvent.mouseDown(screen.getByRole("tab", { name }), {
    button: 0,
    ctrlKey: false,
  })
  return view(name)
}

function button(panel: HTMLElement, name: string) {
  return within(panel).getByRole("button", { name })
}

test("preserves separate diagrams and undo history across court views", () => {
  render(<BasketballTacticsBoard messages={m} lang="en" />)
  const half = view(m.half)
  expect(half.querySelectorAll("[data-marker]")).toHaveLength(11)
  fireEvent.click(button(half, m.clear))
  expect(half.querySelectorAll("[data-marker]")).toHaveLength(0)
  const full = open(m.full)
  expect(full.getAttribute("data-state")).toBe("active")
  expect(full.querySelectorAll("[data-marker]")).toHaveLength(11)
  const player = button(full, `${m.home} 1`)
  const before = player.style.left
  fireEvent.keyDown(player, { key: "ArrowLeft" })
  expect(player.style.left).not.toBe(before)
  fireEvent.click(button(open(m.half), m.undo))
  expect(half.querySelectorAll("[data-marker]")).toHaveLength(11)
  expect(button(open(m.full), `${m.home} 1`).style.left).not.toBe(before)
})

test("exports the dimensions and filename of the chosen court", () => {
  const sizes: Array<[number, number]> = []
  vi.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation(function (
    this: HTMLCanvasElement,
    callback
  ) {
    sizes.push([this.width, this.height])
    callback(new Blob([], { type: "image/png" }))
  })
  render(<BasketballTacticsBoard messages={m} lang="ar" />)
  fireEvent.click(button(view(m.half), m.download))
  fireEvent.click(button(open(m.full), m.download))
  expect(sizes).toEqual([
    [1356, 1272],
    [1356, 771],
  ])
  expect(downloadBlob).toHaveBeenNthCalledWith(
    1,
    expect.any(Blob),
    "basketball-half-court.png"
  )
  expect(downloadBlob).toHaveBeenNthCalledWith(
    2,
    expect.any(Blob),
    "basketball-full-court.png"
  )
})
