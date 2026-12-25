import { useEffect, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Film } from "@workspace/ui/icons"
import { Workspace } from "./workspace"
import type { ConverterProps } from "./types"
export type { ClipProps } from "./types"

export function VideoClip(props: ConverterProps) {
  const { messages: m } = props
  const [source, setSource] = useState<{ file: File; url: string }>()
  useEffect(
    () => (source ? () => URL.revokeObjectURL(source.url) : undefined),
    [source]
  )

  function open(file: File) {
    setSource({ file, url: URL.createObjectURL(file) })
  }

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <FileDropPicker
        name={source?.file.name ?? ""}
        compactName
        accept="video/*,.mp4,.m4v,.webm,.mov,.ogv,.mkv"
        formats={m.formats}
        icon={Film}
        labels={{
          chooseFile: m.chooseVideo,
          changeFile: m.changeVideo,
          dropHint: m.dropVideo,
          privacy: source ? undefined : m.privacy,
        }}
        onFile={open}
      />
      {source && <Workspace key={source.url} source={source} {...props} />}
    </div>
  )
}
