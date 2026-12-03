import { useId } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Plus, X } from "@workspace/ui/icons"
import type { Keyframe } from "./motion"
import type englishMessages from "./messages/en.json"

export function Timeline({
  duration,
  time,
  requestedTime,
  language,
  working,
  seeking,
  canTrack,
  frames,
  messages: m,
  onSeek,
  onAdd,
  onRemove,
}: {
  duration: number
  time: number
  requestedTime: number
  language: string
  working: boolean
  seeking: boolean
  canTrack: boolean
  frames: readonly Keyframe[]
  messages: typeof englishMessages
  onSeek: (time: number) => void
  onAdd: () => void
  onRemove: () => void
}) {
  const id = useId()
  const number = new Intl.NumberFormat(language, { maximumFractionDigits: 3 })
  const marked = frames.some((frame) => frame.time === time)
  const Icon = marked ? X : Plus
  return (
    <div className="grid gap-2">
      <div className="grid gap-1">
        <div className="flex flex-wrap items-center justify-between gap-x-3">
          <Label htmlFor={id}>{m.time}</Label>
          <span className="text-xs text-muted-foreground tabular-nums">
            <bdi>
              {number.format(seeking ? requestedTime : time)} /{" "}
              {number.format(duration)} s
            </bdi>
          </span>
        </div>
        <input
          id={id}
          dir="ltr"
          type="range"
          min={0}
          max={duration}
          step="any"
          value={requestedTime}
          disabled={working}
          className="min-h-8 w-full accent-primary"
          onChange={(event) => onSeek(event.currentTarget.valueAsNumber)}
          onKeyDown={(event) => {
            const distance = event.shiftKey ? 1 : 0.1
            if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
              event.preventDefault()
              onSeek(Math.max(0, requestedTime - distance))
            } else if (event.key === "ArrowRight" || event.key === "ArrowUp") {
              event.preventDefault()
              onSeek(Math.min(duration, requestedTime + distance))
            }
          }}
        />
      </div>
      {canTrack && (
        <div className="grid min-w-0 gap-2 border-t pt-3">
          {frames.length > 0 && (
            <ul
              aria-label={m.keyframes}
              className="flex max-h-28 flex-wrap gap-1 overflow-y-auto p-0.5"
            >
              {frames.map(({ time: position }) => {
                const label = `${number.format(position)} s`
                return (
                  <li key={position}>
                    <Button
                      type="button"
                      size="sm"
                      className="min-h-9 sm:min-h-7"
                      variant={position === time ? "secondary" : "outline"}
                      aria-current={position === time ? "true" : undefined}
                      aria-label={m.keyframeAt.replace("{time}", label)}
                      disabled={working}
                      onClick={() => onSeek(position)}
                    >
                      <bdi>{label}</bdi>
                    </Button>
                  </li>
                )
              })}
            </ul>
          )}
          <Button
            type="button"
            variant="outline"
            className="min-h-10 sm:min-h-8 sm:justify-self-start"
            disabled={working || seeking}
            onClick={marked ? onRemove : onAdd}
          >
            <Icon data-icon="inline-start" aria-hidden="true" />
            {marked ? m.removeKeyframe : m.addKeyframe}
          </Button>
          <p className="text-sm text-muted-foreground">{m.keyframeHint}</p>
        </div>
      )}
    </div>
  )
}
