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

const sheets = [
  {
    name: "April",
    columns: [
      { index: 0, label: "A · Region" },
      { index: 2, label: "C" },
    ],
  },
  { name: "May", columns: [], issue: "merged" as const },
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

it("groups by physical column, clears stale previews and downloads a ZIP", () => {
  const job = open()
  screen.getByText(m.opening)
  job.reply({ sheets })
  const [sheet, key] = screen.getAllByRole("combobox")
  const select = (value: string) =>
    fireEvent.change(key!, { target: { value } })
  select("2")
  expect(job.postMessage).toHaveBeenLastCalledWith({
    sheet: 0,
    column: 2,
    download: false,
  })
  job.reply({ error: "many" })
  screen.getByText(m.many)
  select("0")
  job.reply({
    groups: [
      { count: 3, filename: "001-blank.xlsx", value: "" },
      { count: 1, filename: "002-Paris.xlsx", value: "Paris" },
    ],
  })
  screen.getByText(m.blank)
  screen.getByText("Paris")
  click(m.download)
  expect(job.postMessage).toHaveBeenLastCalledWith({
    sheet: 0,
    column: 0,
    download: true,
  })
  const blob = new Blob(["zip"])
  job.reply({ blob })
  expect(downloadBlob).toHaveBeenCalledWith(blob, "split-by-column.zip")
  select("")
  expect(screen.queryByText(m.download)).toBeNull()
  fireEvent.change(sheet!, { target: { value: "1" } })
  screen.getByText(m.merged)
  click(m.clear)
  expect(job.terminate).toHaveBeenCalledOnce()
  act(() => job.onerror?.())
})
it("terminates a replaced or cancelled worker, ignores late replies and handles invalid files and load errors", () => {
  open("bad.xls")
  expect(screen.getByText(m.invalid)).toBeTruthy()
  const job = open()
  const next = open()
  expect(job.terminate).toHaveBeenCalledOnce()
  act(() => job.onerror?.())
  job.reply({ sheets })
  expect(screen.queryByRole("combobox")).toBeNull()
  act(() => next.onerror?.())
  expect(screen.getByText(m.engineUnavailable)).toBeTruthy()
  expect(next.terminate).toHaveBeenCalledOnce()
  next.reply({ sheets })
  expect(screen.queryByRole("combobox")).toBeNull()
  const last = open()
  click(m.cancel)
  expect(last.terminate).toHaveBeenCalledOnce()
  expect(screen.getByText(m.drop)).toBeTruthy()
  vi.stubGlobal("Worker", undefined)
  open()
  expect(screen.getByText(m.engineUnavailable)).toBeTruthy()
})
