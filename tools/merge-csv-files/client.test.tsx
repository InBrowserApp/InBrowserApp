import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import m from "./messages/en.json"
import type { Reply, Request } from "./worker"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

const workers: TestWorker[] = []
function current() {
  return workers.at(-1)!
}
class TestWorker {
  onmessage?: (event: MessageEvent<Reply>) => void
  onerror?: () => void
  postMessage = vi.fn<(request: Request) => void>()
  terminate = vi.fn()
  constructor() {
    workers.push(this)
  }
  reply(data: Reply) {
    act(() => this.onmessage?.(new MessageEvent("message", { data })))
  }
  get request() {
    return this.postMessage.mock.lastCall![0]
  }
}
beforeEach(() => {
  vi.stubGlobal("Worker", TestWorker)
  render(<Client lang="en" messages={m} />)
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function button(name: string) {
  return screen.getByRole("button", { name })
}

test("orders the reports, discards stale replies and downloads the latest result", () => {
  fireEvent.click(button(m.example))
  const initial = current()
  fireEvent.click(button("Move January.csv down"))
  expect(initial.terminate).toHaveBeenCalled()
  expect(current().request.files.map((f) => f.name)).toEqual([
    "February.csv",
    "January.csv",
  ])
  initial.reply({ files: [{ kind: "header" }, 2] })
  expect(screen.queryByRole("alert")).toBeNull()
  fireEvent.click(button("Move January.csv up"))
  fireEvent.click(screen.getByRole("checkbox", { name: m.includeSource }))
  expect(current().request.includeSource).toBe(true)
  const output = new Blob(["merged"])
  current().reply({
    files: [11, 10],
    merged: {
      total: 21,
      headers: ["ID", "source_file"],
      missing: true,
      preview: [["001", "January.csv"]],
      output,
    },
  })
  expect(screen.getByText("001")).toBeTruthy()
  expect(screen.getByText(m.blank)).toBeTruthy()
  fireEvent.click(button(m.download))
  expect(downloadBlob).toHaveBeenCalledWith(output, "merged.csv")
  fireEvent.click(button(m.clear))
  expect(button(m.choose)).toBeTruthy()
})

test("identifies input errors and lets a user remove the affected file", () => {
  fireEvent.click(button(m.example))
  current().reply({ files: [{ kind: "wide", row: 7 }, { kind: "header" }] })
  expect(screen.getAllByRole("alert").map((el) => el.textContent)).toEqual([
    "January.csv · " + m.wide.replace("{row}", "7"),
    "February.csv · " + m.header,
  ])
  fireEvent.click(button("Remove January.csv"))
  current().reply({ files: [2] })
  expect(screen.getByText(m.another)).toBeTruthy()
  fireEvent.click(button("Remove February.csv"))
  expect(button(m.choose)).toBeTruthy()
})

test("recovers from worker errors without showing a broken download", () => {
  fireEvent.click(button(m.example))
  act(() => current().onerror?.())
  expect(screen.getByRole("alert").textContent).toBe(m.failed)
  expect(screen.queryByRole("button", { name: m.download })).toBeNull()
  vi.stubGlobal(
    "Worker",
    class {
      constructor() {
        throw new Error("unavailable")
      }
    }
  )
  fireEvent.click(button("Remove January.csv"))
  expect(screen.getByRole("alert").textContent).toBe(m.failed)
})
