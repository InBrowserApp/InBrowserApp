import { kml } from "@tmcw/togeojson"
import { geoJsonValue } from "./geojson"
import { parseXml } from "./xml"

export function readKml(input: string) {
  const xml = parseXml(input, "kml")
  const root = xml.documentElement
  for (const element of xml.getElementsByTagNameNS(
    root.namespaceURI,
    "coordinates"
  )) {
    const text = element.textContent?.trim()
    if (!text) continue
    for (const tuple of text.split(/\s+/)) {
      const parts = tuple.split(",")
      if (
        parts.length < 2 ||
        parts.length > 3 ||
        !parts.every((part) => part.trim() && Number.isFinite(Number(part)))
      ) {
        throw new Error("Invalid KML coordinates")
      }
    }
  }

  // toGeoJSON looks up the standard KML tags by unqualified name.
  const standard = Array.from(
    xml.getElementsByTagNameNS(root.namespaceURI, "*")
  )
  for (const element of standard) {
    if (!element.prefix) continue
    const unqualified = xml.createElementNS(
      element.namespaceURI,
      element.localName
    )
    for (const attribute of Array.from(element.attributes)) {
      unqualified.setAttributeNS(
        attribute.namespaceURI,
        attribute.name,
        attribute.value
      )
    }
    unqualified.append(...Array.from(element.childNodes))
    element.replaceWith(unqualified)
  }
  return geoJsonValue(kml(xml))
}
