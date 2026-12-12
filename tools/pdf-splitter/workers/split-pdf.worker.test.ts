import { afterEach, expect, test, vi } from "vitest"
import { PDFDocument } from "pdf-lib"
import type { Request, Reply } from "./split-pdf.worker"

async function run(outputMode: Request["outputMode"], file: File) {
  const postMessage = vi.fn<(reply: Reply) => void>()
  const worker = {
    postMessage,
    onmessage: undefined as
      | undefined
      | ((event: { data: Request }) => Promise<void>),
  }
  vi.stubGlobal("self", worker)
  await import("./split-pdf.worker")
  await worker.onmessage!({
    data: {
      file,
      outputBaseName: "test",
      outputMode,
      multipleMode: "ranges",
      pages: [1, 2],
      segments: [[1], [2]],
    },
  })
  return postMessage.mock.calls[0]![0]
}
afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  vi.resetModules()
})

async function sample() {
  const pdf = await PDFDocument.create()
  pdf.addPage()
  pdf.addPage()
  return new File([new Uint8Array(await pdf.save())], "input.pdf")
}

test("builds a single PDF in the worker", async () => {
  expect(await run("single", await sample())).toMatchObject({
    kind: "pdf",
    fileCount: 1,
    filename: "test.pdf",
  })
})
test("packages the archive in the worker", async () => {
  expect(await run("multiple", await sample())).toMatchObject({
    kind: "zip",
    fileCount: 2,
    filename: "test.zip",
  })
})
test("identifies unreadable input", async () => {
  expect(await run("single", new File(["bad"], "input.pdf"))).toBe(
    "split-failed"
  )
})
test("reports archive failures separately", async () => {
  vi.spyOn(
    await import("../core/zip"),
    "createStoredZip"
  ).mockImplementationOnce(() => {
    throw new Error("ZIP_TOO_LARGE")
  })
  expect(await run("multiple", await sample())).toBe("zip-failed")
})
