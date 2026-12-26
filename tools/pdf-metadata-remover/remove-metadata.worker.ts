import { readActivePdf } from "@workspace/pdf-rewrite/read"
import { removePdfMetadata } from "./core/remove-pdf-metadata"

export type RemovalResult =
  | { status: "success"; pdf: Blob }
  | { status: "encryptedPdf" | "invalidPdf" }

async function processFile(file: File): Promise<RemovalResult> {
  const input = await readActivePdf(file)
  if (typeof input === "string") return { status: input }
  const bytes = await removePdfMetadata(input)
  return {
    status: "success",
    pdf: new Blob([Uint8Array.from(bytes)], { type: "application/pdf" }),
  }
}

self.onmessage = async ({ data: file }: MessageEvent<File>) => {
  let result: RemovalResult
  try {
    result = await processFile(file)
  } catch {
    result = { status: "invalidPdf" }
  }
  self.postMessage(result)
}
