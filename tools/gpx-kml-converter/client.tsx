import { TextFormatConverter } from "@workspace/ui/components/tool/text-format-converter"
import { convert } from "./core/convert"
import type english from "./messages/en.json"

export type Messages = { readonly [Key in keyof typeof english]: string }

const formats = [
  {
    name: "GPX",
    extension: "gpx",
    accept: ".gpx",
    example: `<gpx xmlns="http://www.topografix.com/GPX/1/1" version="1.1" creator="InBrowser.App">
  <wpt lat="35.681" lon="139.767"><name>Tokyo Station</name></wpt>
  <trk>
    <name>Morning walk</name>
    <trkseg>
      <trkpt lat="35.681" lon="139.767"><ele>5</ele><time>2026-01-01T10:00:00Z</time></trkpt>
      <trkpt lat="35.682" lon="139.765"><ele>6</ele><time>2026-01-01T10:02:00Z</time></trkpt>
    </trkseg>
  </trk>
</gpx>`,
  },
  {
    name: "KML",
    extension: "kml",
    accept: ".kml",
    example: `<kml xmlns="http://www.opengis.net/kml/2.2">
  <Document>
    <Placemark>
      <name>Lisbon overlook</name>
      <Point><coordinates>-9.1393,38.7223</coordinates></Point>
    </Placemark>
    <Placemark>
      <name>City walk</name>
      <LineString><coordinates>-9.1393,38.7223 -9.144,38.725</coordinates></LineString>
    </Placemark>
  </Document>
</kml>`,
  },
] as const

export default function Client({ messages }: Readonly<{ messages: Messages }>) {
  return (
    <TextFormatConverter
      formats={formats}
      convert={convert}
      messages={messages}
    />
  )
}
