// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import type { Formula } from "./read"
type Reply = Formula[] | "failed"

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
function setup() {
  vi.stubGlobal("Worker", TestWorker)
  const { container } = render(<Client lang="en" messages={m} />)
  return () =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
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
test("exports every match as guarded text and resets pagination when filtering", async () => {
  const pick = setup()
  pick()
  const rows = Array.from({ length: 51 }, (_, i) => ({
    sheet: "@rates",
    address: "B" + (i + 1),
    formula: "=SUM(A1:A2)",
    result: " +1",
  }))
  TestWorker.latest.respond([
    ...rows,
    { sheet: "Other", address: "D9", formula: "=1/0", result: null },
  ])
  expect(screen.getAllByRole("listitem")).toHaveLength(50)
  click(m.more)
  expect(screen.getAllByRole("listitem")).toHaveLength(52)
  click(m.download)
  fireEvent.change(screen.getByRole("combobox"), {
    target: { value: "@rates" },
  })
  expect(screen.getAllByRole("listitem")).toHaveLength(50)
  const search = screen.getByRole("searchbox")
  fireEvent.change(search, { target: { value: "sum(" } })
  click(m.download)
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[1]!
  expect(name).toBe("test-formulas.csv")
  const reader = new FileReader()
  const csv = await new Promise<string>((resolve) => {
    reader.onload = () => resolve(String(reader.result))
    reader.readAsText(blob)
  })
  expect(csv.trimEnd().split("\n")).toHaveLength(52)
  expect(csv).toContain(`"'@rates",B51,"'=SUM(A1:A2)","' +1"`)
  fireEvent.change(search, { target: { value: "b44" } })
  expect(screen.getAllByRole("listitem")).toHaveLength(1)
  fireEvent.change(search, { target: { value: "D9" } })
  screen.getByText(m.none)
})
test("cancels work, ignores superseded results and recovers after read errors", () => {
  const pick = setup()
  pick()
  const first = TestWorker.latest
  click(m.cancel)
  expect(first.terminate).toHaveBeenCalledOnce()
  pick()
  first.respond([])
  screen.getByText(m.busy)
  act(() => TestWorker.latest.onerror())
  screen.getByRole("alert")
  pick()
  TestWorker.latest.respond([])
  screen.getByText(m.empty)
})
