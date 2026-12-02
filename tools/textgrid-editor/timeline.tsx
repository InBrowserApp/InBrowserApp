import { useCallback, useId, useMemo, useRef, useState } from "react"
import { Input } from "@workspace/ui/components/ui/input"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"

import type { Recording } from "./audio"
import type { TextGrid, Tier } from "./core/tiers"
import type english from "./messages/en.json"

function timelineDomain(grid: TextGrid, audio: Recording | undefined) {
  let start = audio ? Math.min(0, grid.start) : grid.start
  let end = Math.max(grid.end, audio?.duration ?? grid.end)
  for (const tier of grid.tiers) {
    start = Math.min(start, tier.start, tier.entries[0]?.start ?? tier.start)
    end = Math.max(end, tier.end, tier.entries.at(-1)?.end ?? tier.end)
  }
  return { start, end }
}

function xAt(time: number, start: number, end: number) {
  return (1000 * (time - start)) / (end - start || 1)
}

function waveform(audio: Recording, start: number, end: number) {
  return audio.peaks
    .map(({ low, high }, index) => {
      const time = ((index + 0.5) * audio.duration) / audio.peaks.length
      const x = xAt(time, start, end).toFixed(2)
      return `M${x} ${(40 - high * 37).toFixed(2)}V${(40 - low * 37 + 0.45).toFixed(2)}`
    })
    .join("")
}

export default function Timeline({
  grid,
  tier,
  audio,
  cursor,
  onMove,
  formatTime,
  messages: m,
}: {
  grid: TextGrid
  tier: Tier | undefined
  audio: Recording | undefined
  cursor: number
  onMove: (time: number) => void
  formatTime: (time: number) => string
  messages: typeof english
}) {
  const cursorId = useId()
  const media = useRef<HTMLAudioElement>(null)
  const directedSeek = useRef<{ player: HTMLAudioElement; time: number }>(null)
  const attachPlayer = useCallback((player: HTMLAudioElement | null) => {
    media.current = player
    if (!player) return
    return () => {
      media.current = null
      player.pause()
    }
  }, [])
  const url = useObjectUrl(audio?.file ?? null)
  const [draft, setDraft] = useState<string | null>(null)
  const { start, end } = timelineDomain(grid, audio)
  const path = useMemo(
    () => audio && waveform(audio, start, end),
    [audio, start, end]
  )
  const boundaries =
    tier?.kind === "interval" ? tier.entries.slice(1) : tier?.entries
  const cursorX = xAt(cursor, start, end)

  function seek(time: number) {
    const player = media.current
    if (player && time >= 0 && time <= player.duration) {
      directedSeek.current = { player, time }
      player.currentTime = time
    }
  }

  function move(time: number) {
    onMove(time)
    seek(time)
  }

  return (
    <div className="min-w-0 space-y-3">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <h2 className="text-sm font-semibold">{m.timeline}</h2>
        <label
          htmlFor={cursorId}
          className="flex items-center gap-2 text-sm text-muted-foreground"
        >
          {m.cursor}
          <Input
            id={cursorId}
            dir="ltr"
            type="number"
            step="any"
            min={start}
            max={end}
            className="h-10 w-24 tabular-nums"
            value={draft ?? cursor}
            onChange={(event) => {
              const { value, valueAsNumber } = event.currentTarget
              setDraft(value)
              if (valueAsNumber >= start && valueAsNumber <= end)
                move(valueAsNumber)
            }}
            onBlur={() => setDraft(null)}
          />
        </label>
      </div>
      <div dir="ltr" className="space-y-1">
        <div className="relative h-20 overflow-hidden rounded-lg border bg-muted/35 focus-within:ring-3 focus-within:ring-ring/50 sm:h-24">
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 80"
            preserveAspectRatio="none"
            className="absolute size-full"
          >
            <line
              x1="0"
              x2="1000"
              y1="40"
              y2="40"
              className="stroke-border"
              vectorEffect="non-scaling-stroke"
            />
            {path && (
              <path
                data-waveform=""
                d={path}
                className="fill-none stroke-primary/65"
                vectorEffect="non-scaling-stroke"
              />
            )}
            {boundaries?.map((entry) => {
              const x = xAt(entry.start, start, end)
              return (
                <line
                  key={entry.start}
                  x1={x}
                  x2={x}
                  y1="0"
                  y2="80"
                  className="stroke-muted-foreground/65"
                  strokeDasharray="4 3"
                  vectorEffect="non-scaling-stroke"
                />
              )
            })}
            <line
              x1={cursorX}
              x2={cursorX}
              y1="0"
              y2="80"
              className="stroke-foreground"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <input
            type="range"
            aria-label={m.cursorSlider}
            min={start}
            max={end}
            step={Math.max((end - start) / 1000, 0.001)}
            value={cursor}
            disabled={end <= start}
            className="absolute inset-0 m-0 size-full cursor-crosshair appearance-none border-0 p-0 opacity-0 disabled:cursor-default [&::-moz-range-thumb]:size-0 [&::-moz-range-thumb]:border-0 [&::-webkit-slider-thumb]:size-0 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:border-0"
            onChange={(event) =>
              move(
                Math.max(
                  start,
                  Math.min(
                    end,
                    Number(event.currentTarget.valueAsNumber.toFixed(3))
                  )
                )
              )
            }
          />
        </div>
        <div
          className="flex justify-between text-xs text-muted-foreground tabular-nums"
          aria-hidden="true"
        >
          <span>{formatTime(start)} s</span>
          <span>{formatTime(end)} s</span>
        </div>
      </div>
      {audio && url && (
        <div className="min-w-0 space-y-1.5">
          <p
            dir="auto"
            className="truncate text-xs text-muted-foreground"
            title={audio.file.name}
          >
            {audio.file.name}
          </p>
          {/* oxlint-disable-next-line jsx-a11y/media-has-caption -- Playback of the audio selected for annotation. */}
          <audio
            key={url}
            src={url}
            ref={attachPlayer}
            aria-label={audio.file.name}
            controls
            preload="metadata"
            className="w-full"
            onLoadedMetadata={() => seek(cursor)}
            onTimeUpdate={(event) => {
              const player = event.currentTarget
              const directed = directedSeek.current
              if (
                directed?.player === player &&
                Math.abs(directed.time - player.currentTime) < 0.00001
              )
                return
              onMove(Number(player.currentTime.toFixed(3)))
            }}
          />
        </div>
      )}
    </div>
  )
}
