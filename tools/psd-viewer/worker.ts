import { getCompositeCanvas, getLayerCanvas, initializeCanvas } from "ag-psd"
import { zipSync } from "fflate"
import { layerFilename } from "./filenames"
import { readDesign, type LayerInfo, type Size } from "./model"

export type Request =
  | { kind: "open"; file: File }
  | { kind: "preview"; id: number }
  | { kind: "export"; id: number | "zip" }

export type Reply =
  | {
      kind: "open"
      result?: {
        size: Size
        layers: LayerInfo[]
        composite: Blob | null
        canExport: boolean
      }
    }
  | { kind: "preview"; id: number; png?: Blob }
  | { kind: "export"; blob?: Blob }

initializeCanvas(
  (width, height) =>
    new OffscreenCanvas(width, height) as unknown as HTMLCanvasElement
)

let design: ReturnType<typeof readDesign>

function encodePng(canvas: HTMLCanvasElement | undefined) {
  return (canvas as unknown as OffscreenCanvas | undefined)?.convertToBlob()
}

async function open(file: File): Promise<Reply> {
  design = readDesign(await file.arrayBuffer())
  const { psd, layers, exportable } = design
  let composite: Blob | null = null
  // Keep the layer list usable when a file has no decodable saved composite.
  if (psd.imageResources?.versionInfo?.hasRealMergedData !== false) {
    try {
      composite = (await encodePng(getCompositeCanvas(psd))) ?? null
    } catch {
      composite = null
    }
  }
  return {
    kind: "open",
    result: {
      size: { width: psd.width, height: psd.height },
      layers,
      composite,
      canExport: exportable.size > 0,
    },
  }
}

async function layerPng(id: number) {
  const png = await encodePng(getLayerCanvas(design.exportable.get(id)!))
  if (!png) throw new Error("Layer has no pixels")
  return png
}

async function zipLayers() {
  const files: Record<string, Uint8Array> = {}
  let index = 0
  for (const [id, layer] of design.exportable) {
    const png = await layerPng(id)
    files[layerFilename(layer.name ?? "", index++)] = new Uint8Array(
      await png.arrayBuffer()
    )
  }
  // PNGs are already compressed.
  const bytes = zipSync(files, { level: 0 })
  return new Blob([bytes], { type: "application/zip" })
}

async function handle(request: Request): Promise<Reply> {
  switch (request.kind) {
    case "open":
      return open(request.file)
    case "preview":
      return {
        kind: "preview",
        id: request.id,
        png: await layerPng(request.id),
      }
    case "export":
      return {
        kind: "export",
        blob: await (request.id === "zip" ? zipLayers() : layerPng(request.id)),
      }
  }
}

self.onmessage = async ({ data }: MessageEvent<Request>) => {
  try {
    self.postMessage(await handle(data))
  } catch {
    self.postMessage(
      data.kind === "preview"
        ? { kind: "preview", id: data.id }
        : { kind: data.kind }
    )
  }
}
