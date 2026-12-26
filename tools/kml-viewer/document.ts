import { openZipArchive } from "@workspace/archive/zip"
import { readXmlFile } from "@workspace/geospatial/xml"

export class KmlLimitError extends RangeError {}

export async function readDocument(file: File, maxBytes = Infinity) {
  if (
    !/\.kmz$/i.test(file.name) &&
    file.type !== "application/vnd.google-earth.kmz"
  ) {
    if (file.size > maxBytes) throw new KmlLimitError("KML too large")
    return readXmlFile(file)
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
    if (entry.size > maxBytes) throw new KmlLimitError("KML too large")
    const blob = await archive.readEntry(entry.path)
    if (blob.size > maxBytes) throw new KmlLimitError("KML too large")
    return readXmlFile(blob)
  } finally {
    await archive.dispose()
  }
}
