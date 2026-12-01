import { applyMapshaper } from "@workspace/geospatial/mapshaper"
import { readShapefiles } from "@workspace/geospatial/shapefile"
import { asGeoJson, asZip, readGeoJson, type Conversion } from "./core/convert"
import { example } from "./example"

async function convert(files: File[] | "example"): Promise<Conversion> {
  const json =
    files === "example"
      ? undefined
      : files.find(({ name }) => /\.(geojson|json)$/i.test(name))
  if (files === "example" || json) {
    if (files !== "example" && files.length > 1)
      throw new Error("Choose one GeoJSON file")
    const text = json ? await json.text() : example
    const name = json ? json.name.replace(/\.[^.]+$/, "") : "bay-example"
    const layer = readGeoJson(name, text)
    const entries = await applyMapshaper(
      "-i layer.geojson -proj from=wgs84 -o format=shapefile encoding=utf8",
      { "layer.geojson": asGeoJson(layer) }
    )
    return {
      kind: "shapefile",
      layer,
      zip: asZip(entries),
      skipped: layer.skipped,
    }
  }
  const inputs = await Promise.all(
    files.map(async (file) => ({
      name: file.name,
      bytes: await file.arrayBuffer(),
    }))
  )
  return { kind: "geojson", layers: readShapefiles(inputs) }
}

const scope = self as unknown as {
  onmessage: (event: MessageEvent<File[] | "example">) => Promise<void>
  postMessage: (message: Conversion, transfer?: Transferable[]) => void
}

scope.onmessage = async ({ data }) => {
  try {
    const result = await convert(data)
    if (result.kind === "shapefile")
      scope.postMessage(result, [result.zip.buffer])
    else scope.postMessage(result)
  } catch (error) {
    scope.postMessage({
      kind: "error",
      error:
        error instanceof Error && error.message === "invalidCoordinates"
          ? "invalidCoordinates"
          : "invalid",
    } satisfies Conversion)
  }
}
