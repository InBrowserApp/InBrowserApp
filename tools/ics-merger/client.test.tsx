import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import m from "./messages/en.json"
import type { MergeReply, MergeRequest } from "./worker"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
let instances: TestWorker[]
class TestWorker {
  onmessage?: (event: MessageEvent<MergeReply>) => void
  postMessage = vi.fn<(selection: MergeRequest) => void>()
  terminate = vi.fn()
  constructor() {
    instances.push(this)
  }
  reply(data: MergeReply) {
    act(() => this.onmessage?.(new MessageEvent("message", { data })))
  }
}
beforeEach(() => {
  instances = []
  vi.stubGlobal("Worker", TestWorker)
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("shows conflicting input names, invalidates stale output after removal, and downloads the current selection", () => {
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  const instance = instances.at(-1)!
  const initial = instance.postMessage.mock.lastCall![0]
  const [first, second] = initial.files
  const counts = new Map([
    [first!.id, 2],
    [second!.id, 2],
  ])
  const conflict = { zone: "Office/Local", files: [first!.id, second!.id] }
  instance.reply({
    revision: initial.revision,
    counts,
    count: 3,
    duplicates: 1,
    conflict,
  })
  const alert = screen.getByRole("alert")
  expect(alert.textContent).toContain("Office/Local")
  expect(alert.textContent).toContain(first!.file.name)
  expect(alert.textContent).toContain(second!.file.name)
  expect(screen.queryByRole("button", { name: m.download })).toBeNull()

  fireEvent.click(
    screen.getByRole("button", {
      name: m.remove.replace("{name}", second!.file.name),
    })
  )
  const next = instance.postMessage.mock.lastCall![0]
  const result = new Blob(["calendar"])
  instance.reply({
    revision: initial.revision,
    counts,
    count: 3,
    duplicates: 1,
    output: result,
  })
  expect(screen.queryByRole("button", { name: m.download })).toBeNull()
  instance.reply({
    revision: next.revision,
    counts: new Map([[first!.id, 2]]),
    count: 2,
    duplicates: 0,
    output: result,
  })
  fireEvent.click(screen.getByRole("button", { name: m.download }))
  expect(downloadBlob).toHaveBeenCalledWith(result, "merged-calendar.ics")
})
