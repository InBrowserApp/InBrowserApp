import { useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { ChevronDown } from "@workspace/ui/icons"

import {
  DEFAULT_RATE,
  FRAME_RATES,
  frameCountPerDay,
  framesToTimecode,
  parseFrameCount,
  timecodeToFrames,
} from "@workspace/timecode"

type Messages = typeof import("./messages/en.json")
type Direction = "frames" | "timecode"

const EXAMPLE_FRAMES = 1800

// Keep timecodes and other technical fields together inside RTL help text.
function isolate(value: string) {
  return `\u2066${value}\u2069`
}

function TimecodeCalculator({
  language,
  messages: m,
}: {
  language: string
  messages: Messages
}) {
  const id = useId()
  const [rate, setRate] = useState(DEFAULT_RATE)
  const [direction, setDirection] = useState<Direction>("frames")
  const [drafts, setDrafts] = useState({
    frames: String(EXAMPLE_FRAMES),
    timecode: framesToTimecode(EXAMPLE_FRAMES, DEFAULT_RATE),
  })
  const [showFormatError, setShowFormatError] = useState(false)

  const fromFrames = direction === "frames"
  const input = drafts[direction]
  const format = rate.drop > 0 ? "HH:MM:SS;FF" : "HH:MM:SS:FF"
  const countingMode = rate.mode === "DF" ? m.dropFrame : m.nonDropFrame

  let result = ""
  let error = ""
  if (input.trim()) {
    if (fromFrames) {
      const frames = parseFrameCount(input, rate)
      if (frames !== null) result = framesToTimecode(frames, rate)
      else if (showFormatError) {
        error = m.invalidFrames.replace(
          "{max}",
          isolate(String(frameCountPerDay(rate) - 1))
        )
      }
    } else {
      const parsed = timecodeToFrames(input, rate)
      if ("frames" in parsed) result = String(parsed.frames)
      else if (parsed.error === "skippedTimecode") {
        error = m.skippedTimecode.replace("{next}", isolate(parsed.next))
      } else if (parsed.error === "wrongSeparator") {
        error = m.wrongSeparator.replace("{format}", isolate(format))
      } else if (showFormatError) {
        error = m.invalidTimecode
          .replace("{format}", isolate(format))
          .replace("{max}", isolate(String(rate.nominal - 1)))
      }
    }
  }

  const displayResult =
    !fromFrames && result
      ? Number(result).toLocaleString(language)
      : result || "—"

  function changeDirection(next: Direction) {
    if (next === direction) return
    if (result) setDrafts({ ...drafts, [next]: result })
    setDirection(next)
    setShowFormatError(false)
  }

  const example = fromFrames
    ? String(EXAMPLE_FRAMES)
    : framesToTimecode(EXAMPLE_FRAMES, rate)

  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-5">
        <div className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1 sm:w-fit">
          <Button
            type="button"
            variant={fromFrames ? "outline" : "ghost"}
            aria-pressed={fromFrames}
            className="h-auto min-h-9 px-3 text-center whitespace-normal"
            onClick={() => changeDirection("frames")}
          >
            {m.framesToTimecode}
          </Button>
          <Button
            type="button"
            variant={fromFrames ? "ghost" : "outline"}
            aria-pressed={!fromFrames}
            className="h-auto min-h-9 px-3 text-center whitespace-normal"
            onClick={() => changeDirection("timecode")}
          >
            {m.timecodeToFrames}
          </Button>
        </div>

        <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <Label htmlFor={`${id}-rate`}>{m.frameRate}</Label>
              {rate.mode && (
                <span
                  id={`${id}-mode`}
                  className="text-xs text-muted-foreground"
                >
                  {countingMode}
                </span>
              )}
            </div>
            <div className="relative">
              <select
                id={`${id}-rate`}
                aria-describedby={rate.mode ? `${id}-mode` : undefined}
                value={rate.id}
                onChange={(event) =>
                  setRate(FRAME_RATES[event.currentTarget.selectedIndex]!)
                }
                className="h-10 w-full appearance-none rounded-lg border border-input bg-transparent ps-3 pe-9 text-sm text-foreground outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30 dark:[color-scheme:dark]"
              >
                {FRAME_RATES.map(({ id: value, fps, mode }) => (
                  <option key={value} value={value}>
                    {isolate(mode ? `${fps} fps · ${mode}` : `${fps} fps`)}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute inset-e-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              />
            </div>
          </div>

          <div className="min-w-0 space-y-2">
            <Label htmlFor={`${id}-input`}>
              {fromFrames ? m.frameCount : m.timecode}
            </Label>
            <Input
              id={`${id}-input`}
              className="h-10 font-mono text-base tabular-nums"
              dir="ltr"
              inputMode="numeric"
              autoComplete="off"
              spellCheck={false}
              value={input}
              placeholder={fromFrames ? String(EXAMPLE_FRAMES) : format}
              aria-describedby={`${id}-help`}
              aria-invalid={Boolean(error)}
              onChange={(event) => {
                setDrafts({ ...drafts, [direction]: event.currentTarget.value })
                setShowFormatError(false)
              }}
              onBlur={() => setShowFormatError(true)}
            />
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <p
                id={`${id}-help`}
                aria-live="polite"
                className={`flex-1 basis-48 text-xs ${error ? "text-destructive" : "text-muted-foreground"}`}
              >
                {error ||
                  (fromFrames
                    ? m.framesHint
                    : m.timecodeHint.replace("{format}", isolate(format)))}
              </p>
              <button
                type="button"
                className="rounded-sm text-start text-xs font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring"
                onClick={() => {
                  setDrafts({ ...drafts, [direction]: example })
                  setShowFormatError(false)
                }}
              >
                {m.example}
              </button>
            </div>
          </div>
        </div>

        <div className="rounded-lg border bg-muted/40 p-4 sm:px-5">
          <p id={`${id}-result`} className="text-sm font-medium">
            {fromFrames ? m.timecode : m.frameCount}
          </p>
          <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
            <output
              aria-labelledby={`${id}-result`}
              className="font-mono text-3xl font-semibold tabular-nums sm:text-4xl"
              dir="ltr"
            >
              {displayResult}
            </output>
            <ToolCopyButton
              key={result}
              value={result}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.copyFailed}
              className="h-auto min-h-8 max-w-full whitespace-normal"
            />
          </div>
        </div>
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}

export default TimecodeCalculator
export type { Messages }
