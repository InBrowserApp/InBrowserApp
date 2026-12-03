import { readKml } from "@workspace/geospatial/kml"
import {
  featuresOf,
  parseGeoJson,
  positionsOf,
} from "@workspace/geospatial/geojson"
import { escapeXml, xmlText } from "@workspace/geospatial/xml"
import type { Feature, Geometry, Position } from "geojson"

function descriptionXml(value: unknown) {
  if (
    value &&
    typeof value === "object" &&
    "@type" in value &&
    value["@type"] === "html" &&
    "value" in value &&
    typeof value.value === "string"
  ) {
    return `<description><![CDATA[${xmlText(value.value).replaceAll("]]>", "]]]]><![CDATA[>")}]]></description>`
  }
  return value == null ? "" : `<description>${escapeXml(value)}</description>`
}

function coordinates(points: Position[]) {
  return `<coordinates>${points.map((point) => point.slice(0, 3).join(",")).join(" ")}</coordinates>`
}

function multi(parts: string[]): string {
  return `<MultiGeometry>${parts.join("")}</MultiGeometry>`
}

function geometryXml(geometry: Geometry): string {
  switch (geometry.type) {
    case "Point":
      return `<Point>${coordinates([geometry.coordinates])}</Point>`
    case "LineString":
      return `<LineString>${coordinates(geometry.coordinates)}</LineString>`
    case "Polygon":
      return `<Polygon>${geometry.coordinates
        .map((ring, index) => {
          const boundary = index === 0 ? "outerBoundaryIs" : "innerBoundaryIs"
          return `<${boundary}><LinearRing>${coordinates(ring)}</LinearRing></${boundary}>`
        })
        .join("")}</Polygon>`
    case "MultiPoint":
      return multi(
        geometry.coordinates.map((part) =>
          geometryXml({ type: "Point", coordinates: part })
        )
      )
    case "MultiLineString":
      return multi(
        geometry.coordinates.map((part) =>
          geometryXml({ type: "LineString", coordinates: part })
        )
      )
    case "MultiPolygon":
      return multi(
        geometry.coordinates.map((part) =>
          geometryXml({ type: "Polygon", coordinates: part })
        )
      )
    case "GeometryCollection":
      return multi(geometry.geometries.map(geometryXml))
  }
}

function placemark({ geometry, properties }: Feature<Geometry | null>) {
  const { name, description, ...fields } = properties ?? {}
  const fieldsXml = Object.entries(fields)
    .map(
      ([key, value]) =>
        `<Data name="${escapeXml(key)}"><value>${escapeXml(value)}</value></Data>`
    )
    .join("")
  const lines = [
    name == null ? "" : `<name>${escapeXml(name)}</name>`,
    descriptionXml(description),
    fieldsXml ? `<ExtendedData>${fieldsXml}</ExtendedData>` : "",
  ]
  if (geometry && positionsOf(geometry).length)
    lines.push(geometryXml(geometry))
  return [
    "    <Placemark>",
    ...lines.filter(Boolean).map((line) => `      ${line}`),
    "    </Placemark>",
  ].join("\n")
}

function convert(input: string, reverse: boolean) {
  if (!reverse) return JSON.stringify(readKml(input), null, 2)
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<kml xmlns="http://www.opengis.net/kml/2.2">',
    "  <Document>",
    ...featuresOf(parseGeoJson(input)).map(placemark),
    "  </Document>",
    "</kml>",
  ].join("\n")
}

export { convert }
