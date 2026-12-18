import { useEffect, useId, useRef, useState } from "react"
import { exampleChime } from "@workspace/pcm-audio"
import { AudioComparison } from "@workspace/ui/components/tool/audio-comparison"
import { AudioFilePicker } from "@workspace/ui/components/tool/audio-file-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { LoaderCircle, Minus, Plus } from "@workspace/ui/icons"
import type english from "./messages/en.json"
import { changePitch, pitchRatio } from "./core/pitch"

type Result = Awaited<ReturnType<typeof changePitch>> | "processing"

export default function AudioPitchChanger({
  messages: m,
  lang,
}: {
  messages: typeof english
  lang: string
}) {
  const id = useId()
  const active = useRef<AbortController>(null)
  const [file, setFile] = useState<File>()
  const [shift, setShift] = useState(-2)
  const [result, setResult] = useState<Result>()
  const output = typeof result === "object" ? result : null
  const busy = result === "processing"
  const label = shift > 0 ? "+" + shift : String(shift)
  const tone = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 }).format(
    440 * pitchRatio(shift)
  )
  useEffect(() => () => active.current?.abort(), [])
  function cancel() {
    active.current?.abort()
    setResult(undefined)
  }
  function open(source: File) {
    cancel()
    setFile(source)
  }
  function adjust(value: number) {
    setShift(value)
    setResult(undefined)
  }
  async function process(source: File) {
    const controller = new AbortController()
    active.current = controller
    setResult("processing")
    const output = await changePitch(source, shift, controller.signal).catch(
      () => "error" as const
    )
    if (!controller.signal.aborted) setResult(output)
  }
  return (
    <div
      className="grid gap-4"
      data-suppress-language-suggestion={Boolean(file) || undefined}
    >
      <AudioFilePicker
        labels={m}
        name={file?.name ?? ""}
        onFile={open}
        example={{ label: m.example, onClick: () => open(exampleChime()) }}
      />
      {file && (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-sm font-medium" htmlFor={id}>
                {m.shift}
              </label>
              <output htmlFor={id} className="font-semibold tabular-nums">
                <span className="sr-only">{m.shift} </span>
                <bdi dir="ltr">{label}</bdi>
              </output>
            </div>
            <div className="flex items-center gap-3" dir="ltr">
              <Button
                size="icon"
                className="size-11 shrink-0"
                variant="outline"
                aria-label={m.lower}
                disabled={busy || shift === -12}
                onClick={() => adjust(shift - 1)}
              >
                <Minus />
              </Button>
              <input
                type="range"
                min="-12"
                max="12"
                step="1"
                value={shift}
                disabled={busy}
                id={id}
                className="h-11 w-full min-w-0 accent-primary"
                onChange={(e) => adjust(e.currentTarget.valueAsNumber)}
              />
              <Button
                size="icon"
                className="size-11 shrink-0"
                variant="outline"
                aria-label={m.higher}
                disabled={busy || shift === 12}
                onClick={() => adjust(shift + 1)}
              >
                <Plus />
              </Button>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted-foreground">
                {m.reference}{" "}
                <bdi dir="ltr" className="inline-block tabular-nums">
                  440 Hz → {tone} Hz
                </bdi>
              </p>
              {!output && (
                <Button
                  variant={busy ? "outline" : "default"}
                  className="h-auto min-h-11 whitespace-normal max-sm:w-full"
                  disabled={!shift}
                  onClick={busy ? cancel : () => void process(file)}
                >
                  {busy && (
                    <LoaderCircle
                      aria-hidden="true"
                      className="motion-safe:animate-spin"
                    />
                  )}
                  {busy ? m.cancel : m.apply}
                </Button>
              )}
            </div>
            <p
              className={
                busy || !shift || output?.short
                  ? "text-sm text-muted-foreground"
                  : "sr-only"
              }
              role="status"
            >
              {busy
                ? m.processing
                : !shift
                  ? m.unchanged
                  : output
                    ? output.short
                      ? m.short
                      : m.ready
                    : null}
            </p>
            {(result === "error" || result === "tooLong") && (
              <p role="alert" className="text-sm text-destructive">
                {m[result]}
              </p>
            )}
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
      {file && output && (
        <AudioComparison
          file={file}
          output={output.audio}
          suffix={"pitch" + label}
          messages={m}
        />
      )}
    </div>
  )
}
