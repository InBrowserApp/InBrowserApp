import { TileArchiveViewer } from "@workspace/ui/components/tool/tile-archive-viewer"
import type { TileArchiveMessages } from "@workspace/ui/components/tool/tile-archive-viewer"

export type Messages = TileArchiveMessages

const exampleName = "hill-park.pmtiles"

async function open(input: File | "example", signal: AbortSignal) {
  const { openPMTiles } = await import("./read")
  if (input !== "example") return openPMTiles(input, signal)
  const response = await fetch(
    new URL("./hill-park.pmtiles", import.meta.url),
    { signal }
  )
  if (!response.ok) return "invalid" as const
  return openPMTiles(new File([await response.blob()], exampleName), signal)
}

export default function Client({
  messages,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  return (
    <TileArchiveViewer
      slug="pmtiles-viewer"
      extension=".pmtiles"
      example={exampleName}
      open={open}
      messages={messages}
      lang={lang}
    />
  )
}
