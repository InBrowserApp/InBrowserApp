import {
  inspectRaster,
  northUpGrid,
  previewRaster,
} from "@workspace/geospatial/geotiff"
import { exampleGeoTiff } from "@workspace/geospatial/geotiff-example"
import type { RasterPreview } from "@workspace/geospatial/geotiff"
import type { Grid } from "./crop"

export type Inspection = {
  file: File
  grid: Grid
  crs: string | null
  preview?: RasterPreview
}
export type Reply = Inspection | "invalid" | "unsupported"

self.onmessage = async ({ data }: MessageEvent<File | "example">) => {
  try {
    const file = data === "example" ? await exampleGeoTiff() : data
    const raster = await inspectRaster(file)
    const grid = northUpGrid(raster.image)
    if (!grid) {
      self.postMessage("unsupported" satisfies Reply)
      return
    }
    // Geographic bounds remain usable when this browser cannot decode the preview.
    const preview = await previewRaster(raster).catch(() => undefined)
    self.postMessage(
      { file, grid, crs: raster.details.crs, preview } satisfies Reply,
      {
        transfer: preview ? [preview.pixels.buffer] : [],
      }
    )
  } catch {
    self.postMessage("invalid" satisfies Reply)
  }
}
