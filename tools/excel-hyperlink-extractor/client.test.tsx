// @vitest-environment jsdom
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import type { Reply } from "./types"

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
function setup(filename = "test.xlsx") {
  vi.stubGlobal("Worker", TestWorker)
  const { container } = render(<Client lang="en" messages={m} />)
  return () =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [new File([""], filename)] },
    })
}
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})
function readCsv(blob: Blob) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error)
    reader.readAsText(blob)
  })
}
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}
test("exports every match as guarded text and resets pagination when filtering", async () => {
  const pick = setup()
  pick()
  const rows = Array.from({ length: 51 }, (_, i) => ({
    sheet: "@rates",
    address: "B" + (i + 1),
    target: "=SUM(A1:A2)",
    label: i === 0 ? "Guide;=1+1; +2;@name" : " +1",
  }))
  TestWorker.latest.respond([
    ...rows,
    { sheet: "Other", address: "D9", target: "=1/0", label: "" },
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
  expect(name).toBe("test-links.csv")
  const csv = await readCsv(blob)
  expect(csv).toContain(`"Guide;'=1+1;' +2;'@name"`)
  expect(csv.trimEnd().split("\n")).toHaveLength(52)
  expect(csv).toContain(`"'@rates","B51","'=SUM(A1:A2)","' +1"`)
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
  TestWorker.latest.respond("limit")
  screen.getByText(m.limit)
  pick()
  TestWorker.latest.respond([])
  screen.getByText(m.empty)
})
test("copies only matching destinations and clears the confirmation after filtering", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  const pick = setup()
  pick()
  TestWorker.latest.respond([
    { sheet: "A", address: "A1", target: "a", label: "manual" },
    { sheet: "A", address: "A2", target: "b", label: "report" },
  ])
  click(m.copyAll)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith("a\nb")
  fireEvent.change(screen.getByRole("searchbox"), {
    target: { value: "report" },
  })
  click(m.copyAll)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenLastCalledWith("b")
})

test("keeps a single link directly copyable without duplicate bulk controls", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  const pick = setup("表".repeat(82) + ".xlsm")
  pick()
  TestWorker.latest.respond([
    {
      sheet: "Sheet1",
      address: "C3",
      target: "https://example.org/users;@alice",
      label: "Guide",
    },
  ])
  expect(screen.queryByRole("searchbox")).toBeNull()
  expect(screen.queryByText(m.copyAll)).toBeNull()
  click(m.copy + " Sheet1!C3")
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith("https://example.org/users;@alice")
  )
  click(m.download)
  const [blob] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(await readCsv(blob)).toContain("https://example.org/users;'@alice")
  expect(downloadBlob).toHaveBeenCalledExactlyOnceWith(
    expect.any(Blob),
    "表".repeat(78) + "-links.csv"
  )
})
