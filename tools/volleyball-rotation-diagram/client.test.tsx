import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import VolleyballRotationDiagram from "./client"
import m from "./messages/en.json"

const fillText = vi.fn()

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    fillRect: vi.fn(),
    strokeRect: vi.fn(),
    beginPath: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    stroke: vi.fn(),
    fillText,
    measureText: (value: string) => ({
      width: Array.from(value.replace(/[\u2068\u2069]/g, "")).length * 22,
    }),
  } as unknown as CanvasRenderingContext2D)
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.clearAllMocks()
})

test("shows the named player in the next serve position and can clear names", () => {
  render(<VolleyballRotationDiagram messages={m} lang="en" />)
  const clear = screen.getByRole("button", { name: m.clear })
  expect((clear as HTMLButtonElement).disabled).toBe(true)
  fireEvent.change(screen.getByLabelText("Position 2"), {
    target: { value: " Avery " },
  })
  fireEvent.click(screen.getByRole("button", { name: m.next }))
  const court = screen.getByRole("group", { name: "Rotation 2" })
  const names = within(court).getAllByRole("listitem")
  expect(names.map((tile) => tile.dataset.position)).toEqual([
    "4",
    "3",
    "2",
    "5",
    "6",
    "1",
  ])
  expect(names[5]?.getAttribute("aria-label")).toBe(
    "Position 1 · Avery · Server"
  )
  expect(screen.getByRole("status").textContent).toContain("Rotation 2")
  fireEvent.click(screen.getByRole("button", { name: "Rotation 6" }))
  fireEvent.click(screen.getByRole("button", { name: m.next }))
  expect(
    screen
      .getByRole("button", { name: "Rotation 1" })
      .getAttribute("aria-pressed")
  ).toBe("true")
  fireEvent.click(clear)
  expect((screen.getByLabelText("Position 2") as HTMLInputElement).value).toBe(
    ""
  )
  expect((clear as HTMLButtonElement).disabled).toBe(true)
})

test("exports the requested diagrams and fits long names within PNG tiles", () => {
  const sizes: number[][] = []
  vi.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation(function (
    this: HTMLCanvasElement,
    callback
  ) {
    sizes.push([this.width, this.height])
    callback(new Blob([], { type: "image/png" }))
  })
  render(<VolleyballRotationDiagram messages={m} lang="ar" />)
  fireEvent.change(screen.getByLabelText("Position 1"), {
    target: { value: "N. نور" },
  })
  fireEvent.change(screen.getByLabelText("Position 2"), {
    target: { value: "🏐🏐🏐🏐पा🏐🏐🏐" },
  })
  fireEvent.click(screen.getByRole("button", { name: "Rotation 2" }))
  fireEvent.click(screen.getByRole("button", { name: m.currentPng }))
  expect(fillText).toHaveBeenCalledWith(
    "\u2068🏐🏐🏐🏐…\u2069",
    expect.any(Number),
    expect.any(Number)
  )
  expect(fillText).toHaveBeenCalledWith(
    "\u2068N. نور\u2069",
    expect.any(Number),
    expect.any(Number)
  )
  expect(fillText).toHaveBeenCalledWith("Rotation 2", 310, 48, 552)
  expect(fillText).not.toHaveBeenCalledWith(
    "Rotation 1",
    expect.anything(),
    expect.anything(),
    expect.anything()
  )
  fillText.mockClear()
  fireEvent.click(screen.getByRole("button", { name: m.allPng }))
  expect(
    fillText.mock.calls
      .filter(([label]) => /^Rotation \d$/.test(label))
      .map(([label]) => label)
  ).toEqual([
    "Rotation 1",
    "Rotation 2",
    "Rotation 3",
    "Rotation 4",
    "Rotation 5",
    "Rotation 6",
  ])
  expect(sizes).toEqual([
    [620, 550],
    [1220, 1610],
  ])
  expect(downloadBlob).toHaveBeenNthCalledWith(
    1,
    expect.any(Blob),
    "volleyball-rotation-2.png"
  )
  expect(downloadBlob).toHaveBeenNthCalledWith(
    2,
    expect.any(Blob),
    "volleyball-rotations.png"
  )
})

test("shows a localized download error and clears it when a retry succeeds", () => {
  const toBlob = vi
    .spyOn(HTMLCanvasElement.prototype, "toBlob")
    .mockImplementationOnce((callback) => callback(null))
    .mockImplementationOnce((callback) => callback(new Blob()))
  render(<VolleyballRotationDiagram messages={m} lang="en" />)
  const button = screen.getByRole("button", { name: m.currentPng })
  vi.mocked(HTMLCanvasElement.prototype.getContext).mockReturnValueOnce(null)
  fireEvent.click(button)
  expect(screen.getByRole("alert").textContent).toBe(m.exportError)
  expect(toBlob).not.toHaveBeenCalled()
  fireEvent.click(button)
  expect(screen.getByRole("alert").textContent).toBe(m.exportError)
  fireEvent.click(button)
  expect(screen.queryByRole("alert")).toBeNull()
})
