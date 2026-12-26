import {
  readPoints,
  xmlPreview,
  type Table,
  type Mapping,
  type Conversion,
} from "@workspace/record-csv/coordinates"
import { escapeXml } from "@workspace/geospatial/xml"
import { gpxTimestamp } from "@workspace/geospatial/gpx"
const tags = { waypoints: "wpt", route: "rtept", track: "trkpt" }
export type Kind = keyof typeof tags

export function convert(
  table: Table,
  mapping: Mapping,
  kind: Kind
): Conversion<"badTime"> {
  const data = readPoints(table, mapping)
  if (!data.points) return data
  const tag = tags[kind]
  const points: string[] = []
  for (const { lat, lon, name, ele, time, row } of data.points) {
    if (time && !gpxTimestamp(time)) return { error: "badTime", row } as const
    // GPX 1.1 uses the half-open longitude interval [-180, 180).
    const longitude = /^0*180(?:\.0+)?$/.test(lon) ? "-180" : lon
    const body = [
      ele && `<ele>${ele}</ele>`,
      time && `<time>${time}</time>`,
      name && `<name>${escapeXml(name)}</name>`,
    ].join("")
    points.push(`  <${tag} lat="${lat}" lon="${longitude}">${body}</${tag}>`)
  }
  const [start, end] =
    kind === "track"
      ? ["<trk><trkseg>", "</trkseg></trk>"]
      : kind === "route"
        ? ["<rte>", "</rte>"]
        : ["", ""]
  function document(lines: string[]) {
    return (
      [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<gpx version="1.1" creator="InBrowser.App" xmlns="http://www.topografix.com/GPX/1/1">',
        start,
        ...lines,
        end,
        "</gpx>",
      ]
        .filter(Boolean)
        .join("\n") + "\n"
    )
  }
  return xmlPreview(points, document)
}
