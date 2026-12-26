import { readDocument } from "./document"
import { featuresOf } from "@workspace/geospatial/geojson"
import { readKml } from "@workspace/geospatial/kml"

export function readFeatures(text: string) {
  return featuresOf(readKml(text)).filter(({ geometry, properties }) => {
    const kind = properties?.["@geometry-type"]
    return (
      geometry !== null && kind !== "groundoverlay" && kind !== "networklink"
    )
  })
}

export async function openFile(file: File) {
  return readFeatures(await readDocument(file))
}
