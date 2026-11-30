import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Download,
  FileMusic,
  LoaderCircle,
  TriangleAlert,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import { formats } from "./core/formats"
import type { Format } from "./core/formats"
import type { LosslessAudio } from "./media"
import type englishMessages from "./messages/en.json"

type Ready = {
  status: "ready"
  source: LosslessAudio
  target: Format
  work?: "converting" | "failed"
  output?: Blob
}

type State =
  | { status: "idle" | "reading" }
  | { status: "error"; key: "readError" | "unsupported" }
  | Ready

const formatOrder = ["flac", "wav", "alac"] as const

export default function LosslessAudioConverter({
  messages: m,
  lang,
}: {
  messages: typeof englishMessages
  lang: string
}) {
  const request = useRef<AbortController | null>(null)
  const [name, setName] = useState("")
  const [state, setState] = useState<State>({ status: "idle" })

  useEffect(() => () => request.current?.abort(), [])

  async function open(file: File) {
    request.current?.abort()
    const current = new AbortController()
    request.current = current
    setName(file.name)
    setState({ status: "reading" })
    try {
      const { openLosslessAudio } = await import("./media")
      const source = await openLosslessAudio(file, current.signal)
      if (current.signal.aborted) return
      setState(
        source
          ? {
              status: "ready",
              source,
              target: source.info.format === "wav" ? "flac" : "wav",
            }
          : { status: "error", key: "unsupported" }
      )
    } catch {
      if (!current.signal.aborted)
        setState({ status: "error", key: "readError" })
    }
  }

  async function convert(ready: Ready) {
    const signal = request.current!.signal
    const next = {
      status: "ready",
      source: ready.source,
      target: ready.target,
    } as const
    setState({ ...next, work: "converting" })
    try {
      const output = await ready.source.convert(ready.target)
      if (!signal.aborted) setState({ ...next, output })
    } catch {
      if (!signal.aborted) setState({ ...next, work: "failed" })
    }
  }

  const ready = state.status === "ready" ? state : null
  const converting = ready?.work === "converting"
  const progress =
    state.status === "reading" ? m.reading : converting ? m.converting : null
  const error =
    state.status === "error"
      ? m[state.key]
      : ready?.work === "failed"
        ? m.convertError
        : null
  const number = new Intl.NumberFormat(lang)

  return (
    <div
      className="grid gap-4"
      data-suppress-language-suggestion={Boolean(ready) || undefined}
    >
      <FileDropPicker
        name={name}
        accept=".flac,.wav,.wave,.m4a,.alac,audio/flac,audio/wav,audio/x-wav,audio/mp4"
        formats="FLAC · WAV · ALAC (M4A)"
        labels={m}
        icon={FileMusic}
        onFile={(file) => void open(file)}
      />
      {ready && (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-4">
            <section className="grid gap-2">
              <h2 className="text-sm font-semibold">{m.source}</h2>
              <dl className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {[
                  [m.format, formats[ready.source.info.format].label],
                  [
                    m.sampleRate,
                    number.format(ready.source.info.sampleRate) + " Hz",
                  ],
                  [
                    m.bitDepth,
                    m.depthValue.replace(
                      "{bits}",
                      number.format(ready.source.info.bitDepth)
                    ),
                  ],
                  [m.channels, number.format(ready.source.info.channels)],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="min-w-0 rounded-md bg-muted/60 px-3 py-2"
                  >
                    <dt className="text-xs wrap-anywhere text-muted-foreground">
                      {label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium tabular-nums">
                      <bdi>{value}</bdi>
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
            <fieldset disabled={converting} className="min-w-0">
              <legend className="mb-2 text-sm font-medium">
                {m.outputFormat}
              </legend>
              <div className="grid grid-cols-2 gap-2">
                {formatOrder
                  .filter((format) => format !== ready.source.info.format)
                  .map((format) => (
                    <label
                      key={format}
                      className="flex min-h-11 cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-sm has-checked:border-primary has-checked:bg-primary/5"
                    >
                      <input
                        type="radio"
                        name="lossless-target"
                        checked={ready.target === format}
                        onChange={() =>
                          setState({
                            status: "ready",
                            source: ready.source,
                            target: format,
                          })
                        }
                        className="size-4 shrink-0 accent-primary"
                      />
                      <bdi>{formats[format].label}</bdi>
                    </label>
                  ))}
              </div>
            </fieldset>
            <div className="flex flex-wrap gap-2 border-t pt-4">
              {ready.output ? (
                <Button
                  type="button"
                  className="min-h-11 w-full sm:w-auto"
                  onClick={() => {
                    const { extension } = formats[ready.target]
                    downloadBlob(
                      ready.output!,
                      `${name.replace(/\.[^.]+$/, "")}.${extension}`
                    )
                  }}
                >
                  <Download aria-hidden="true" data-icon="inline-start" />
                  {m.download.replace("{format}", formats[ready.target].label)}
                </Button>
              ) : (
                <Button
                  type="button"
                  className="min-h-11 w-full sm:w-auto"
                  disabled={converting}
                  onClick={() => void convert(ready)}
                >
                  {m.convert}
                </Button>
              )}
            </div>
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
              aria-hidden="true"
              className="size-4 shrink-0 motion-safe:animate-spin"
            />
            {progress}
          </>
        ) : ready?.output ? (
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
