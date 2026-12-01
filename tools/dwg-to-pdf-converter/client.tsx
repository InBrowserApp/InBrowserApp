import { convertDwg } from "@workspace/dwg-conversion"
import { exampleDwg } from "@workspace/dwg-conversion/example"
import { DrawingPdfConverter } from "@workspace/ui/components/tool/drawing-pdf/converter"
import type English from "./messages/en.json"

export default function DwgToPdf({
  messages,
  lang,
}: {
  messages: typeof English
  lang: string
}) {
  return (
    <DrawingPdfConverter
      format=".dwg"
      example={exampleDwg}
      messages={messages}
      lang={lang}
      prepare={convertDwg}
    />
  )
}
