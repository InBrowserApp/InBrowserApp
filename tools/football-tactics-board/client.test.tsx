import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import FootballTacticsBoard from "./client"
import { boardSize } from "@workspace/ui/lib/tactics-board"
import { footballPitch } from "./pitch"

const { width: BOARD_WIDTH, height: BOARD_HEIGHT } = boardSize(footballPitch)
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

beforeEach(() => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      constructor(private readonly callback: ResizeObserverCallback) {}
      observe() {
        this.callback(
          [{ contentRect: { width: BOARD_WIDTH } } as ResizeObserverEntry],
          this as unknown as ResizeObserver
        )
      }
      disconnect() {}
    }
  )
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(
    function (this: HTMLCanvasElement) {
      const noop = () => {}
      return {
        canvas: this,
        setTransform: noop,
        fillRect: noop,
        strokeRect: noop,
        roundRect: noop,
        beginPath: noop,
        arc: noop,
        moveTo: noop,
        lineTo: noop,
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
  vi.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation(
    (callback) => callback(new Blob([], { type: "image/png" }))
  )
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}

function open() {
  render(<FootballTacticsBoard messages={m} />)
  const pitch = screen.getByRole("group", { name: m.pitch })
  vi.spyOn(pitch, "getBoundingClientRect").mockReturnValue(
    new DOMRect(0, 0, BOARD_WIDTH, BOARD_HEIGHT)
  )
  Object.defineProperty(pitch, "setPointerCapture", { value: vi.fn() })
  return pitch
}

const event = (x: number, y: number) => ({
  clientX: x + 4,
  clientY: y + 4,
  pointerId: 1,
  button: 0,
})

function tap(pitch: HTMLElement, x: number, y: number) {
  fireEvent.pointerDown(pitch, event(x, y))
  fireEvent.pointerUp(pitch, event(x, y))
}

function token(pitch: HTMLElement, name: string) {
  return within(pitch).getByRole("button", { name })
}

test("places and moves markers, numbers each team, and undoes deletion", () => {
  const pitch = open()
  expect(pitch.querySelectorAll("[data-marker]")).toHaveLength(23)
  click(m.clear)
  expect(pitch.querySelectorAll("[data-marker]")).toHaveLength(0)
  click(m.home)
  tap(pitch, 20, 20)
  tap(pitch, 30, 30)
  click(m.away)
  tap(pitch, 70, 30)
  expect(token(pitch, `${m.away} 1`)).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: m.ball, pressed: false }))
  tap(pitch, 49, 60)
  const ball = token(pitch, m.ball)
  const oldBall = ball.style.left
  tap(pitch, 59, 60)
  expect(token(pitch, m.ball)).toBe(ball)
  expect(ball.style.left).not.toBe(oldBall)
  click(m.move)
  const player = token(pitch, `${m.home} 1`)
  const oldPlayer = player.style.left
  fireEvent.pointerDown(player, event(20, 20))
  fireEvent.pointerMove(pitch, event(23, 21))
  fireEvent.pointerCancel(pitch, event(23, 21))
  expect(player.style.left).toBe(oldPlayer)
  fireEvent.pointerDown(player, event(20, 20))
  fireEvent.pointerMove(pitch, event(25, 24))
  fireEvent.pointerUp(pitch, event(25, 24))
  expect(player.style.left).not.toBe(oldPlayer)
  expect(player.getAttribute("aria-pressed")).toBe("true")
  const newPlayer = player.style.left
  fireEvent.keyDown(player, { key: "ArrowRight", shiftKey: true })
  expect(player.style.left).not.toBe(newPlayer)
  fireEvent.keyDown(player, { key: "Delete" })
  expect(pitch.querySelectorAll("[data-marker]")).toHaveLength(3)
  click(m.undo)
  expect(token(pitch, `${m.home} 1`)).toBeTruthy()
  click(m.example)
  expect(pitch.querySelectorAll("[data-marker]")).toHaveLength(23)
})

test("draws on a drag or with two taps and removes a selected path", () => {
  const pitch = open()
  click(m.clear)
  click(m.run)
  fireEvent.pointerDown(pitch, event(12, 20))
  fireEvent.pointerMove(pitch, event(36, 25))
  fireEvent.pointerUp(pitch, event(36, 25))
  expect(token(pitch, `${m.run} 1`)).toBeTruthy()
  click(m.pass)
  tap(pitch, 48, 50)
  expect(screen.getByText(m.endHint)).toBeTruthy()
  tap(pitch, 88, 50)
  expect(token(pitch, `${m.pass} 2`)).toBeTruthy()
  click(m.move)
  fireEvent.pointerDown(pitch, event(73, 51))
  expect(token(pitch, `${m.pass} 2`).getAttribute("aria-pressed")).toBe("true")
  click(m.remove)
  expect(
    within(pitch).queryByRole("button", { name: `${m.pass} 2` })
  ).toBeNull()
  click(m.undo)
  expect(token(pitch, `${m.pass} 2`)).toBeTruthy()
})

test("downloads the board and reports a missing PNG", () => {
  open()
  click(m.download)
  expect(downloadBlob).toHaveBeenCalledWith(
    expect.any(Blob),
    "football-tactics-board.png"
  )
  vi.mocked(HTMLCanvasElement.prototype.toBlob).mockImplementationOnce(
    (callback) => callback(null)
  )
  click(m.download)
  expect(screen.getByRole("alert").textContent).toBe(m.exportError)
})
