import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import ComparePdf from "./client"
import messages from "./messages/en.json"
import type { PagePair } from "./types"

const mocks = vi.hoisted(() => ({ compare: vi.fn(), preview: vi.fn() }))
vi.mock("./pdf", () => ({
  compareDocuments: mocks.compare,
  readPair: mocks.preview,
}))

const pairs: PagePair[] = [
  { original: 1, revised: 1, status: "same" },
  { original: undefined, revised: 2, status: "added" },
  { original: 2, revised: 3, status: "changed" },
  { original: 3, revised: undefined, status: "removed" },
]

function face(text: string) {
  return { image: document.createElement("canvas"), text }
}

beforeEach(() => {
  mocks.compare.mockImplementation(async (_files, _signal, progress) => {
    progress(0, 6)
    return { original: {}, revised: {}, pairs }
  })
  mocks.preview.mockImplementation(async (_session, pair: PagePair) => ({
    original: pair.original
      ? face(pair.status === "same" ? "Cover" : "Budget 40")
      : undefined,
    revised: pair.revised
      ? face(pair.status === "same" ? "Cover" : "Budget 90")
      : undefined,
    mask:
      pair.status === "changed" ? document.createElement("canvas") : undefined,
  }))
})

afterEach(() => {
  cleanup()
  vi.resetAllMocks()
})

function selectFiles(container: HTMLElement) {
  const inputs = container.querySelectorAll('input[type="file"]')
  fireEvent.change(inputs[0]!, {
    target: { files: [new File(["a"], "old.pdf")] },
  })
  fireEvent.change(inputs[1]!, {
    target: { files: [new File(["b"], "new.pdf")] },
  })
}

function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}

function tab(name: string) {
  fireEvent.mouseDown(screen.getByRole("tab", { name }), {
    button: 0,
    ctrlKey: false,
  })
}

test("selects a changed page, compares both modes, and filters the page list", async () => {
  const { container } = render(<ComparePdf messages={messages} />)
  const action = screen.getByRole<HTMLButtonElement>("button", {
    name: messages.compare,
  })
  expect(action.disabled).toBe(true)
  selectFiles(container)
  expect(action.disabled).toBe(false)
  click(messages.compare)
  await screen.findByText(messages.noPage)
  expect(screen.getByRole("img", { name: "Revised page 2" })).toBeTruthy()
  click(messages.next)
  await screen.findByRole("img", { name: "Revised page 3" })
  expect(screen.getByRole("img", { name: "Original page 2" })).toBeTruthy()
  tab(messages.highlights)
  await screen.findByRole("img", { name: messages.highlights })
  tab(messages.textChanges)
  expect(container.querySelector("del")?.textContent).toBe("40")
  expect(container.querySelector("ins")?.textContent).toBe("90")

  const select = screen.getByRole<HTMLSelectElement>("combobox", {
    name: messages.pages,
  })
  fireEvent.change(select, { target: { value: "0" } })
  await screen.findByText(messages.noTextChanges)
  fireEvent.click(screen.getByRole("checkbox", { name: messages.changesOnly }))
  expect(select.value).toBe("1")
  expect(select.options.length).toBe(3)
  await screen.findByText("Budget 90")
  fireEvent.click(screen.getByRole("checkbox", { name: messages.changesOnly }))
  click(messages.previous)
  await screen.findByText(messages.noTextChanges)
  expect(select.options.length).toBe(4)
})

test("keeps both inputs after failure and releases the previous comparison when replacing a file", async () => {
  const { container, unmount } = render(<ComparePdf messages={messages} />)
  selectFiles(container)
  mocks.compare.mockRejectedValueOnce(new Error("unreadable"))
  click(messages.compare)
  await screen.findByText(messages.compareError)
  expect(screen.getByText("old.pdf")).toBeTruthy()
  expect(screen.getByText("new.pdf")).toBeTruthy()
  click(messages.compare)
  await screen.findByRole("img", { name: "Revised page 2" })
  const previous = mocks.compare.mock.calls[1]![1] as AbortSignal
  fireEvent.change(container.querySelector('input[type="file"]')!, {
    target: { files: [new File(["replacement"], "fixed.pdf")] },
  })
  expect(previous.aborted).toBe(true)
  expect(screen.queryByRole("combobox")).toBeNull()
  click(messages.compare)
  await screen.findByRole("img", { name: "Revised page 2" })
  unmount()
  expect((mocks.compare.mock.calls[2]![1] as AbortSignal).aborted).toBe(true)
})

test("keeps one zoom setting across visual modes and page pairs", async () => {
  const { container } = render(<ComparePdf messages={messages} />)
  selectFiles(container)
  click(messages.compare)
  await screen.findByRole("img", { name: "Revised page 2" })
  click(messages.next)
  await screen.findByRole("img", { name: "Original page 2" })
  click(messages.zoomIn)
  expect(screen.getByRole("region", { name: "Original page 2" }).tabIndex).toBe(
    0
  )
  expect(screen.getByRole("region", { name: "Revised page 3" }).tabIndex).toBe(
    0
  )

  tab(messages.highlights)
  expect(
    screen.getByRole("region", { name: messages.highlights }).tabIndex
  ).toBe(0)
  tab(messages.textChanges)
  expect(screen.queryByRole("button", { name: messages.zoomOut })).toBeNull()
  tab(messages.sideBySide)

  click(messages.previous)
  await screen.findByRole("region", { name: "Revised page 2" })
  click(messages.zoomOut)
  expect(screen.getByRole("img", { name: "Revised page 2" })).toBeTruthy()
})

test("shows progress, cancels comparison, and ignores late results", async () => {
  const { container } = render(<ComparePdf messages={messages} />)
  selectFiles(container)
  let finish!: (value: { pairs: PagePair[] }) => void
  const result = new Promise<{ pairs: PagePair[] }>((resolve) => {
    finish = resolve
  })
  mocks.compare.mockImplementationOnce(async (_files, _signal, progress) => {
    progress(2, 6)
    return result
  })
  click(messages.compare)
  await screen.findByText("Comparing pages · 2 of 6")
  click(messages.cancel)
  finish({ pairs })
  const first = mocks.compare.mock.calls[0]![1] as AbortSignal
  await waitFor(() => expect(first.aborted).toBe(true))
  expect(screen.queryByRole("combobox")).toBeNull()
  expect(screen.getByText("new.pdf")).toBeTruthy()
})

test("recovers from a failed preview and describes pages without selectable text", async () => {
  const { container } = render(<ComparePdf messages={messages} />)
  selectFiles(container)
  mocks.preview.mockRejectedValueOnce(new Error("bad page"))
  click(messages.compare)
  await screen.findByText(messages.previewError)
  mocks.preview.mockResolvedValueOnce({ original: face(""), revised: face("") })
  click(messages.next)
  await screen.findByRole("img", { name: "Revised page 3" })
  tab(messages.highlights)
  expect(screen.getByText(messages.noVisualChanges)).toBeTruthy()
  tab(messages.textChanges)
  expect(screen.getByText(messages.noText)).toBeTruthy()
})
