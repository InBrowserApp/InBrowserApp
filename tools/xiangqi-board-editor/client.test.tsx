import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import XiangqiBoardEditor from "./client"
import messages from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

const fillText = vi.fn()
const context = Object.fromEntries(
  [
    "fillRect",
    "strokeRect",
    "beginPath",
    "moveTo",
    "lineTo",
    "stroke",
    "fill",
    "arc",
  ].map((name) => [name, vi.fn()])
)
const canvasContext = {
  ...context,
  fillText,
} as unknown as CanvasRenderingContext2D

beforeEach(() => {
  fillText.mockClear()
  Object.defineProperty(document, "fonts", {
    configurable: true,
    value: { load: vi.fn().mockResolvedValue([]) },
  })
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    canvasContext
  )
  vi.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation(
    (callback) => callback(new Blob(["PNG"], { type: "image/png" }))
  )
})
afterEach(() => {
  cleanup()
  Reflect.deleteProperty(document, "fonts")
  vi.restoreAllMocks()
})

function button(name: string) {
  return screen.getByRole("button", { name })
}

function click(name: string) {
  fireEvent.click(button(name))
}

function intersection(coordinate: string) {
  return within(screen.getByRole("group", { name: messages.board })).getByRole(
    "button",
    { name: new RegExp(`^${coordinate}(?: · |$)`) }
  )
}

test("lays out pieces, moves with the arrow keys, and undoes edits", () => {
  render(<XiangqiBoardEditor messages={messages} />)
  expect(intersection("e0").getAttribute("aria-label")).toContain(
    messages.pieces.K
  )
  click(messages.clear)
  click(messages.pieces.K)
  fireEvent.click(intersection("e0"))
  click(messages.move)
  const origin = intersection("e0")
  origin.focus()
  fireEvent.click(origin)
  expect(origin.getAttribute("aria-pressed")).toBe("true")
  fireEvent.keyDown(origin, { key: "ArrowDown" })
  expect(document.activeElement).toBe(intersection("e0"))
  fireEvent.keyDown(origin, { key: "ArrowLeft" })
  expect(document.activeElement).toBe(intersection("d0"))
  fireEvent.click(intersection("d0"))
  expect(intersection("d0").getAttribute("aria-label")).toContain(
    messages.pieces.K
  )
  click(messages.erase)
  fireEvent.click(intersection("d0"))
  expect(intersection("d0").getAttribute("aria-label")).toBe("d0")
  click(messages.undo)
  expect(intersection("d0").getAttribute("aria-label")).toContain(
    messages.pieces.K
  )
  click(messages.black)
  expect(screen.getByLabelText<HTMLTextAreaElement>("FEN").value).toMatch(
    / b - - 0 1$/
  )
  click(messages.start)
  expect(intersection("e0").getAttribute("aria-label")).toContain(
    messages.pieces.K
  )
})

test("recovers from invalid FEN and exports the board in its current orientation", async () => {
  render(<XiangqiBoardEditor messages={messages} />)
  const fen = screen.getByLabelText<HTMLTextAreaElement>("FEN")
  const opening = fen.value
  click(messages.loadFen)
  expect((button(messages.undo) as HTMLButtonElement).disabled).toBe(true)
  fireEvent.change(fen, {
    target: { value: ` ${opening.replaceAll("N", "H")} ` },
  })
  click(messages.loadFen)
  expect(fen.value).toBe(opening)
  expect((button(messages.undo) as HTMLButtonElement).disabled).toBe(true)
  fireEvent.change(fen, { target: { value: "invalid" } })
  click(messages.loadFen)
  expect(screen.getByRole("alert").textContent).toContain(messages.invalidFen)
  expect(fen.value).toBe("invalid")
  click(messages.discardDraft)
  expect(fen.value).toBe(opening)
  fireEvent.change(fen, { target: { value: "4k4/9/9/9/9/9/9/9/9/4K4 b" } })
  click(messages.loadFen)
  expect(fen.value).toMatch(/ b - - 0 1$/)
  click(messages.flip)
  expect(
    screen.getByRole("group", { name: messages.board }).firstElementChild
  ).toBe(intersection("i0"))
  const before = fen.value
  click(messages.downloadPng)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(
      expect.any(Blob),
      "xiangqi-position.png"
    )
  )
  expect(fillText).toHaveBeenCalledWith("帥", 460, 64)
  expect(fen.value).toBe(before)
})

test("reports a PNG encoding error and allows retry", async () => {
  render(<XiangqiBoardEditor messages={messages} />)
  vi.mocked(HTMLCanvasElement.prototype.toBlob).mockImplementationOnce(
    (callback) => callback(null)
  )
  click(messages.downloadPng)
  await waitFor(() =>
    expect(screen.getByRole("alert").textContent).toContain(messages.pngError)
  )
  click(messages.downloadPng)
  await waitFor(() => expect(screen.queryByRole("alert")).toBeNull())
})
