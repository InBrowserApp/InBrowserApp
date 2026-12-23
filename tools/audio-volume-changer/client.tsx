import { useState } from "react"
import { exampleChime } from "@workspace/pcm-audio"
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
import { decodeShortAudio as decode } from "@workspace/pcm-audio/decode"
import type { adjust, VolumeRequest } from "./core/volume"
import type englishMessages from "./messages/en.json"

type Messages = typeof englishMessages
type Result = ReturnType<typeof adjust>

export default function AudioVolumeChanger({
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
        example={{ label: m.example, onClick: () => void open(exampleChime()) }}
      />
      <p className="text-center text-sm text-balance text-muted-foreground">
        {m.limits}
      </p>
      {selection &&
        (!audio ? (
          <p role="status" className="text-center text-sm">
            {m.processing}
          </p>
        ) : typeof audio === "string" ? (
          <Alert variant="destructive">
            <TriangleAlert aria-hidden="true" />
            <AlertDescription>{m[audio]}</AlertDescription>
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
  const [gain, setGain] = useState(6)
  const [result, setResult] = useState<Result | "processing" | "error">()
  const busy = result === "processing"
  const { run } = useWorkerTask<VolumeRequest, Result>(
    () =>
      new Worker(new URL("./workers/encode.ts", import.meta.url), {
        type: "module",
      })
  )
  function change(value: number) {
    if (value === gain) return
    setGain(value)
    setResult(undefined)
  }
  function apply() {
    setResult("processing")
    const channels = Array.from({ length: audio.numberOfChannels }, (_, i) =>
      audio.getChannelData(i)
    )
    run({ channels, gain }, setResult, () => setResult("error"))
  }
  const db = (value: number) =>
    value.toLocaleString(lang, {
      maximumFractionDigits: 2,
      signDisplay: "exceptZero",
    }) + " dB"
  return (
    <>
      <ToolPanelCard>
        <ToolPanelCardContent className="gap-3">
          <label className="grid gap-1 text-sm font-medium">
            <span className="flex flex-wrap justify-between gap-2">
              {m.gain}
              <bdi dir="ltr" className="font-semibold tabular-nums">
                {db(gain)}
              </bdi>
            </span>
            <input
              aria-label={m.gain}
              aria-valuetext={db(gain)}
              className="h-11 w-full min-w-0 cursor-pointer accent-primary"
              type="range"
              dir="ltr"
              min={-24}
              max={24}
              step={0.5}
              value={gain}
              disabled={busy}
              onChange={(e) => change(e.currentTarget.valueAsNumber)}
            />
          </label>
          <div className="flex flex-wrap gap-2" dir="ltr">
            {[-6, 0, 6].map((value) => (
              <Button
                key={value}
                variant="outline"
                className="min-h-11 flex-1 px-2 aria-pressed:border-primary aria-pressed:bg-muted sm:flex-none sm:px-4"
                aria-pressed={gain === value}
                disabled={busy}
                onClick={() => change(value)}
              >
                {db(value)}
              </Button>
            ))}
          </div>
          <p className="text-sm text-muted-foreground">{m.hint}</p>
          <Button
            className="h-auto min-h-11 whitespace-normal sm:w-fit"
            disabled={busy || typeof result === "object"}
            onClick={apply}
          >
            {busy ? m.processing : m.apply}
          </Button>
        </ToolPanelCardContent>
      </ToolPanelCard>
      <div role="status">
        {busy && <span className="sr-only">{m.processing}</span>}
        {result === "silent" && <p className="text-sm">{m.silent}</p>}
        {typeof result === "object" && (
          <p className="text-sm">
            <span className="sr-only">{m.ready}</span>
            {m.actual}{" "}
            <bdi dir="ltr" className="font-semibold tabular-nums">
              {db(result.applied)}
            </bdi>{" "}
            {result.applied < gain && m.limited}
          </p>
        )}
      </div>
      {result === "error" && (
        <Alert variant="destructive">
          <TriangleAlert aria-hidden="true" />
          <AlertDescription>{m.error}</AlertDescription>
        </Alert>
      )}
      {typeof result === "object" && (
        <AudioComparison
          file={file}
          output={result.output}
          suffix="volume"
          messages={m}
        />
      )}
    </>
  )
}
