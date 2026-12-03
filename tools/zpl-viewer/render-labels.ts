import type { HighlightRegion, PrintDensity } from "zplr/web"

export const printerDensities = {
  152: 6,
  203: 8,
  300: 12,
  600: 24,
} as const satisfies Record<number, PrintDensity>
export type Dpi = keyof typeof printerDensities
export type Unit = "in" | "mm"

export const sample = `^XA
^FX Sample 4 x 6 in shipping label at 203 DPI
^PW812
^LL1218
^FO48,55^A0N,62,60^FDSHIPPING LABEL^FS
^FO48,148^GB716,3,3^FS
^FO48,196^A0N,34,32^FDSHIP TO^FS
^FO48,260^A0N,49,46^FDMorgan Lee^FS
^FO48,327^A0N,41,38^FD100 Example Avenue^FS
^FO48,383^A0N,41,38^FDPortland, OR 97204^FS
^FO48,476^GB716,3,3^FS
^FO48,530^A0N,33,31^FDTRACKING NUMBER^FS
^FO48,600^BY4^BCN,186,Y,N,N^FD00001234567890^FS
^FO48,908^GB716,3,3^FS
^FO48,966^A0N,29,26^FDSAMPLE - DO NOT SHIP^FS
^XZ`

type PageSize = { width: number; height: number }
type Label = { image: Blob; clipped: boolean }

export type Preview = {
  labels: Label[]
  pageSize: PageSize
  hasWarnings: boolean
}

type RenderResult =
  | Preview
  | { error: "sizeError" | "noLabels" | "renderError" }

export async function readZplFile(file: File) {
  const bytes = new Uint8Array(await file.arrayBuffer())
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes)
  } catch {
    // Binary graphic payloads can include bytes that are invalid UTF-8.
    const chunks: string[] = []
    for (let offset = 0; offset < bytes.length; offset += 16384) {
      chunks.push(
        String.fromCharCode(...bytes.subarray(offset, offset + 16384))
      )
    }
    return chunks.join("")
  }
}

export function inches(value: string, unit: Unit) {
  return Number(value) / (unit === "mm" ? 25.4 : 1)
}

export function outsideLabel(
  region: HighlightRegion,
  width: number,
  height: number
) {
  const radius = region.radius ?? 0
  return (
    region.type !== "origin" &&
    (region.x - radius < 0 ||
      region.y - radius < 0 ||
      region.x + (region.width ?? radius) > width ||
      region.y + (region.height ?? radius) > height)
  )
}

function encodeLabel(canvas: HTMLCanvasElement) {
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob)
      else reject(new Error("Could not encode the label."))
    }, "image/png")
  })
}

export async function renderLabels(
  source: string,
  width: string,
  height: string,
  unit: Unit,
  dpi: Dpi
): Promise<RenderResult> {
  const widthIn = inches(width, unit)
  const heightIn = inches(height, unit)
  const widthDots = Math.round(widthIn * dpi)
  const heightDots = Math.round(heightIn * dpi)

  if (
    !Number.isFinite(widthDots) ||
    !Number.isFinite(heightDots) ||
    widthDots < 1 ||
    heightDots < 1
  ) {
    return { error: "sizeError" }
  }

  const { renderZpl } = await import("zplr/web")
  const job = await renderZpl(source, {
    width: widthDots,
    height: heightDots,
    printDensity: printerDensities[dpi],
  })

  if (!job.labels.length) return { error: "noLabels" }
  // A logo stored on the printer can be absent from an otherwise printable job.
  if (
    job.diagnostics.some(
      (issue) =>
        issue.severity === "error" && issue.code !== "MISSING_GRAPHIC_RESOURCE"
    )
  ) {
    return { error: "renderError" }
  }

  return {
    labels: await Promise.all(
      job.labels.map(async (label) => ({
        image: await encodeLabel(label.canvas),
        clipped: label.highlightRegions.some((region) =>
          outsideLabel(region, widthDots, heightDots)
        ),
      }))
    ),
    pageSize: { width: widthIn * 72, height: heightIn * 72 },
    hasWarnings: job.diagnostics.some((issue) => issue.severity !== "info"),
  }
}

export async function labelsToPdf(labels: Label[], pageSize: PageSize) {
  const { PDFDocument } = await import("pdf-lib")
  const pdf = await PDFDocument.create()
  for (const label of labels) {
    const image = await pdf.embedPng(await label.image.arrayBuffer())
    const page = pdf.addPage([pageSize.width, pageSize.height])
    page.drawImage(image, { x: 0, y: 0, ...pageSize })
  }
  const bytes = await pdf.save()
  return new Blob([new Uint8Array(bytes)], { type: "application/pdf" })
}
