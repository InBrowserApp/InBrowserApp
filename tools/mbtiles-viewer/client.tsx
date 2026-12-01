import { TileArchiveViewer } from "@workspace/ui/components/tool/tile-archive-viewer"
import type { TileArchiveMessages } from "@workspace/ui/components/tool/tile-archive-viewer"
import { openMBTiles } from "./open"

export type Messages = TileArchiveMessages

export default function Client({
  messages,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  return (
    <TileArchiveViewer
      slug="mbtiles-viewer"
      extension=".mbtiles"
      example="harbor-example.mbtiles"
      open={openMBTiles}
      messages={messages}
      lang={lang}
    />
  )
}
