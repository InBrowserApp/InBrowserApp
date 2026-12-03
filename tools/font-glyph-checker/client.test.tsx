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
import FontGlyphChecker from "./client"
import m from "./messages/en.json"
import type { FontResponse } from "./workers/font.worker"

const workers: TestWorker[] = []
class TestWorker {
  onmessage?: (event: MessageEvent<FontResponse>) => void
  onerror?: () => void
  postMessage = vi.fn()
  terminate = vi.fn()
  constructor() {
    workers.push(this)
  }
  finish(data: FontResponse) {
    act(() => this.onmessage?.(new MessageEvent("message", { data })))
  }
}

function cmap() {
  const view = new DataView(new ArrayBuffer(40))
  view.setUint16(2, 1)
  view.setUint16(4, 3)
  view.setUint16(6, 10)
  view.setUint32(8, 12)
  view.setUint16(12, 12)
  view.setUint32(16, 28)
  view.setUint32(24, 1)
  view.setUint32(28, 65)
  view.setUint32(32, 67)
  view.setUint32(36, 1)
  return view.buffer
}

function pick(name: string) {
  const file = new File(["test"], name)
  const input = screen
    .getByRole("group", { name: m.font })
    .querySelector("input")!
  fireEvent.change(input, { target: { files: [file] } })
  const worker = workers.at(-1)!
  expect(worker.postMessage).toHaveBeenCalledWith(file)
  return worker
}

function fill(text: string) {
  fireEvent.change(screen.getByRole("textbox", { name: m.text }), {
    target: { value: text },
  })
}

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  workers.length = 0
})

describe("font glyph coverage checker", () => {
  it("checks pasted text with the chosen font and copies unique missing characters", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal("navigator", { clipboard: { writeText } })
    vi.stubGlobal("Worker", TestWorker)
    render(<FontGlyphChecker messages={m} lang="en" />)
    fireEvent.click(screen.getByRole("button", { name: m.sample }))
    expect(
      (screen.getByRole("textbox", { name: m.text }) as HTMLTextAreaElement)
        .value
    ).toContain("漢字")
    fill("AB漢かな漢")
    const worker = pick("sample.woff2")
    expect(screen.getByText(m.reading)).toBeTruthy()
    worker.finish({ cmap: cmap(), glyphCount: 4 })
    expect(screen.getByText("sample.woff2")).toBeTruthy()
    expect(screen.getAllByRole("listitem")).toHaveLength(3)
    const row = screen.getAllByRole("listitem")[0]!
    expect(within(row).getByText("U+6F22")).toBeTruthy()
    expect(row.textContent).toContain("Occurrences 2")
    fireEvent.click(screen.getByRole("button", { name: m.copy }))
    await waitFor(() => expect(writeText).toHaveBeenCalledWith("漢かな"))
    fill("ABC")
    expect(screen.getByText(m.allCovered)).toBeTruthy()
    fill("\n\t \ufe0f")
    expect(screen.getByText(m.noCharacters)).toBeTruthy()
  })

  it("retains the current font if replacement fails and ignores superseded reads", () => {
    vi.stubGlobal("Worker", TestWorker)
    render(<FontGlyphChecker messages={m} lang="en" />)
    const old = pick("superseded.ttf")
    const current = pick("good.ttf")
    expect(old.terminate).toHaveBeenCalled()
    old.finish({ cmap: cmap(), glyphCount: 4 })
    expect(screen.queryByText("superseded.ttf")).toBeNull()
    current.finish({ cmap: cmap(), glyphCount: 4 })
    fill("A漢")
    pick("invalid.ttf").finish({ error: true })
    expect(screen.getByRole("alert").textContent).toBe(m.invalid)
    expect(screen.getByText("good.ttf")).toBeTruthy()
    expect(screen.getByText("U+6F22")).toBeTruthy()
    pick("invalid-cmap.ttf").finish({ cmap: new ArrayBuffer(1), glyphCount: 4 })
    expect(screen.getByRole("alert").textContent).toBe(m.invalid)
    const failed = pick("failed.ttf")
    act(() => failed.onerror?.())
    expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  })

  it("rejects a truncated map on import and keeps the previous results", () => {
    vi.stubGlobal("Worker", TestWorker)
    render(<FontGlyphChecker messages={m} lang="en" />)
    pick("good.ttf").finish({ cmap: cmap(), glyphCount: 4 })
    fill("A漢")
    pick("malformed.ttf").finish({ cmap: cmap().slice(0, 28), glyphCount: 4 })
    expect(screen.getByRole("alert").textContent).toBe(m.invalid)
    expect(screen.getByText("good.ttf")).toBeTruthy()
    expect(screen.getByText("U+6F22")).toBeTruthy()
  })

  it("lets users reveal additional missing characters", () => {
    vi.stubGlobal("Worker", TestWorker)
    render(<FontGlyphChecker messages={m} lang="en" />)
    pick("large.ttf").finish({ cmap: cmap(), glyphCount: 4 })
    fill(
      Array.from({ length: 61 }, (_, index) =>
        String.fromCodePoint(0x4e00 + index)
      ).join("")
    )
    expect(screen.getAllByRole("listitem")).toHaveLength(60)
    fireEvent.click(screen.getByRole("button", { name: m.showMore }))
    expect(screen.getAllByRole("listitem")).toHaveLength(61)
  })
})
