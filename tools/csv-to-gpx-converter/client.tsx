import { CoordinateCsvConverter } from "@workspace/ui/components/tool/coordinate-csv-converter"
import { convert } from "./core/convert"
import type english from "./messages/en.json"
export type Messages = typeof english
const example = `name,lat,lon,ele,time
A,48.8583,2.2945,35,2026-05-01T09:30:00Z
B,48.8601,2.297,34,2026-05-01T09:35:00Z
C,48.8612,2.299,33,2026-05-01T09:39:00Z`

export default function Converter(props: { lang: string; messages: Messages }) {
  return (
    <CoordinateCsvConverter
      {...props}
      example={example}
      format="gpx"
      kinds={["waypoints", "route", "track"]}
      convert={convert}
    />
  )
}
