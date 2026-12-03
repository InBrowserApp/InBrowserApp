import { useId, useMemo, useRef, useState } from "react"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { AudioLines } from "@workspace/ui/icons"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"

import {
  frequencyAtHeight,
  heightAtFrequency,
  MIN_LEVEL,
  ROWS,
  type Spectrogram,
} from "./core/spectrogram"
import { SpectrogramImage, spectrogramGradient } from "./spectrogram-image"
import type { CSSProperties } from "react"
import type englishMessages from "./messages/en.json"

const frequencyTicks = [24_000, 10_000, 2_000, 500, 100, 20]
const timeTicks = [0, 0.25, 0.5, 0.75, 1]
const arrowSteps = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
} as const
type Point = { x: number; y: number }

function clamp(value: number) {
  return Math.min(1, Math.max(0, value))
}

function cellAt(fraction: number, size: number) {
  return Math.min(size - 1, Math.floor(fraction * size))
}

function moveByCells(fraction: number, size: number, step: number) {
  if (!step) return fraction
  const cell = Math.max(0, Math.min(size - 1, cellAt(fraction, size) + step))
  return (cell + 0.5) / size
}

function fractionAtPointer(
  element: HTMLElement,
  clientX: number,
  clientY: number
) {
  const rect = element.getBoundingClientRect()
  return {
    x: clamp((clientX - rect.left) / rect.width),
    y: clamp((clientY - rect.top) / rect.height),
  }
}

export function SpectrogramPanel({
  file,
  spectrogram,
  lang,
  messages: m,
}: {
  file: File
  spectrogram: Spectrogram
  lang: string
  messages: typeof englishMessages
}) {
  const id = useId()
  const audio = useRef<HTMLAudioElement>(null)
  const [point, setPoint] = useState<Point | null>(null)
  const [announcement, setAnnouncement] = useState("")
  const url = useObjectUrl(file)
  const { levels, columns, duration } = spectrogram
  const { number, secondsFormat, clockSeconds } = useMemo(
    () => ({
      number: new Intl.NumberFormat(lang, { maximumFractionDigits: 1 }),
      secondsFormat: new Intl.NumberFormat(lang, {
        style: "unit",
        unit: "second",
        unitDisplay: "short",
        maximumFractionDigits: 2,
      }),
      clockSeconds: new Intl.NumberFormat(lang, {
        minimumIntegerDigits: 2,
        maximumFractionDigits: 1,
      }),
    }),
    [lang]
  )

  function time(seconds: number) {
    if (duration < 60) return secondsFormat.format(seconds)
    const tenths = Math.round(seconds * 10)
    return (
      number.format(Math.floor(tenths / 600)) +
      ":" +
      clockSeconds.format((tenths % 600) / 10)
    )
  }

  function readings(at: Point) {
    const row = cellAt(at.y, ROWS)
    const column = cellAt(at.x, columns)
    const level = levels[row * columns + column]!
    return [
      time(at.x * duration),
      number.format(frequencyAtHeight(at.y)) + " Hz",
      (level === MIN_LEVEL ? "≤ " : "") + number.format(level) + " dBFS",
    ]
  }

  function seek(at: Point) {
    setPoint(at)
    if (audio.current) audio.current.currentTime = at.x * duration
    setAnnouncement(readings(at).join(", "))
  }

  const values = point ? readings(point) : []
  const cursorStyle = point
    ? ({
        "--cursor-x": `${point.x * 100}%`,
        "--cursor-y": `${point.y * 100}%`,
      } as CSSProperties)
    : undefined

  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-4">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <h2 className="flex items-center gap-2 font-semibold">
            <AudioLines className="size-4 shrink-0" aria-hidden="true" />
            {m.chart}
          </h2>
          <div
            dir="ltr"
            className="flex items-center gap-2 text-xs text-muted-foreground"
          >
            <span>{number.format(MIN_LEVEL)}</span>
            <span
              className="h-2 w-20 rounded-full ring-1 ring-border sm:w-28"
              style={{ background: spectrogramGradient }}
            />
            <span>{number.format(0)} dBFS</span>
          </div>
        </div>

        <div
          dir="ltr"
          className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-2 gap-y-2 rounded-xl border bg-muted/30 p-3 pt-4 sm:p-4"
        >
          <div
            aria-hidden="true"
            className="relative min-w-11 text-xs text-muted-foreground tabular-nums"
          >
            {frequencyTicks.map((frequency) => (
              <span
                key={frequency}
                className="absolute end-0 -translate-y-1/2 whitespace-nowrap"
                style={{ top: `${heightAtFrequency(frequency) * 100}%` }}
              >
                {frequency >= 1000
                  ? number.format(frequency / 1000) + " kHz"
                  : number.format(frequency) + " Hz"}
              </span>
            ))}
          </div>
          <button
            type="button"
            aria-label={m.chartCursor}
            aria-describedby={id + "-hint"}
            className="relative h-[clamp(14rem,48vw,22rem)] cursor-crosshair overflow-hidden rounded-md bg-[#080b1b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            style={cursorStyle}
            onPointerMove={(event) => {
              if (event.pointerType === "mouse") {
                setPoint(
                  fractionAtPointer(
                    event.currentTarget,
                    event.clientX,
                    event.clientY
                  )
                )
              }
            }}
            onClick={(event) => {
              const at =
                event.detail === 0
                  ? (point ?? { x: 0, y: 0.5 })
                  : fractionAtPointer(
                      event.currentTarget,
                      event.clientX,
                      event.clientY
                    )
              seek(at)
            }}
            onKeyDown={(event) => {
              if (
                event.altKey ||
                event.ctrlKey ||
                event.metaKey ||
                !(event.key in arrowSteps)
              )
                return
              event.preventDefault()
              const [dx, dy] = arrowSteps[event.key as keyof typeof arrowSteps]
              const start = point ?? { x: 0.5 / columns, y: 0.5 }
              const step = event.shiftKey ? 10 : 1
              const at = {
                x: moveByCells(start.x, columns, dx * step),
                y: moveByCells(start.y, ROWS, dy * step),
              }
              setPoint(at)
              setAnnouncement(readings(at).join(", "))
            }}
          >
            <SpectrogramImage levels={levels} columns={columns} />
            {frequencyTicks.slice(1, -1).map((frequency) => (
              <span
                key={frequency}
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 border-t border-dashed border-white/15"
                style={{ top: `${heightAtFrequency(frequency) * 100}%` }}
              />
            ))}
            {point && (
              <span
                className="pointer-events-none absolute inset-0"
                aria-hidden="true"
              >
                <span className="absolute inset-y-0 left-[var(--cursor-x)] border-l border-white/75" />
                <span className="absolute inset-x-0 top-[var(--cursor-y)] border-t border-white/75" />
                <span className="absolute top-[var(--cursor-y)] left-[var(--cursor-x)] size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-black/55" />
              </span>
            )}
          </button>
          <div
            aria-hidden="true"
            className="relative col-start-2 h-4 text-xs text-muted-foreground tabular-nums"
          >
            {timeTicks.map((fraction) => (
              <span
                key={fraction}
                className={`absolute -translate-x-1/2 whitespace-nowrap first:translate-x-0 last:-translate-x-full ${fraction === 0.25 || fraction === 0.75 ? "hidden sm:block" : ""}`}
                style={{ left: `${fraction * 100}%` }}
              >
                {time(duration * fraction)}
              </span>
            ))}
          </div>
        </div>

        <dl className="grid grid-cols-3 gap-2 sm:gap-3">
          {[m.time, m.frequency, m.level].map((label, index) => (
            <div
              key={index}
              className="min-w-0 rounded-md bg-muted/55 px-2 py-2 sm:px-3"
            >
              <dt className="text-xs wrap-anywhere text-muted-foreground">
                {label}
              </dt>
              <dd className="mt-1 text-sm font-semibold wrap-anywhere tabular-nums">
                <bdi>{values[index] ?? "—"}</bdi>
              </dd>
            </div>
          ))}
        </dl>
        <div role="status" className="sr-only">
          {announcement}
        </div>
        <p id={id + "-hint"} className="text-xs text-muted-foreground">
          {m.cursorHint}
        </p>
        <div className="border-t pt-4">
          {/* oxlint-disable-next-line jsx-a11y/media-has-caption -- Preview plays user-supplied audio. */}
          <audio
            ref={audio}
            className="h-11 w-full"
            src={url ?? undefined}
            controls
            preload="metadata"
            aria-label={m.preview}
          />
        </div>
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
