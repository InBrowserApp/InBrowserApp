import { openZipArchive } from "@workspace/archive/zip"
import { featuresOf } from "@workspace/geospatial/geojson"
import { readKml } from "@workspace/geospatial/kml"
import { readXmlFile } from "@workspace/geospatial/xml"

export function readFeatures(text: string) {
  return featuresOf(readKml(text)).filter(({ geometry, properties }) => {
    const kind = properties?.["@geometry-type"]
    return (
      geometry !== null && kind !== "groundoverlay" && kind !== "networklink"
    )
  })
}

export async function openFile(file: File) {
  if (
    !/\.kmz$/i.test(file.name) &&
    file.type !== "application/vnd.google-earth.kmz"
  ) {
    return readFeatures(await readXmlFile(file))
  }

  const archive = await openZipArchive(file, "archive")
  try {
    const documents = archive.entries.filter(
      (entry) => entry.kind === "file" && entry.extension === "kml"
    )
    const entry =
      documents.find(({ path }) => path.toLowerCase() === "doc.kml") ??
      documents[0]
    if (!entry) throw new Error("Missing KML document")
    return readFeatures(await readXmlFile(await archive.readEntry(entry.path)))
  } finally {
    await archive.dispose()
  }
}
