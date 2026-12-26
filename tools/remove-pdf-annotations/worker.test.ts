import { expect, test, vi } from "vitest"
import { readActivePdf } from "@workspace/pdf-rewrite/read"
import { PDFDocument } from "pdf-lib"
import "./worker"
vi.mock("@workspace/pdf-rewrite/read", () => ({ readActivePdf: vi.fn() }))
test("rejects oversized input before reading and reports parser outcomes", async () => {
  const post = vi.spyOn(self, "postMessage").mockImplementation(() => {})
  async function send(size: number, expected: string) {
    await self.onmessage!.call(
      self,
      new MessageEvent("message", { data: { size } })
    )
    expect(post).toHaveBeenLastCalledWith(expected)
  }
  await send(64 * 1024 * 1024 + 1, "limit")
  expect(readActivePdf).not.toHaveBeenCalled()
  const pdf = await PDFDocument.create()
  pdf.addPage()
  vi.mocked(readActivePdf)
    .mockResolvedValueOnce("encryptedPdf")
    .mockResolvedValueOnce("invalidPdf")
    .mockResolvedValueOnce(await pdf.save())
    .mockRejectedValueOnce(new Error())
  await send(50, "encrypted")
  await send(50, "failed")
  await send(50, "empty")
  await send(50, "failed")
  post.mockRestore()
})
