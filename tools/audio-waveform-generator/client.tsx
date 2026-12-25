import { useEffect, useRef, useState } from "react"
import { exampleChime } from "@workspace/pcm-audio"
import { decodeShortAudio } from "@workspace/pcm-audio/decode"
import { AudioFilePicker } from "@workspace/ui/components/tool/audio-file-picker"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { envelope } from "./core/wave"
import { Editor } from "./editor"
import type english from "./messages/en.json"

export type Messages = typeof english
type Analysis = ReturnType<typeof envelope>

export default function AudioWaveformGenerator({
  messages: m,
}: {
  messages: Messages
}) {
  const [selection, setSelection] = useState<{
    file: File
    result?: Analysis | "unsupported"
  }>()
  const current = useRef<File | null>(null)
  const { run, cancel } = useWorkerTask<Float32Array[], Analysis>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
  useEffect(
    () => () => {
      current.current = null
    },
    []
  )
  async function open(file: File) {
    cancel()
    current.current = file
    setSelection({ file })
    const audio = await decodeShortAudio(file).catch(() => "error" as const)
    if (current.current !== file) return
    if (typeof audio === "string") {
      setSelection({ file, result: audio })
      return
    }
    const channels = Array.from({ length: audio.numberOfChannels }, (_, i) =>
      audio.getChannelData(i)
    )
    run(
      channels,
      (result) => setSelection({ file, result }),
      () => setSelection({ file, result: "error" }),
      channels.map((c) => c.buffer)
    )
  }
  const result = selection?.result
  return (
    <div
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere] [&_button]:h-auto [&_button]:max-w-full [&_button]:whitespace-normal"
      data-suppress-language-suggestion={selection ? true : undefined}
    >
      <AudioFilePicker
        name={selection?.file.name ?? ""}
        labels={m}
        onFile={open}
        example={{ label: m.example, onClick: () => void open(exampleChime()) }}
      />
      <p className="text-center text-sm text-balance text-muted-foreground">
        {m.limits}
      </p>
      {selection &&
        (!result ? (
          <p role="status" className="text-center text-sm">
            {m.processing}
          </p>
        ) : typeof result === "string" ? (
          <p role="alert" className="text-center text-sm text-destructive">
            {m[result]}
          </p>
        ) : (
          <Editor levels={result} messages={m} file={selection.file} />
        ))}
    </div>
  )
}
