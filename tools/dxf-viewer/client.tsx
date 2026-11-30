import DrawingViewer from "@workspace/ui/components/tool/drawing-viewer/viewer"
import type { DrawingViewerMessages } from "@workspace/ui/drawing-viewer-messages"
import { exampleDrawing } from "@workspace/dxf-drawing/example"

export default function DxfClient({
  lang,
  messages,
}: {
  lang: string
  messages: DrawingViewerMessages
}) {
  return (
    <DrawingViewer
      accept=".dxf"
      example={exampleDrawing}
      lang={lang}
      messages={messages}
    />
  )
}
