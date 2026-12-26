import { readActivePdf } from "@workspace/pdf-rewrite/read"
import { clearAnnotations } from "./core/clear"
import type { Reply } from "./types"

async function processFile(file: File): Promise<Reply> {
  if (file.size > 64 * 1024 * 1024) return "limit"
  const input = await readActivePdf(file)
  if (input === "encryptedPdf") return "encrypted"
  if (input === "invalidPdf") return "failed"
  return clearAnnotations(input)
}

self.onmessage = async ({ data }: MessageEvent<File>) => {
  self.postMessage(await processFile(data).catch(() => "failed"))
}
