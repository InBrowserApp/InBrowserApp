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
import { parsePattern, type Mode } from "./pattern"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

const storage = "inbrowser:needle-chart"
const title = "Knitting & Filet Crochet Chart Maker"
function setup() {
  return render(<Client messages={english} lang="en" title={title} />)
}
function button(name: string) {
  return screen.getByRole("button", { name })
}
function stored(mode: Mode) {
  return parsePattern(localStorage.getItem(`${storage}:${mode}`)!)
}
function project() {
  fireEvent.keyDown(button(english.project), { key: "ArrowDown" })
}
function chart() {
  return screen.getByRole("application", { name: english.chart })
}

afterEach(() => {
  cleanup()
  localStorage.clear()
  vi.restoreAllMocks()
  vi.clearAllMocks()
})

it("keeps the two charts and their undo history separate, including after reload", () => {
  const { unmount } = setup()
  fireEvent.keyDown(chart(), { key: " " })
  expect(stored("knitting").cells[0]).toBe(1)
  fireEvent.click(button(english.filet))
  expect(
    screen.getByRole("columnheader", { name: english.meshPalette })
  ).toBeDefined()
  expect(screen.queryByText(english.work)).toBeNull()
  fireEvent.keyDown(chart(), { key: " " })
  expect(stored("filet").cells[0]).toBe(1)
  fireEvent.click(button(english.undo))
  expect(stored("filet").cells[0]).toBe(0)
  expect(stored("knitting").cells[0]).toBe(1)
  fireEvent.click(button(english.redo))
  unmount()
  setup()
  expect(localStorage.getItem(storage)).toBe("filet")
  expect(stored("filet").cells[0]).toBe(1)
  fireEvent.click(button(english.knitting))
  expect(stored("knitting").cells[0]).toBe(1)
})

it("changes numbering and size and renders the correct stitch key", () => {
  setup()
  expect(screen.getByText(english.wrongSide)).toBeDefined()
  fireEvent.change(screen.getByLabelText(english.work), {
    target: { value: "round" },
  })
  expect(stored("knitting").inRound).toBe(true)
  expect(screen.queryByText(english.wrongSide)).toBeNull()
  fireEvent.change(screen.getByLabelText(english.width), {
    target: { value: "20" },
  })
  fireEvent.click(button(english.resize))
  expect(stored("knitting").width).toBe(20)
  fireEvent.click(button(english.ssk))
  fireEvent.keyDown(chart(), { key: "ArrowRight" })
  fireEvent.keyDown(chart(), { key: "Enter" })
  expect(stored("knitting").cells[1]).toBe(4)
  fireEvent.click(button(english.eraser))
  fireEvent.keyDown(chart(), { key: " " })
  expect(stored("knitting").cells[1]).toBe(0)
  fireEvent.keyDown(chart(), { key: "z", ctrlKey: true })
  expect(stored("knitting").cells[1]).toBe(4)
  fireEvent.click(button(english.zoomIn))
  fireEvent.click(button(english.pan))
  fireEvent.keyDown(chart(), { key: " " })
  fireEvent.click(button(english.purl))
  expect(button(english.pencil).getAttribute("aria-pressed")).toBe("true")
  fireEvent.click(button(english.zoomOut))
  fireEvent.click(button(english.fit))
})

it("opens saved projects and preserves edits when a project or pop-up fails", async () => {
  const { container } = setup()
  fireEvent.click(button(english.filet))
  project()
  fireEvent.click(screen.getByRole("menuitem", { name: english.save }))
  const [blob, filename] = vi.mocked(downloadBlob).mock.calls[0]!
  const saved = stored("filet")
  project()
  fireEvent.click(screen.getByRole("menuitem", { name: english.newChart }))
  expect(stored("filet").cells.some(Boolean)).toBe(false)
  fireEvent.click(button(english.knitting))
  const input = container.querySelector<HTMLInputElement>('input[type="file"]')!
  vi.spyOn(input, "click")
  project()
  fireEvent.click(screen.getByRole("menuitem", { name: english.open }))
  expect(input.click).toHaveBeenCalledOnce()
  fireEvent.change(input, {
    target: { files: [new File(["{}"], "invalid.json")] },
  })
  expect((await screen.findByRole("alert")).textContent).toBe(
    english.invalidProject
  )
  fireEvent.change(input, {
    target: { files: [new File([await blob.text()], filename)] },
  })
  await waitFor(() => expect(localStorage.getItem(storage)).toBe("filet"))
  expect(stored("filet")).toEqual(saved)
  project()
  fireEvent.click(screen.getByRole("menuitem", { name: english.example }))
  expect(stored("filet")).toEqual(saved)
  vi.spyOn(window, "open").mockReturnValue(null)
  fireEvent.click(button(english.print))
  expect(screen.getByRole("alert").textContent).toBe(english.printUnavailable)
})

it("leaves the other mode's saved chart alone when editing or switching", () => {
  setup()
  const otherTab = {
    ...stored("filet"),
    width: 4,
    height: 4,
    cells: Array<number>(16).fill(1),
  }
  localStorage.setItem(`${storage}:filet`, JSON.stringify(otherTab))
  fireEvent.keyDown(chart(), { key: " " })
  expect(stored("filet")).toEqual(otherTab)
  fireEvent.click(button(english.filet))
  expect(stored("filet")).toEqual(otherTab)
})
