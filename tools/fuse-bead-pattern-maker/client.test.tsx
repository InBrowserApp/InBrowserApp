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
import { parsePattern } from "./pattern"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

const storage = "inbrowser:fuse-bead-pattern"
const title = "Fuse Bead Pattern Maker"

function setup() {
  return render(<Client messages={english} lang="en" title={title} />)
}
function button(name: string) {
  return screen.getByRole("button", { name })
}
function stored() {
  return parsePattern(localStorage.getItem(storage)!)
}
function project() {
  fireEvent.keyDown(button(english.project), { key: "ArrowDown" })
}

afterEach(() => {
  cleanup()
  localStorage.clear()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  vi.clearAllMocks()
})

it("draws and erases beads, undoes and redoes edits, and restores the saved design", () => {
  const { unmount } = setup()
  const board = screen.getByRole("application", { name: english.board })
  fireEvent.keyDown(board, { key: "ArrowRight" })
  fireEvent.keyDown(board, { key: " " })
  expect(stored().cells[1]).toBe(5)
  fireEvent.click(button(english.eraser))
  fireEvent.keyDown(board, { key: "Enter" })
  expect(stored().cells[1]).toBe(0)
  fireEvent.click(button(english.undo))
  expect(stored().cells[1]).toBe(5)
  fireEvent.keyDown(board, { key: "z", ctrlKey: true, shiftKey: true })
  expect(stored().cells[1]).toBe(0)
  fireEvent.click(button(english.fill))
  fireEvent.click(button("Hama 18"))
  fireEvent.keyDown(board, { key: " " })
  expect(stored().cells[0]).toBe(2)
  fireEvent.click(button(english.pan))
  fireEvent.keyDown(board, { key: " " })
  fireEvent.click(button("Hama 04"))
  expect(button(english.pencil).getAttribute("aria-pressed")).toBe("true")
  fireEvent.click(button(english.zoomIn))
  fireEvent.click(button(english.zoomOut))
  fireEvent.click(button(english.fit))
  unmount()
  setup()
  expect(stored().cells[0]).toBe(2)
})

it("extends the pattern without clearing its artwork and adds a custom color once", () => {
  setup()
  const original = stored()
  fireEvent.change(screen.getByLabelText(english.columns), {
    target: { value: "2" },
  })
  fireEvent.click(button(english.resize))
  expect(stored().columns).toBe(2)
  expect(stored().cells.filter(Boolean)).toEqual(original.cells.filter(Boolean))
  fireEvent.change(screen.getByLabelText(english.customColor), {
    target: { value: "#2d3355" },
  })
  fireEvent.click(button(english.addColor))
  fireEvent.click(button(english.addColor))
  expect(
    stored().palette.filter((color) => color.hex === "#2d3355")
  ).toHaveLength(1)
})

it("downloads an editable project, clears with undo, and recovers from an invalid project", async () => {
  const { container } = setup()
  project()
  fireEvent.click(screen.getByRole("menuitem", { name: english.save }))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("fuse-bead-pattern.json")
  project()
  fireEvent.click(screen.getByRole("menuitem", { name: english.newChart }))
  expect(screen.getByText(english.empty)).toBeDefined()
  fireEvent.click(button(english.undo))
  const initial = stored()
  const input = container.querySelector<HTMLInputElement>(
    'input[accept="application/json,.json"]'
  )!
  vi.spyOn(input as HTMLInputElement, "click")
  project()
  fireEvent.click(screen.getByRole("menuitem", { name: english.open }))
  expect(input.click).toHaveBeenCalledOnce()
  fireEvent.change(input, { target: { files: [new File(["{}"], "bad.json")] } })
  expect((await screen.findByRole("alert")).textContent).toBe(
    english.invalidProject
  )
  expect(stored()).toEqual(initial)
  fireEvent.change(input, {
    target: { files: [new File([await blob.text()], name)] },
  })
  await waitFor(() => expect(screen.queryByRole("alert")).toBeNull())
  project()
  fireEvent.click(screen.getByRole("menuitem", { name: english.example }))
  expect(stored()).toEqual(initial)
})

it("imports a transparent image and preserves work on a failed import", async () => {
  const close = vi.fn()
  const drawImage = vi.fn()
  const bitmap = { width: 58, height: 29, close }
  vi.stubGlobal(
    "createImageBitmap",
    vi
      .fn()
      .mockRejectedValueOnce(new Error("decode"))
      .mockResolvedValueOnce(bitmap)
  )
  const data = new Uint8ClampedArray(29 * 29 * 4)
  data.set([249, 127, 41, 255])
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    drawImage,
    getImageData: () => ({ data }),
  } as unknown as CanvasRenderingContext2D)
  const { container } = setup()
  const original = stored()
  const input = container.querySelector<HTMLInputElement>(
    'input[accept^="image/"]'
  )!
  vi.spyOn(input, "click")
  fireEvent.click(button(english.importImage))
  expect(input.click).toHaveBeenCalledOnce()
  fireEvent.change(input, {
    target: { files: [new File(["invalid"], "bad.png")] },
  })
  expect((await screen.findByRole("alert")).textContent).toBe(
    english.invalidImage
  )
  expect(stored()).toEqual(original)
  fireEvent.change(input, {
    target: { files: [new File(["fake"], "new.png")] },
  })
  await waitFor(() => expect(stored().cells.filter(Boolean)).toEqual([5]))
  expect(drawImage).toHaveBeenCalledWith(bitmap, 0, 7, 29, 15)
  expect(close).toHaveBeenCalledOnce()
  fireEvent.click(button(english.undo))
  expect(stored()).toEqual(original)
})

it("labels a blocked print action without changing the board", () => {
  vi.spyOn(window, "open").mockReturnValue(null)
  setup()
  fireEvent.click(button(english.print))
  expect(screen.getByRole("alert").textContent).toBe(english.printUnavailable)
})
