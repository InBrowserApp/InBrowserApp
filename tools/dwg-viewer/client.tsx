import { convertDwg } from "@workspace/dwg-conversion"
import { exampleDwg } from "@workspace/dwg-conversion/example"
import DrawingViewer from "@workspace/ui/components/tool/drawing-viewer/viewer"
import type { DrawingViewerMessages } from "@workspace/ui/drawing-viewer-messages"

export default function DwgClient({
  lang,
  messages,
}: {
  lang: string
  messages: DrawingViewerMessages
}) {
  return (
    <DrawingViewer
      accept=".dwg"
      example={exampleDwg}
      lang={lang}
      messages={messages}
      prepare={convertDwg}
    />
  )
}
