import { exampleDrawing } from "@workspace/dxf-drawing/example"
import { DrawingSvgConverter } from "@workspace/ui/components/tool/drawing-svg/converter"
import type English from "./messages/en.json"

export default function DxfToSvg({
  messages,
  lang,
}: {
  messages: typeof English
  lang: string
}) {
  return (
    <DrawingSvgConverter
      format=".dxf"
      example={exampleDrawing}
      messages={messages}
      lang={lang}
    />
  )
}
