import { afterEach, expect, test, vi } from "vitest"
import { openPst } from "@workspace/email/pst"
import type { Archive } from "./export"
import type { Reply, Request } from "./worker"

vi.mock("@workspace/email/pst", () => ({
  openPst: vi.fn(),
  pstSource: vi.fn(),
}))

afterEach(() => vi.unstubAllGlobals())

test("opens a PST and reports the selected folder export result", async () => {
  const worker = {
    onmessage: async (_event: { data: Request }) => {},
    postMessage: vi.fn<(reply: Reply) => void>(),
  }
  vi.stubGlobal("self", worker)
  vi.stubGlobal("FileReaderSync", class {})
  vi.mocked(openPst)
    .mockRejectedValueOnce(new Error("invalid"))
    .mockResolvedValue({
      folders: ["Inbox"],
      folderDetails: [{ label: "Inbox", name: "Inbox", incomplete: false }],
      messages: [],
    } as unknown as Archive)
  await import("./worker")
  const file = new File([], "archive.pst")
  await worker.onmessage({ data: { file } })
  expect(worker.postMessage).toHaveBeenLastCalledWith({ kind: "invalid" })
  await worker.onmessage({ data: { file } })
  expect(worker.postMessage).toHaveBeenLastCalledWith({
    kind: "folders",
    folders: [],
  })
  await worker.onmessage({ data: { folder: 0 } })
  expect(worker.postMessage).toHaveBeenLastCalledWith({ kind: "failed" })
})
