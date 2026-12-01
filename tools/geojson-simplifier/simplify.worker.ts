import { applyMapshaper } from "@workspace/geospatial/mapshaper"
import { simplify, type Response } from "./core/simplify"

async function simplifyPaths(input: string, percentage: number) {
  const output = await applyMapshaper(
    `-i input.geojson -proj from=wgs84 -simplify ${percentage}% keep-shapes -o result.geojson format=geojson combine-layers rfc7946`,
    { "input.geojson": input }
  )
  const file = output["result.geojson"]!
  return typeof file === "string" ? file : new TextDecoder().decode(file)
}

self.onmessage = async ({
  data,
}: MessageEvent<{ file: File; percentage: number }>) => {
  try {
    const result = await simplify(
      await data.file.text(),
      data.percentage,
      simplifyPaths
    )
    self.postMessage({ kind: "result", result } satisfies Response)
  } catch (error) {
    self.postMessage({
      kind: "error",
      error:
        error instanceof Error && error.message === "invalidCoordinates"
          ? "invalidCoordinates"
          : "invalid",
    } satisfies Response)
  }
}
