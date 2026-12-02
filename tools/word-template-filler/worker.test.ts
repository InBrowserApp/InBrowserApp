import { afterEach, expect, it, vi } from "vitest"
import { fillBatch, type Update } from "./fill"

vi.mock("./fill", () => ({ fillBatch: vi.fn() }))
afterEach(() => vi.unstubAllGlobals())

it("streams the row count, posts the ZIP, and reports an engine error", async () => {
  const scope = {
    onmessage: null as
      | null
      | ((event: MessageEvent<[File, File]>) => Promise<void>),
    postMessage: vi.fn<(message: Update) => void>(),
  }
  vi.stubGlobal("self", scope)
  await import("./worker")

  const template = new File([], "template.docx")
  const csv = new File([], "data.csv")
  const event = new MessageEvent<[File, File]>("message", {
    data: [template, csv],
  })
  const archive = new Blob(["zip"])
  vi.mocked(fillBatch).mockImplementationOnce(
    async (_template, _csv, report) => {
      report(1, 1)
      return { kind: "ready", archive }
    }
  )
  await scope.onmessage!(event)
  expect(fillBatch).toHaveBeenCalledWith(template, csv, expect.any(Function))
  expect(scope.postMessage.mock.calls).toEqual([
    [{ kind: "progress", done: 1, total: 1 }],
    [{ kind: "ready", archive }],
  ])

  vi.mocked(fillBatch).mockRejectedValueOnce(new Error("Could not write batch"))
  await scope.onmessage!(event)
  expect(scope.postMessage).toHaveBeenLastCalledWith({ kind: "failed" })
})
