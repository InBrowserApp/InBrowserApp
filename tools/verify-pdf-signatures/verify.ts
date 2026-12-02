import { PDFDocument } from "pdf-lib"
import { verifyCms } from "./cms"
import { signatureFields, type SignatureField } from "./signature-fields"
import { signedBytes } from "./signed-bytes"
import type { SignatureResult } from "./types"

const timestampFormat = "ETSI.RFC3161"
const supportedFormats = new Set([
  "adbe.pkcs7.detached",
  "ETSI.CAdES.detached",
  timestampFormat,
])

async function checkSignature(
  data: Uint8Array,
  entry: SignatureField
): Promise<SignatureResult> {
  const { field, format, date, range, content } = entry
  const timestamp = format === timestampFormat
  const label = {
    field,
    format,
    timestamp,
    recordedAt: timestamp ? undefined : date,
  }
  if (!format || !content?.length) return { ...label, status: "unreadable" }
  if (!supportedFormats.has(format)) return { ...label, status: "unsupported" }

  const bytes = signedBytes(data, range, content)
  if (!bytes) return { ...label, status: "invalid" }

  const result = await verifyCms(content, bytes.data, timestamp)
  if (result.status !== "verified") return { ...label, ...result }
  return {
    ...label,
    recordedAt: result.time ?? label.recordedAt,
    status: bytes.wholeFile ? "intact" : "changed",
    certificate: result.certificate,
  }
}

export async function verifyPdf(file: File, signal: AbortSignal) {
  const data = new Uint8Array(await file.arrayBuffer())
  signal.throwIfAborted()
  const pdf = await PDFDocument.load(data, {
    ignoreEncryption: true,
    updateMetadata: false,
    throwOnInvalidObject: true,
  })
  if (pdf.isEncrypted) return { error: "protectedError" } as const
  const signatures = signatureFields(pdf)
  const results: SignatureResult[] = []
  for (const signature of signatures) {
    signal.throwIfAborted()
    results.push(await checkSignature(data, signature))
  }
  signal.throwIfAborted()
  return { results }
}
