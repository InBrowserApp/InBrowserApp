import {
  TrackFileViewer,
  type TrackFileViewerMessages,
} from "@workspace/ui/components/tool/track-file-viewer"
import { Route } from "@workspace/ui/icons"
import { example } from "./example"

export type Messages = TrackFileViewerMessages

async function readFile(file: File) {
  const bytes = new Uint8Array(await file.arrayBuffer())
  const first = bytes[0]
  const second = bytes[1]
  const encoding =
    first === 0xff && second === 0xfe
      ? "utf-16le"
      : first === 0xfe && second === 0xff
        ? "utf-16be"
        : "utf-8"
  return new TextDecoder(encoding).decode(bytes)
}

async function load(file?: File) {
  const [xml, { readTcx, mapFeatures, exportGpx }] = await Promise.all([
    file ? readFile(file) : example,
    import("./tcx"),
  ])
  const data = readTcx(xml)
  return {
    ...data,
    features: mapFeatures(data.segments),
    exportGpx: (name: string) => exportGpx(data.tracks, name),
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
      extension=".tcx"
      icon={Route}
      exampleName="harbor-ride.tcx"
      load={load}
    />
  )
}
