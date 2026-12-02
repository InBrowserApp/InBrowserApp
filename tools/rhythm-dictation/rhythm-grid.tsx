import { Button } from "@workspace/ui/components/ui/button"
import { Check, X } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"
import { beats, hasHit } from "./core/rhythm"
import type English from "./messages/en.json"

const pulseClass = "flex h-11 items-center justify-center rounded-md border"

export function RhythmGrid({
  rhythm,
  labels: m,
  numbers,
  matches,
  onToggle,
}: {
  rhythm: number
  labels: typeof English
  numbers: Intl.NumberFormat
  matches?: readonly boolean[]
  onToggle?: (position: number) => void
}) {
  return (
    <div dir="ltr" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      {beats.map((beat) => {
        const beatNumber = numbers.format(beat + 1)
        const label = m.beat.replace("{beat}", beatNumber)
        const match = matches?.[beat]
        return (
          <div
            key={beat}
            role="group"
            aria-label={
              match === undefined
                ? label
                : `${label}, ${match ? m.beatCorrect : m.beatIncorrect}`
            }
            className={cn(
              "relative grid grid-cols-2 gap-1.5 rounded-lg border bg-background p-2",
              match === false && "border-destructive/55"
            )}
          >
            {([0, 1] as const).map((offset) => {
              const position = beat * 2 + offset
              const active = hasHit(rhythm, position)
              const positionLabel =
                offset === 0 ? label : m.offbeat.replace("{beat}", beatNumber)
              const dot = (
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-3 rounded-full",
                    active
                      ? "bg-current"
                      : "border border-current text-muted-foreground"
                  )}
                />
              )
              return (
                <div key={offset} className="grid gap-1">
                  <span
                    aria-hidden="true"
                    className="text-center text-xs text-muted-foreground tabular-nums"
                  >
                    {offset === 0 ? beatNumber : "&"}
                  </span>
                  {onToggle ? (
                    <Button
                      type="button"
                      variant={active ? "default" : "outline"}
                      className={pulseClass}
                      aria-label={positionLabel}
                      aria-pressed={active}
                      onClick={() => onToggle(position)}
                    >
                      {dot}
                    </Button>
                  ) : (
                    <span
                      role="img"
                      aria-label={`${positionLabel}, ${active ? m.hit : m.rest}`}
                      className={cn(
                        pulseClass,
                        active &&
                          "border-primary bg-primary text-primary-foreground"
                      )}
                    >
                      {dot}
                    </span>
                  )}
                </div>
              )
            })}
            {match !== undefined && (
              <span
                aria-hidden="true"
                className={cn(
                  "absolute end-2 top-1.5",
                  match
                    ? "text-emerald-700 dark:text-emerald-400"
                    : "text-destructive"
                )}
              >
                {match ? (
                  <Check className="size-4" />
                ) : (
                  <X className="size-4" />
                )}
              </span>
            )}
          </div>
        )
      })}
    </div>
  )
}
