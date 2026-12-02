import { afterEach, expect, it, vi } from "vitest"
import { compareFiles } from "./compare"

vi.mock("./compare", () => ({ compareFiles: vi.fn() }))

afterEach(() => vi.unstubAllGlobals())

it("posts the comparison and reports unexpected engine failures", async () => {
  const scope = {
    onmessage: null as
      | null
      | ((event: MessageEvent<[File, File]>) => Promise<void>),
    postMessage: vi.fn(),
  }
  vi.stubGlobal("self", scope)
  await import("./worker")
  const files = [new File([], "original.docx"), new File([], "revised.docx")]
  const event = new MessageEvent<[File, File]>("message", {
    data: [files[0]!, files[1]!],
  })
  vi.mocked(compareFiles).mockResolvedValueOnce({ kind: "same" })
  await scope.onmessage!(event)
  expect(compareFiles).toHaveBeenCalledWith(...files)
  expect(scope.postMessage).toHaveBeenCalledWith({ kind: "same" })

  vi.mocked(compareFiles).mockRejectedValueOnce(new Error("Worker error"))
  await scope.onmessage!(event)
  expect(scope.postMessage).toHaveBeenCalledWith({ kind: "failed" })
})
