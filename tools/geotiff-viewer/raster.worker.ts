import { readRaster } from "@workspace/geospatial/geotiff"
import { exampleGeoTiff } from "@workspace/geospatial/geotiff-example"

self.onmessage = async ({
  data,
}: MessageEvent<{ source: File | "example"; band?: number }>) => {
  try {
    const file =
      data.source === "example" ? await exampleGeoTiff() : data.source
    const preview = await readRaster(file, data.band)
    self.postMessage({ file, preview }, { transfer: [preview.pixels.buffer] })
  } catch {
    self.postMessage(null)
  }
}
