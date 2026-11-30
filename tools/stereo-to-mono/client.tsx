import { useEffect, useRef, useState } from "react"
import { AudioFilePicker } from "@workspace/ui/components/tool/audio-file-picker"
import { AudioPreviewDownload } from "@workspace/ui/components/tool/audio-preview-download"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { LoaderCircle, TriangleAlert } from "@workspace/ui/icons"

import type { Mode } from "./core/mono"
import type englishMessages from "./messages/en.json"
import type { Request, Response } from "./workers/convert"

type State =
  | { status: "idle" | "reading" }
  | { status: "error"; key: "readError" | "channelError" | "renderError" }
  | { status: "ready"; mode: Mode; wav?: ArrayBuffer | null }

const modes = ["mix", "left", "right"] as const

export default function StereoToMonoConverter({
  messages: m,
}: {
  messages: typeof englishMessages
}) {
  const workerRef = useRef<Worker | null>(null)
  const [name, setName] = useState("")
  const [state, setState] = useState<State>({ status: "idle" })

  useEffect(
    () => () => {
      workerRef.current?.terminate()
      workerRef.current = null
    },
    []
  )

  async function open(file: File) {
    workerRef.current?.terminate()
    workerRef.current = null
    setName(file.name)
    setState({ status: "reading" })
    let worker: Worker | null = null

    function fail(key: "readError" | "channelError" | "renderError") {
      if (workerRef.current !== worker) return
      worker?.terminate()
      workerRef.current = null
      setState({ status: "error", key })
    }

    try {
      worker = new Worker(new URL("./workers/convert.ts", import.meta.url), {
        type: "module",
      })
      workerRef.current = worker
      worker.onerror = () => fail("renderError")
      worker.onmessageerror = () => fail("renderError")
      worker.onmessage = ({ data: { mode, wav } }: MessageEvent<Response>) => {
        if (workerRef.current !== worker) return
        setState((current) =>
          current.status === "ready" && current.mode === mode
            ? { ...current, wav }
            : current
        )
      }

      const { decodeStereoFile } = await import("./decode")
      if (workerRef.current !== worker) return
      const audio = await decodeStereoFile(file)
      if (workerRef.current !== worker) return
      if (audio.numberOfChannels !== 2) {
        fail("channelError")
        return
      }
      const left = audio.getChannelData(0).slice()
      const right = audio.getChannelData(1).slice()
      const request: Request = {
        mode: "mix",
        channels: { left, right, sampleRate: audio.sampleRate },
      }
      setState({ status: "ready", mode: "mix" })
      worker.postMessage(request, [left.buffer, right.buffer])
    } catch {
      fail("readError")
    }
  }

  function changeMode(mode: Mode) {
    setState({ status: "ready", mode })
    const request: Request = { mode }
    workerRef.current?.postMessage(request)
  }

  const wav = state.status === "ready" ? state.wav : undefined
  const progress =
    state.status === "reading"
      ? m.reading
      : state.status === "ready" && wav === undefined
        ? m.rendering
        : null
  const error =
    state.status === "error"
      ? m[state.key]
      : wav === null
        ? m.renderError
        : null

  return (
    <div
      className="grid gap-4"
      data-suppress-language-suggestion={state.status === "ready" || undefined}
    >
      <AudioFilePicker
        name={name}
        labels={m}
        onFile={(file) => void open(file)}
      />
      {state.status === "ready" && (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-3">
            <fieldset className="min-w-0">
              <legend className="mb-2 text-sm font-medium">{m.source}</legend>
              <div className="grid gap-2 sm:grid-cols-3">
                {modes.map((mode) => (
                  <label
                    key={mode}
                    className="flex min-h-11 cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-sm has-checked:border-primary has-checked:bg-primary/5"
                  >
                    <input
                      type="radio"
                      name="mono-source"
                      value={mode}
                      checked={state.mode === mode}
                      onChange={() => changeMode(mode)}
                      className="size-4 shrink-0 accent-primary"
                    />
                    {m[mode]}
                  </label>
                ))}
              </div>
            </fieldset>
            {wav && (
              <AudioPreviewDownload
                wav={wav}
                filename={`${name.replace(/\.[^.]+$/, "")}-mono.wav`}
                previewLabel={m.preview}
                downloadLabel={m.download}
              />
            )}
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
      <div
        role="status"
        className={progress ? "flex items-center gap-2 text-sm" : "sr-only"}
      >
        {progress ? (
          <>
            <LoaderCircle
              className="size-4 shrink-0 motion-safe:animate-spin"
              aria-hidden="true"
            />
            {progress}
          </>
        ) : wav ? (
          m.ready
        ) : null}
      </div>
      {error && (
        <Alert variant="destructive">
          <TriangleAlert aria-hidden="true" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
    </div>
  )
}
