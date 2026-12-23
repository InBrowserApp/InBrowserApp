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
import { bands, presets, decode, equalize } from "./core/eq"
import type englishMessages from "./messages/en.json"

type Messages = typeof englishMessages
type Result = Awaited<ReturnType<typeof equalize>>

export default function AudioEqualizer({
  messages: m,
}: {
  messages: Messages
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
          <Editor audio={audio} file={selection.file} m={m} />
        ))}
    </div>
  )
}

function Editor({
  audio,
  file,
  m,
}: {
  audio: AudioBuffer
  file: File
  m: Messages
}) {
  const [gains, setGains] = useState(presets.flat)
  const [result, setResult] = useState<Result | "processing" | "error">()
  const busy = result === "processing"
  function change(values: number[]) {
    setGains(values)
    setResult(undefined)
  }
  async function apply() {
    setResult("processing")
    setResult(await equalize(audio, gains).catch(() => "error" as const))
  }
  return (
    <>
      <ToolPanelCard>
        <ToolPanelCardContent className="gap-3">
          <div className="flex flex-wrap gap-2">
            {(Object.keys(presets) as (keyof typeof presets)[]).map((key) => (
              <Button
                key={key}
                variant="outline"
                className="h-auto min-h-11 whitespace-normal aria-pressed:border-primary aria-pressed:bg-muted"
                disabled={busy}
                aria-pressed={gains.every((v, i) => v === presets[key][i])}
                onClick={() => change(presets[key])}
              >
                {m[key]}
              </Button>
            ))}
          </div>
          <div dir="ltr">
            {bands.map((hz, i) => {
              const label = hz >= 1000 ? hz / 1000 + " kHz" : hz + " Hz"
              const value = (gains[i]! > 0 ? "+" : "") + gains[i] + " dB"
              return (
                <label
                  key={hz}
                  className="grid min-h-11 grid-cols-[4rem_1fr_4rem] items-center gap-2 text-sm tabular-nums"
                >
                  {label}
                  <input
                    aria-label={label}
                    aria-valuetext={value}
                    type="range"
                    className="h-10 w-full min-w-0 cursor-pointer accent-primary"
                    disabled={busy}
                    min={-12}
                    max={12}
                    value={gains[i]}
                    onChange={(event) =>
                      change(
                        gains.map((gain, index) =>
                          index === i ? event.currentTarget.valueAsNumber : gain
                        )
                      )
                    }
                  />
                  <span className="text-end">{value}</span>
                </label>
              )
            })}
          </div>
          <Button
            className="h-auto min-h-11 whitespace-normal sm:w-fit"
            disabled={busy}
            onClick={apply}
          >
            {busy ? m.processing : m.apply}
          </Button>
        </ToolPanelCardContent>
      </ToolPanelCard>
      <span className="sr-only" role="status">
        {busy ? m.processing : typeof result === "object" ? m.ready : null}
      </span>
      {result === "error" && (
        <Alert variant="destructive">
          <TriangleAlert aria-hidden="true" />
          <AlertDescription>{m.error}</AlertDescription>
        </Alert>
      )}
      {typeof result === "object" && (
        <>
          {result.reduction > 0 && (
            <p className="text-sm text-muted-foreground">
              {m.reduction.replace("{db}", result.reduction.toFixed(1))}
            </p>
          )}
          <AudioComparison
            file={file}
            output={result.output}
            suffix="equalized"
            messages={m}
          />
        </>
      )}
    </>
  )
}
