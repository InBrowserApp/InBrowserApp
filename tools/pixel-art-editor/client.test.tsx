// @vitest-environment jsdom
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import { exportDrawing } from "./export"
import english from "./messages/en.json"
import { exampleProject, parseProject, STORAGE_KEY } from "./project"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
vi.mock("./export", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./export")>()),
  exportDrawing: vi.fn(),
}))

const title = "Pixel Art & Animation Editor"
const button = (name: string) => screen.getByRole("button", { name })
const board = () => screen.getByRole("application", { name: english.canvas })
const saved = () => parseProject(localStorage.getItem(STORAGE_KEY)!)
function setup() {
  return render(<Client messages={english} lang="en" title={title} />)
}
function pick(menu: string, name: string) {
  fireEvent.keyDown(button(menu), { key: "ArrowDown" })
  fireEvent.click(screen.getByRole("menuitem", { name }))
}

afterEach(() => {
  cleanup()
  localStorage.clear()
  vi.useRealTimers()
  vi.resetAllMocks()
})

it("draws, fills and erases a selected frame with keyboard, undo and redo", () => {
  setup()
  fireEvent.keyDown(board(), { key: " " })
  expect(saved().frames[0]?.cells[0]).toBe(4)
  fireEvent.keyDown(board(), { key: "ArrowRight" })
  fireEvent.keyDown(board(), { key: "Enter" })
  expect(saved().frames[0]?.cells[1]).toBe(4)
  fireEvent.click(button(english.eraser))
  fireEvent.keyDown(board(), { key: " " })
  expect(saved().frames[0]?.cells[1]).toBe(0)
  fireEvent.keyDown(board(), { key: "z", ctrlKey: true })
  expect(saved().frames[0]?.cells[1]).toBe(4)
  fireEvent.click(button(english.redo))
  expect(saved().frames[0]?.cells[1]).toBe(0)
  fireEvent.click(button(english.fill))
  fireEvent.keyDown(board(), { key: " " })
  expect(saved().frames[0]?.cells[1]).toBe(4)
  const color = screen.getByLabelText(english.customColor)
  fireEvent.change(color, { target: { value: "#121314" } })
  fireEvent.click(button(english.addColor))
  fireEvent.click(button(english.addColor))
  expect(saved().palette.filter((hex) => hex === "#121314")).toHaveLength(1)
  fireEvent.click(button(english.pan))
  fireEvent.click(button("Color #121314"))
  expect(button(english.pencil).getAttribute("aria-pressed")).toBe("true")
  fireEvent.click(button(english.zoomIn))
  fireEvent.click(button(english.zoomOut))
  fireEvent.click(button(english.fit))
})

it("duplicates, moves, inserts and deletes frames while preserving the project", () => {
  const { unmount } = setup()
  fireEvent.click(button("Frame 2"))
  fireEvent.click(button(english.duplicate))
  expect(saved().frames[2]?.cells).toEqual(saved().frames[1]?.cells)
  expect(button("Frame 3").getAttribute("aria-pressed")).toBe("true")
  fireEvent.click(button(english.earlier))
  expect(saved().frames.map((frame) => frame.id)).toEqual([1, 5, 2, 3, 4])
  fireEvent.click(button(english.later))
  fireEvent.click(button(english.addFrame))
  expect(saved().frames[3]?.cells.every((cell) => cell === 0)).toBe(true)
  fireEvent.click(screen.getByRole("checkbox", { name: english.onion }))
  expect(board().querySelector('g[opacity=".25"]')).toBeTruthy()
  fireEvent.click(screen.getByRole("checkbox", { name: english.grid }))
  expect(
    board().querySelector('path[vector-effect="non-scaling-stroke"]')
  ).toBeNull()
  fireEvent.click(button(english.deleteFrame))
  expect(saved().frames).toHaveLength(5)
  fireEvent.change(screen.getByRole("spinbutton", { name: english.width }), {
    target: { value: "10" },
  })
  fireEvent.click(button(english.resize))
  expect(saved().frames.every(({ cells }) => cells.length === 160)).toBe(true)
  fireEvent.click(button(english.undo))
  expect(
    screen.getByRole<HTMLInputElement>("spinbutton", { name: english.width })
      .value
  ).toBe("16")
  expect(button(english.resize).hasAttribute("disabled")).toBe(true)
  fireEvent.click(button(english.redo))
  fireEvent.change(screen.getByRole("combobox", { name: english.fps }), {
    target: { value: "12" },
  })
  unmount()
  setup()
  expect(saved()).toMatchObject({ width: 10, height: 16, fps: 12 })
})

it("loops at the selected speed, pauses on the visible frame and stops when there is only one frame", () => {
  vi.useFakeTimers()
  const { container } = setup()
  const previewFrame = () =>
    container
      .querySelector("[data-preview-frame]")
      ?.getAttribute("data-preview-frame")
  expect(previewFrame()).toBe("1")
  fireEvent.click(button(english.play))
  act(() => vi.advanceTimersByTime(125))
  expect(previewFrame()).toBe("2")
  fireEvent.click(button(english.pause))
  act(() => vi.advanceTimersByTime(500))
  expect(previewFrame()).toBe("2")
  fireEvent.click(button("Frame 2"))
  fireEvent.click(button("Frame 1"))
  expect(previewFrame()).toBe("1")
  fireEvent.click(button(english.play))
  pick(english.project, english.newProject)
  expect(button(english.play).hasAttribute("disabled")).toBe(true)
  expect(screen.getAllByRole("combobox", { name: english.fps })).toHaveLength(1)
  fireEvent.click(button(english.addFrame))
  expect(button(english.play).hasAttribute("disabled")).toBe(false)
})

it("saves and reopens editable projects and preserves the drawing after a bad import", async () => {
  const { container } = setup()
  pick(english.project, english.save)
  expect(vi.mocked(downloadBlob).mock.calls[0]?.[1]).toBe(
    "pixel-art-project.json"
  )
  pick(english.project, english.newProject)
  const file = container.querySelector('input[type="file"]')!
  fireEvent.change(file, { target: { files: [new File(["{}"], "bad.json")] } })
  expect((await screen.findByRole("alert")).textContent).toBe(
    english.invalidProject
  )
  expect(saved().frames).toHaveLength(1)
  fireEvent.change(file, {
    target: {
      files: [new File([JSON.stringify(exampleProject())], "good.json")],
    },
  })
  await waitFor(() => expect(saved().frames).toHaveLength(4))
  expect(screen.queryByRole("alert")).toBeNull()
  pick(english.project, english.example)
  expect(saved()).toEqual(exampleProject())
})

it("uses the selected frame and scale to export and signals an encoding failure", async () => {
  vi.mocked(exportDrawing)
    .mockResolvedValueOnce({ blob: new Blob(), name: "fixture.png" })
    .mockRejectedValueOnce(new Error("export failed"))
  setup()
  fireEvent.click(button("Frame 2"))
  fireEvent.change(screen.getByRole("combobox", { name: english.scale }), {
    target: { value: "4" },
  })
  pick(english.export, english.framePng)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "fixture.png")
  )
  expect(exportDrawing).toHaveBeenCalledWith(saved(), 4, 1, "framePng")
  pick(english.export, english.apng)
  expect((await screen.findByRole("alert")).textContent).toBe(
    english.exportError
  )
})
