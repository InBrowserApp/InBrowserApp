import { exampleDrawing } from "@workspace/dxf-drawing/example"
import { DrawingPdfConverter } from "@workspace/ui/components/tool/drawing-pdf/converter"
import type English from "./messages/en.json"

export default function DxfToPdf({
  messages,
  lang,
}: {
  messages: typeof English
  lang: string
}) {
  return (
    <DrawingPdfConverter
      format=".dxf"
      example={exampleDrawing}
      messages={messages}
      lang={lang}
    />
  )
}
