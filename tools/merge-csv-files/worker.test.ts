import { afterEach, expect, test, vi } from "vitest"
import { sampleFiles } from "./sample"
import type { Request, Reply } from "./worker"

afterEach(() => vi.unstubAllGlobals())

test("requires two valid tables and reports the file to fix", async () => {
  const postMessage = vi.fn<(value: Reply) => void>()
  vi.stubGlobal("self", { postMessage })
  await import("./worker")
  async function processFiles(files: File[]) {
    await self.onmessage?.(
      new MessageEvent<Request>("message", {
        data: { files, includeSource: false },
      })
    )
    return postMessage.mock.lastCall![0]
  }
  const reports = sampleFiles()
  expect(await processFiles(reports.slice(0, 1))).toEqual({ files: [2] })
  const problem = await processFiles([
    ...reports,
    new File(["a,a"], "invalid.csv"),
  ])
  expect(problem.files).toEqual([2, 2, { kind: "header" }])
  expect(problem.merged).toBeUndefined()
  const fixed = await processFiles(reports)
  expect(fixed.merged?.headers).toEqual(["Order ID", "Item", "Units", "Region"])
  expect(fixed.merged?.total).toBe(4)
  vi.stubGlobal(
    "Blob",
    class {
      constructor() {
        throw new RangeError("File too large")
      }
    }
  )
  expect(await processFiles(reports)).toBe("failed")
})
