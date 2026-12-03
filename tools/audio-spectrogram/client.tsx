import { useEffect, useRef, useState } from "react"
import { AudioFilePicker } from "@workspace/ui/components/tool/audio-file-picker"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { LoaderCircle, TriangleAlert } from "@workspace/ui/icons"

import { createExample } from "./core/example"
import { SAMPLE_RATE, type Spectrogram } from "./core/spectrogram"
import { SpectrogramPanel } from "./spectrogram-panel"
import type englishMessages from "./messages/en.json"

type Messages = typeof englishMessages
type State =
  | { status: "idle" }
  | { status: "reading" | "error"; file: File }
  | { status: "ready"; file: File; spectrogram: Spectrogram }

export default function AudioSpectrogram({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const active = useRef<Worker>(null)
  const [state, setState] = useState<State>({ status: "idle" })

  useEffect(
    () => () => {
      active.current?.terminate()
      active.current = null
    },
    []
  )

  async function open(file: File) {
    active.current?.terminate()
    active.current = null
    setState({ status: "reading", file })

    let worker: Worker | null = null
    function finish(next: State) {
      if (active.current !== worker) return
      worker?.terminate()
      active.current = null
      setState(next)
    }

    try {
      worker = new Worker(new URL("./workers/analyze.ts", import.meta.url), {
        type: "module",
      })
      active.current = worker
      worker.onerror = () => finish({ status: "error", file })
      worker.onmessage = ({ data }: MessageEvent<Spectrogram>) =>
        finish({ status: "ready", file, spectrogram: data })

      const bytes = await file.arrayBuffer()
      if (active.current !== worker) return
      const decoder = new OfflineAudioContext(1, 1, SAMPLE_RATE)
      const audio = await decoder.decodeAudioData(bytes)
      if (active.current !== worker) return
      const channels = Array.from({ length: audio.numberOfChannels }, (_, i) =>
        audio.getChannelData(i)
      )
      worker.postMessage(
        channels,
        channels.map((channel) => channel.buffer)
      )
    } catch {
      finish({ status: "error", file })
    }
  }

  return (
    <div className="grid gap-4">
      <AudioFilePicker
        name={state.status === "idle" ? "" : state.file.name}
        labels={m}
        example={{
          label: m.example,
          onClick: () => void open(createExample(m.exampleFile)),
        }}
        onFile={(file) => void open(file)}
      />
      <div
        role="status"
        className={
          state.status === "reading"
            ? "flex items-center gap-2 text-sm"
            : "sr-only"
        }
      >
        {state.status === "reading" ? (
          <>
            <LoaderCircle
              className="size-4 shrink-0 motion-safe:animate-spin"
              aria-hidden="true"
            />
            {m.analyzing}
          </>
        ) : state.status === "ready" ? (
          m.ready
        ) : null}
      </div>
      {state.status === "error" && (
        <Alert variant="destructive">
          <TriangleAlert aria-hidden="true" />
          <AlertDescription>{m.readError}</AlertDescription>
        </Alert>
      )}
      {state.status === "ready" && (
        <SpectrogramPanel
          file={state.file}
          spectrogram={state.spectrogram}
          lang={lang}
          messages={m}
        />
      )}
    </div>
  )
}
