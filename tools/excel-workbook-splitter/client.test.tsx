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
  { name: "Summary", range: "A1:D2", hidden: 0, missing: 0 },
  { name: "Other", range: null, hidden: 0, missing: 1 },
  { name: "Notes", range: "A1", hidden: 1, missing: 0 },
  { name: "Private", range: "A1", hidden: 2, missing: 2 },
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
it("only selects visible sheets by default and warns about missing values for the chosen sheets", () => {
  expect(screen.getByText(m.drop)).toBeTruthy()
  const job = open()
  expect(screen.getByText(m.opening)).toBeTruthy()
  job.reply({ sheets })
  expect(screen.getByText(m.missing.replace("{count}", "1"))).toBeTruthy()
  expect(screen.getByText(m.empty)).toBeTruthy()
  expect(screen.getByText(m.veryHidden)).toBeTruthy()
  click(m.downloadZip)
  expect(job.postMessage).toHaveBeenLastCalledWith({
    names: ["Summary", "Other"],
  })
  expect(screen.getByText(m.working)).toBeTruthy()
  job.reply({ error: "resource" })
  expect(screen.getByText(m.resource)).toBeTruthy()
  click(m.none)
  expect(screen.getByRole("button", { name: m.download })).toHaveProperty(
    "disabled",
    true
  )
  expect(screen.queryByRole("alert")?.textContent).not.toContain(
    "Formula cells"
  )
  const box = screen.getByRole("checkbox", { name: /Private/ })
  fireEvent.click(box)
  expect(screen.getByText(m.missing.replace("{count}", "2"))).toBeTruthy()
  click(m.download)
  expect(job.postMessage).toHaveBeenLastCalledWith({ names: ["Private"] })
  const blob = new Blob(["file"])
  job.reply({ blob, filename: "Private.xlsx" })
  expect(downloadBlob).toHaveBeenCalledWith(blob, "Private.xlsx")
  fireEvent.click(box)
  click(m.visible)
  expect(box.getAttribute("aria-checked")).toBe("false")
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
