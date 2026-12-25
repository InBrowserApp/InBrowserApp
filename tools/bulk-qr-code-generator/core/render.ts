import QRCode from "qrcode"
import { createZip } from "@workspace/archive/write-zip"
import type { Entry, Format } from "./batch"

const options = { errorCorrectionLevel: "M", margin: 4, width: 768 } as const
function payload(value: string): QRCode.QRCodeSegment[] {
  return [{ mode: "byte", data: new TextEncoder().encode(value) }]
}

export function draw(canvas: HTMLCanvasElement, value: string) {
  // qrcode floors the scaled width. For version 37, (768 / 173) * 173 is just below 768.
  return QRCode.toCanvas(canvas, payload(value), {
    ...options,
    width: options.width * (1 + Number.EPSILON),
  })
}

async function png(canvas: HTMLCanvasElement, value: string) {
  await draw(canvas, value)
  return new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((blob) =>
      blob ? resolve(blob) : reject(new Error("PNG export failed"))
    )
  )
}

async function svg(value: string) {
  // SVG rendering is synchronous. Let the browser paint and handle cancellation.
  await new Promise((resolve) => setTimeout(resolve, 0))
  return QRCode.toString(payload(value), { ...options, type: "svg" })
}

export async function buildArchive(
  entries: Entry[],
  format: Format,
  signal: AbortSignal,
  progress: (done: number) => void
) {
  const files = []
  const canvas = document.createElement("canvas")
  for (const { name, value } of entries) {
    signal.throwIfAborted()
    const path = name + "." + format
    const content =
      format === "png" ? await png(canvas, value) : await svg(value)
    files.push({ path, file: new File([content], path) })
    progress(files.length)
  }
  return createZip(files, format === "svg" ? 6 : 0, signal, () => {})
}
