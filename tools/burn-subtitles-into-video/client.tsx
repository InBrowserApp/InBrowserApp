import { useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Captions, Film } from "@workspace/ui/icons"
import { Workspace } from "./workspace"
import type { Messages } from "./types"

type Selection = { video?: File; subtitles?: File; revision: number }
export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [selection, setSelection] = useState<Selection>({ revision: 0 })
  const { video, subtitles, revision } = selection
  function select(key: "video" | "subtitles", file: File) {
    setSelection((previous) => ({
      ...previous,
      [key]: file,
      revision: previous.revision + 1,
    }))
  }
  return (
    <div className="grid min-w-0 gap-4">
      <div className="grid gap-4 md:grid-cols-2">
        <FileDropPicker
          name={video?.name ?? ""}
          icon={Film}
          formats="MP4 · WebM"
          accept=".webm,.mp4,video/mp4,video/webm"
          labels={{
            chooseFile: m.chooseVideo,
            changeFile: m.changeVideo,
            dropHint: m.dropVideo,
          }}
          onFile={(file) => select("video", file)}
        />
        <FileDropPicker
          name={subtitles?.name ?? ""}
          icon={Captions}
          formats="SRT · VTT"
          accept=".srt,.vtt,text/vtt,application/x-subrip"
          labels={{
            chooseFile: m.chooseSubs,
            changeFile: m.changeSubs,
            dropHint: m.dropSubs,
          }}
          onFile={(file) => select("subtitles", file)}
        />
      </div>
      {(video || subtitles) && (
        <Workspace
          key={revision}
          video={video}
          subtitles={subtitles}
          messages={m}
          lang={lang}
        />
      )}
      <p className="text-sm text-muted-foreground">{m.privacy}</p>
    </div>
  )
}
