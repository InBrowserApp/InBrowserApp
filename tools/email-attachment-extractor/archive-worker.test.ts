import { afterEach, expect, test, vi } from "vitest"
import { exportArchive } from "./archive-export"
import type { ArchiveReply } from "./archive-worker"

vi.mock("./archive-export", () => ({ exportArchive: vi.fn() }))

afterEach(() => vi.unstubAllGlobals())

test("posts progress, the ZIP result, and localized failure codes", async () => {
  const postMessage = vi.fn<(reply: ArchiveReply) => void>()
  const worker = {
    postMessage,
    onmessage: async (_event: { data: File }) => {},
  }
  vi.stubGlobal("self", worker)
  await import("./archive-worker")
  const data = new File([], "Archive.mbox")
  const zip = new Blob()
  vi.mocked(exportArchive).mockImplementationOnce(async (_file, progress) => {
    progress(0, 2)
    return { zip, count: 4, skipped: 1 }
  })
  await worker.onmessage({ data })
  expect(postMessage.mock.calls).toEqual([
    [{ kind: "progress", done: 0, total: 2 }],
    [{ kind: "ready", zip, count: 4, skipped: 1 }],
  ])
  for (const [error, reason] of [
    [new Error("invalid"), "archiveInvalid"],
    [new RangeError(), "resource"],
    [new Error("unexpected"), "archiveFailed"],
  ]) {
    vi.mocked(exportArchive).mockRejectedValueOnce(error)
    await worker.onmessage({ data })
    expect(postMessage).toHaveBeenLastCalledWith({ kind: "error", reason })
  }
})
