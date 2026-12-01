import {
  TrackFileViewer,
  type TrackFileViewerMessages,
} from "@workspace/ui/components/tool/track-file-viewer"
import { Activity } from "@workspace/ui/icons"
import { example } from "./example"

export type Messages = TrackFileViewerMessages

async function load(file?: File) {
  const [buffer, { readFit, mapFeatures, exportGpx }] = await Promise.all([
    file
      ? file.arrayBuffer()
      : Uint8Array.from(atob(example), (byte) => byte.charCodeAt(0)).buffer,
    import("./fit"),
  ])
  const data = await readFit(buffer)
  return {
    ...data,
    features: mapFeatures(data.segments),
    exportGpx: (name: string) => exportGpx(data.segments, data.name ?? name),
  }
}

export default function Client({
  messages,
  lang,
}: Readonly<{ messages: Messages; lang: string }>) {
  return (
    <TrackFileViewer
      messages={messages}
      lang={lang}
      extension=".fit"
      icon={Activity}
      exampleName="harbor-loop.fit"
      load={load}
    />
  )
}
