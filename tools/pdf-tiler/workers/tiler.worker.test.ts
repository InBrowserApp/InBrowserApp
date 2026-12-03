import { PDFDocument } from "pdf-lib"
import { afterEach, expect, test, vi } from "vitest"

import { defaults } from "../core/layout"
import type { Request } from "../worker-client"
import "./tiler.worker"

afterEach(() => vi.restoreAllMocks())

async function send(request: Request) {
  await self.onmessage?.(new MessageEvent("message", { data: request }))
}

test("worker opens a local document and replies with a printable PDF", async () => {
  const reply = vi.spyOn(self, "postMessage").mockImplementation(() => {})
  const invalid = new File(["non-PDF"], "broken.pdf")
  await send({ file: invalid })
  expect(reply).toHaveBeenLastCalledWith({ error: "invalidPdf" })

  const pdf = await PDFDocument.create()
  pdf.addPage([100, 150])
  const file = new File([new Uint8Array(await pdf.save())], "pattern.pdf")
  await send({ file })
  expect(reply).toHaveBeenLastCalledWith({
    pages: [{ width: 100, height: 150 }],
  })

  await send({ settings: { ...defaults, overlap: "10000" } })
  expect(reply).toHaveBeenLastCalledWith({ error: "invalidSettings" })

  vi.spyOn(PDFDocument.prototype, "save").mockRejectedValueOnce(
    new Error("export error")
  )
  await send({ settings: defaults })
  expect(reply).toHaveBeenLastCalledWith({ error: "failed" })

  await send({ settings: defaults })
  const exported = reply.mock.calls.at(-1)?.[0].pdf as Blob
  expect(exported.type).toBe("application/pdf")
  expect(
    (await PDFDocument.load(await exported.arrayBuffer())).getPageCount()
  ).toBe(2)
})
