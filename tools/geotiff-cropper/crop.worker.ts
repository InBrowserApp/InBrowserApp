import initGdal from "gdal3.js/dist/package/gdal3.dev.js"
import wasmUrl from "gdal3.js/dist/package/gdal3WebAssembly.wasm?gzip-url"
import dataUrl from "gdal3.js/dist/package/gdal3WebAssembly.data?gzip-url"
import { escapeXml } from "@workspace/geospatial/xml"
import type { PixelWindow } from "./crop"

export type Request = { file: File; window: PixelWindow }
export type CropReply = Blob | null

async function inflate(url: string, type: string) {
  const response = await fetch(url)
  if (!response.ok || !response.body)
    throw new Error("Missing raster engine asset")
  const stream = response.body.pipeThrough(new DecompressionStream("gzip"))
  return URL.createObjectURL(
    await new Response(stream, { headers: { "Content-Type": type } }).blob()
  )
}

self.onmessage = async ({ data }: MessageEvent<Request>) => {
  try {
    const [wasm, assets] = await Promise.all([
      inflate(wasmUrl, "application/wasm"),
      inflate(dataUrl, "application/octet-stream"),
    ])
    const gdal = await initGdal({
      useWorker: false,
      paths: { wasm, data: assets },
      env: { GDAL_PAM_ENABLED: "NO", GDAL_TIFF_INTERNAL_MASK: "YES" },
    }).finally(() => {
      URL.revokeObjectURL(wasm)
      URL.revokeObjectURL(assets)
    })
    const input = new File([data.file], "input.tif")
    let { datasets } = await gdal.open(input)
    let [source] = datasets
    if (!source) throw new Error("Missing source raster")
    let window = ["-srcwin", ...data.window.map(String)]
    let output: Blob
    try {
      // GDAL drops band units when cropping. Restore them in its virtual
      // crop before the unchanged pixels are written to GeoTIFF.
      const { bands, size } = (source.info ?? {}) as {
        bands?: { band: number; unit?: string }[]
        size?: [number, number]
      }
      const [left, top, width, height] = data.window
      const full =
        size && !left && !top && width === size[0] && height === size[1]
      if (!full && bands?.some(({ unit }) => unit)) {
        const vrt = await gdal.gdal_translate(
          source,
          ["-of", "VRT", ...window],
          "selection"
        )
        const xml = new TextDecoder().decode(await gdal.getFileBytes(vrt))
        const withUnits = xml.replace(
          /<VRTRasterBand\b[^>]*\bband="(\d+)"[^>]*>/g,
          (tag, id: string) => {
            const unit = bands.find(({ band }) => band === Number(id))?.unit
            return unit ? `${tag}<UnitType>${escapeXml(unit)}</UnitType>` : tag
          }
        )
        await gdal.close(source)
        datasets = []
        const selection = await gdal.open([
          input,
          new File([withUnits], "selection.vrt"),
        ])
        datasets = selection.datasets
        const cropped = datasets.find(
          (dataset) => dataset.path === "selection.vrt"
        )
        if (!cropped) throw new Error("Missing virtual crop")
        source = cropped
        window = []
      }
      const path = await gdal.gdal_translate(
        source,
        [
          "-of",
          "GTiff",
          ...window,
          "-co",
          "COMPRESS=DEFLATE",
          "-co",
          "TILED=YES",
          "-co",
          "BIGTIFF=IF_SAFER",
        ],
        "crop"
      )
      const bytes = await gdal.getFileBytes(path)
      output = new Blob([new Uint8Array(bytes)], { type: "image/tiff" })
    } finally {
      await Promise.all(datasets.map((dataset) => gdal.close(dataset)))
    }
    self.postMessage(output satisfies CropReply)
  } catch {
    self.postMessage(null satisfies CropReply)
  }
}
