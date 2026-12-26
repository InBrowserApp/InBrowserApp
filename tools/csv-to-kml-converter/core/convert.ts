import {
  readPoints,
  xmlPreview,
  type Table,
  type Mapping,
  type Conversion,
} from "@workspace/record-csv/coordinates"
import { escapeXml } from "@workspace/geospatial/xml"

export type Kind = "placemarks" | "path"
export function convert(
  table: Table,
  mapping: Mapping,
  kind: Kind
): Conversion<"shortPath"> {
  const data = readPoints(table, mapping)
  if (!data.points) return data
  const { points } = data
  if (kind === "path" && points.length < 2)
    return { error: "shortPath" } as const
  const positions = points.map((p) => p.lon + "," + p.lat)
  const marks = points.map(({ name, ele, description }, i) => {
    const coord = positions[i] + (ele ? "," + ele : "")
    // Earth interprets the description as HTML after parsing the XML.
    return [
      "  <Placemark>",
      name && "    <name>" + escapeXml(name) + "</name>",
      description &&
        "    <description>" +
          escapeXml(escapeXml(description)) +
          "</description>",
      "    <Point>",
      ele && "      <altitudeMode>absolute</altitudeMode>",
      "      <coordinates>" + coord + "</coordinates>",
      "    </Point>",
      "  </Placemark>",
    ]
      .filter(Boolean)
      .join("\n")
  })
  return xmlPreview(marks, (lines) =>
    [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<kml xmlns="http://www.opengis.net/kml/2.2">',
      "<Document>",
      ...lines,
      ...(kind === "path"
        ? [
            "  <Placemark>",
            "    <LineString>",
            "      <tessellate>1</tessellate>",
            "      <coordinates>" +
              positions.slice(0, lines.length).join(" ") +
              "</coordinates>",
            "    </LineString>",
            "  </Placemark>",
          ]
        : []),
      "</Document>",
      "</kml>",
      "",
    ].join("\n")
  )
}
