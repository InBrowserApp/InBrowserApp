import {
  inspectRaster,
  northUpGrid,
  previewRaster,
} from "@workspace/geospatial/geotiff"
import { exampleGeoTiff } from "@workspace/geospatial/geotiff-example"
import { distanceFactor, sampleLine } from "./profile"
import type { RasterPreview } from "@workspace/geospatial/geotiff"
import type { ProfileSample, Transect } from "./profile"

export type Request =
  | { type: "open"; file: File | "example" }
  | { type: "sample"; line: Transect; id: number }

export type Reply =
  | { type: "ready"; file: File; preview: RasterPreview }
  | { type: "invalid" | "unsupported" }
  | { type: "profile"; id: number; samples: ProfileSample[] }
  | { type: "sampleError"; id: number }

async function open(file: File) {
  const { image, tiff, details } = await inspectRaster(file)
  const grid = northUpGrid(image)
  const factor = distanceFactor(image.getGeoKeys())
  if (!grid || factor === undefined || details.bands !== 1 || details.color) {
    self.postMessage({ type: "unsupported" } satisfies Reply)
    return
  }
  if (
    factor === null &&
    (grid.north > 90.000000001 ||
      grid.north - grid.height * grid.pixelHeight < -90.000000001)
  ) {
    self.postMessage({ type: "unsupported" } satisfies Reply)
    return
  }

  const metadata = await image.getGDALMetadata(0)
  const scale = Number(metadata?.SCALE ?? 1)
  const offset = Number(metadata?.OFFSET ?? 0)
  if (!Number.isFinite(scale) || !Number.isFinite(offset)) {
    self.postMessage({ type: "unsupported" } satisfies Reply)
    return
  }
  let mask: typeof image | undefined
  const count = await tiff.getImageCount()
  for (let index = 1; index < count; index++) {
    const candidate = await tiff.getImage(index)
    const type = candidate.getFileDirectory().getValue("NewSubfileType") ?? 0
    if (
      type & 4 &&
      candidate.getWidth() === grid.width &&
      candidate.getHeight() === grid.height
    ) {
      mask = candidate
      break
    }
  }
  const preview = await previewRaster({ image, tiff, details }, 0, mask)
  self.postMessage({ type: "ready", file, preview } satisfies Reply, {
    transfer: [preview.pixels.buffer],
  })
  return {
    image,
    grid,
    factor,
    calibration: { noData: details.noData, scale, offset, mask },
  }
}

let terrain: Awaited<ReturnType<typeof open>>
let sampling: AbortController | undefined

self.onmessage = async ({ data }: MessageEvent<Request>) => {
  if (data.type === "open") {
    try {
      terrain = await open(
        data.file === "example" ? await exampleGeoTiff() : data.file
      )
    } catch {
      self.postMessage({ type: "invalid" } satisfies Reply)
    }
    return
  }

  if (!terrain) return
  sampling?.abort()
  const task = new AbortController()
  sampling = task
  const { image, grid, factor, calibration } = terrain
  try {
    const samples = await sampleLine(
      image,
      grid,
      factor,
      data.line,
      calibration,
      task.signal
    )
    if (!task.signal.aborted) {
      self.postMessage({
        type: "profile",
        id: data.id,
        samples,
      } satisfies Reply)
    }
  } catch {
    if (!task.signal.aborted) {
      self.postMessage({ type: "sampleError", id: data.id } satisfies Reply)
    }
  }
}
