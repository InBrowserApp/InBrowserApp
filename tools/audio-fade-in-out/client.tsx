import { useState, useId } from "react"
import { Input } from "@workspace/ui/components/ui/input"
import { AudioFilePicker } from "@workspace/ui/components/tool/audio-file-picker"
import { AudioComparison } from "@workspace/ui/components/tool/audio-comparison"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { TriangleAlert } from "@workspace/ui/icons"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import {
  decodeShortAudio as decode,
  shortAudioRate,
} from "@workspace/pcm-audio/decode"
import { frames, validate, type Request } from "./core/fade"
import type englishMessages from "./messages/en.json"

const framesPerMs = shortAudioRate / 1000
type Messages = typeof englishMessages

export default function AudioFade({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [selection, setSelection] = useState<{
    file: File
    audio?: AudioBuffer | "unsupported" | "error"
  }>()
  async function open(file: File) {
    const current = { file }
    setSelection(current)
    const audio = await decode(file).catch(() => "error" as const)
    setSelection((prev) => (prev === current ? { file, audio } : prev))
  }
  const audio = selection?.audio
  return (
    <div
      className="grid gap-4"
      data-suppress-language-suggestion={Boolean(selection) || undefined}
    >
      <AudioFilePicker
        name={selection?.file.name ?? ""}
        labels={m}
        onFile={open}
      />
      <p className="text-center text-sm text-balance text-muted-foreground">
        {m.limits}
      </p>
      {selection &&
        (!audio ? (
          <p role="status" className="text-center text-sm">
            {m.processing}
          </p>
        ) : typeof audio === "string" || audio.length < framesPerMs ? (
          <Alert variant="destructive">
            <TriangleAlert aria-hidden="true" />
            <AlertDescription>
              {typeof audio === "string" ? m[audio] : m.error}
            </AlertDescription>
          </Alert>
        ) : (
          <Editor audio={audio} file={selection.file} m={m} lang={lang} />
        ))}
    </div>
  )
}

function Editor({
  audio,
  file,
  m,
  lang,
}: {
  audio: AudioBuffer
  file: File
  m: Messages
  lang: string
}) {
  const id = useId()
  const seconds = (v: number) =>
    v.toLocaleString(lang, { maximumFractionDigits: 3 })
  const ms = Math.floor(audio.length / framesPerMs)
  const initial = seconds(
    Math.min(1000, Math.max(1, Math.floor(ms / 4))) / 1000
  )
  const [times, setTimes] = useState({
    fadeIn: initial,
    fadeOut: ms === 1 ? "0" : initial,
  })
  const [result, setResult] = useState<Blob | "processing" | "error">()
  const busy = result === "processing"
  const { run } = useWorkerTask<Request, Blob>(
    () =>
      new Worker(new URL("./workers/encode.ts", import.meta.url), {
        type: "module",
      })
  )
  const start = frames(times.fadeIn, lang),
    end = frames(times.fadeOut, lang)
  const fades = validate(start, end, audio.length)
  const locked = busy || typeof result === "object"
  function apply() {
    if (typeof fades === "string" || locked) return
    setResult("processing")
    const channels = Array.from({ length: audio.numberOfChannels }, (_, i) =>
      audio.getChannelData(i)
    )
    run({ ...fades, channels }, setResult, () => setResult("error"))
  }
  const width = 400
  const path =
    typeof fades === "string"
      ? undefined
      : `M0 ${start ? 90 : 10} L${(width * fades.fadeIn) / audio.length} 10 H${width * (1 - fades.fadeOut / audio.length)} L400 ${end ? 90 : 10}`
  return (
    <>
      <ToolPanelCard>
        <ToolPanelCardContent className="gap-3">
          <div className="flex flex-wrap justify-between gap-2 text-sm font-medium">
            <span>{m.duration}</span>
            <bdi dir="ltr">{seconds(ms / 1000)} s</bdi>
          </div>
          {typeof fades === "string" ? (
            <p
              id={id + "-error"}
              role="alert"
              className="grid min-h-24 place-items-center rounded-lg bg-muted/50 px-3 text-center text-sm text-destructive"
            >
              {m[fades]}
            </p>
          ) : (
            <svg
              viewBox="0 0 400 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="h-24 w-full rounded-lg bg-muted/50"
            >
              <path
                d="M0 90H400 M0 10H400"
                strokeDasharray="4 4"
                className="stroke-muted-foreground/40"
              />

              <path d={path + " V90 H0 Z"} className="fill-sky-500/15" />
              <path
                d={path}
                fill="none"
                strokeWidth="3"
                vectorEffect="non-scaling-stroke"
                className="stroke-sky-700 dark:stroke-sky-400"
              />
            </svg>
          )}
          <div dir="ltr" className="grid grid-cols-2 gap-3">
            {(["fadeIn", "fadeOut"] as const).map((k) => (
              <label
                key={k}
                dir="auto"
                className="grid min-w-0 grid-rows-[1fr_auto] gap-2 text-sm font-medium [overflow-wrap:anywhere]"
              >
                {m[k]}
                <Input
                  dir="ltr"
                  className="h-11"
                  inputMode="decimal"
                  autoComplete="off"
                  value={times[k]}
                  disabled={busy}
                  aria-invalid={
                    fades === "invalid"
                      ? (k === "fadeIn" ? start : end) === null
                      : typeof fades === "string"
                  }
                  aria-describedby={
                    typeof fades === "string" ? id + " " + id + "-error" : id
                  }
                  onChange={(e) => {
                    setTimes({ ...times, [k]: e.currentTarget.value })
                    setResult(undefined)
                  }}
                />
              </label>
            ))}
          </div>
          <p id={id} className="text-sm text-muted-foreground">
            {m.hint}
          </p>
          <Button
            className="h-auto min-h-11 whitespace-normal aria-disabled:opacity-50 sm:w-fit"
            onClick={apply}
            disabled={typeof fades === "string"}
            aria-disabled={locked || undefined}
          >
            {busy ? m.processing : m.apply}
          </Button>
        </ToolPanelCardContent>
      </ToolPanelCard>
      <span role="status" className="sr-only">
        {busy ? m.processing : typeof result === "object" ? m.ready : ""}
      </span>
      {result === "error" && (
        <Alert variant="destructive">
          <TriangleAlert aria-hidden="true" />
          <AlertDescription>{m.error}</AlertDescription>
        </Alert>
      )}
      {typeof result === "object" && (
        <AudioComparison
          file={file}
          output={result}
          suffix="faded"
          messages={m}
        />
      )}
    </>
  )
}
