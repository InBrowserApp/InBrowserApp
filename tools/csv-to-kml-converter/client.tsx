import { CoordinateCsvConverter } from "@workspace/ui/components/tool/coordinate-csv-converter"
import { convert } from "./core/convert"
import type english from "./messages/en.json"
export type Messages = typeof english
const example = `name,latitude,longitude,description
Eiffel Tower,48.8583,2.2945,Meeting point
Pont d’Iéna,48.8593,2.2924,Bridge
Trocadéro,48.8629,2.2872,Viewpoint`

export default function Converter(props: { lang: string; messages: Messages }) {
  return (
    <CoordinateCsvConverter
      {...props}
      example={example}
      format="kml"
      kinds={["placemarks", "path"]}
      convert={convert}
    />
  )
}
