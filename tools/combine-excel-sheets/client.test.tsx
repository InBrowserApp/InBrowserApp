import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type { Reply } from "./worker"
import Client from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
class Job {
  static latest: Job
  onmessage?: (event: { data: Reply }) => void
  onerror?: () => void
  postMessage = vi.fn()
  terminate = vi.fn()
  constructor() {
    Job.latest = this
  }
  reply(data: Reply) {
    act(() => this.onmessage?.({ data }))
  }
}

const tab = { headers: ["ID"], sample: new Map([["ID", "001"]]), rows: 2 }
const sheets = [
  { ...tab, name: "April" },
  { ...tab, name: "May" },
  { ...tab, name: "Summary", issue: "header" as const },
]
beforeEach(() => {
  vi.stubGlobal("Worker", Job)
  render(<Client lang="en" messages={m} />)
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})
function open(name = "Accounts.xlsx") {
  fireEvent.change(screen.getByLabelText(m.open, { selector: "input" }), {
    target: { files: [new File(["file"], name)] },
  })
  return Job.latest
}
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))

it("updates sample, source column and download selection", () => {
  expect(screen.getByText(m.drop)).toBeTruthy()
  const job = open()
  expect(screen.getByText(m.opening)).toBeTruthy()
  job.reply({ sheets })
  expect(screen.getByText(m.header)).toBeTruthy()
  expect(screen.getAllByText("001")).toHaveLength(2)
  fireEvent.click(screen.getByRole("checkbox", { name: m.source }))
  expect(screen.getByText("source_sheet")).toBeTruthy()
  click(m.download)
  expect(job.postMessage).toHaveBeenLastCalledWith({
    names: ["April", "May"],
    source: true,
  })
  expect(screen.getByText(m.working)).toBeTruthy()
  job.reply({ error: "formats" })
  expect(screen.getByText(m.formats)).toBeTruthy()
  click(m.none)
  expect(screen.getByText(m.need)).toBeTruthy()
  expect(screen.queryByText(m.download)).toBeNull()
  const box = screen.getByRole("checkbox", { name: /April/ })
  fireEvent.click(box)
  fireEvent.click(box)
  click(m.all)
  click(m.download)
  const blob = new Blob(["data"])
  job.reply({ blob })
  expect(downloadBlob).toHaveBeenCalledWith(blob, "combined.xlsx")
  click(m.clear)
  expect(job.terminate).toHaveBeenCalledOnce()
})
it("terminates a replaced or cancelled worker, ignores late replies and handles invalid files and load errors", () => {
  open("bad.xls")
  expect(screen.getByText(m.invalid)).toBeTruthy()
  const job = open()
  const next = open()
  expect(job.terminate).toHaveBeenCalledOnce()
  job.reply({ sheets })
  expect(screen.queryByRole("checkbox")).toBeNull()
  act(() => next.onerror?.())
  expect(screen.getByText(m.engineUnavailable)).toBeTruthy()
  expect(next.terminate).toHaveBeenCalledOnce()
  next.reply({ sheets })
  expect(screen.queryByRole("checkbox")).toBeNull()
  const last = open()
  click(m.cancel)
  expect(last.terminate).toHaveBeenCalledOnce()
  expect(screen.getByText(m.drop)).toBeTruthy()
  vi.stubGlobal("Worker", undefined)
  open()
  expect(screen.getByText(m.engineUnavailable)).toBeTruthy()
})
