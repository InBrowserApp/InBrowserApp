import { convertDwg } from "@workspace/dwg-conversion"
import { exampleDwg } from "@workspace/dwg-conversion/example"
import { DrawingSvgConverter } from "@workspace/ui/components/tool/drawing-svg/converter"
import type English from "./messages/en.json"

export default function DwgToSvg({
  messages,
  lang,
}: {
  messages: typeof English
  lang: string
}) {
  return (
    <DrawingSvgConverter
      format=".dwg"
      example={exampleDwg}
      prepare={convertDwg}
      messages={messages}
      lang={lang}
    />
  )
}
