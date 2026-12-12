// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import { compare } from "./core/compare"
import { budget } from "./example"
import m from "./messages/en.json"
import type { Reply } from "./worker"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
class TestWorker {
  static latest: TestWorker
  constructor() {
    TestWorker.latest = this
  }
  onmessage!: (event: { data: Reply }) => void
  onerror!: () => void
  onmessageerror!: () => void
  postMessage = vi.fn()
  terminate = vi.fn()
  respond(data: Reply) {
    act(() => this.onmessage({ data }))
  }
}
const differences = compare(budget(false), budget(true))
const csv = new Blob(["csv"])
function setup() {
  vi.stubGlobal("Worker", TestWorker)
  const { container } = render(<Client lang="en" messages={m} />)
  const files = container.querySelectorAll("input[type=file]")
  return (side: number) =>
    fireEvent.change(files[side]!, {
      target: { files: [new File([""], "test.xlsx")] },
    })
}
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}
function filter(name: string, value: string) {
  fireEvent.change(screen.getByRole("combobox", { name }), {
    target: { value },
  })
}
test("filters the sample, exports the full report and clears sample files on replacement", () => {
  const select = setup()
  click(m.example)
  expect(TestWorker.latest.postMessage).toHaveBeenCalledWith({
    original: "example",
    updated: "example",
    messages: m,
  })
  TestWorker.latest.respond({ csv, differences })
  expect(screen.getAllByRole("row")).toHaveLength(7)
  filter(m.kind, "formula")
  expect(screen.getAllByRole("row")).toHaveLength(2)
  screen.getByText("=SUM(B2:B3)")
  click(m.download)
  expect(downloadBlob).toHaveBeenCalledWith(csv, "workbook-differences.csv")
  filter(m.sheet, "Plan")
  screen.getByText(m.empty)
  select(0)
  expect(screen.queryByText("Budget-v2.xlsx")).toBeNull()
  expect(screen.queryByText(m.reading)).toBeNull()
})
test("cancels stale comparisons and recovers from invalid files and worker errors", () => {
  const select = setup()
  select(0)
  select(1)
  const first = TestWorker.latest
  select(0)
  expect(first.terminate).toHaveBeenCalledOnce()
  first.respond("failed")
  screen.getByText(m.reading)
  TestWorker.latest.respond("updated")
  screen.getByText(m.invalid)
  select(1)
  act(() => TestWorker.latest.onerror())
  screen.getByText(m.failed)
  select(1)
  act(() => TestWorker.latest.onmessageerror())
  screen.getByText(m.failed)
  select(0)
  TestWorker.latest.respond({ csv, differences: [] })
  screen.getByText(m.same)
})
test("paginates and returns to the first page after filtering", () => {
  const select = setup()
  select(1)
  select(0)
  TestWorker.latest.respond({
    csv,
    differences: [
      ...Array.from({ length: 50 }, (_, i) => ({
        sheet: "Plan",
        kind: "removedCell" as const,
        address: "A" + (i + 1),
        before: { value: "", formula: "=1" },
      })),
      differences[0]!,
    ],
  })
  expect(screen.getAllByText(m.noValue)).toHaveLength(50)
  click(m.next)
  screen.getByText("Page 2 of 2")
  click(m.previous)
  screen.getByText("Page 1 of 2")
  click(m.next)
  filter(m.sheet, "Plan")
  expect(screen.getAllByRole("row")).toHaveLength(51)
})
