import { useId } from "react"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { axes, axisIndexes, midpoint } from "./geometry"
import type { Axis } from "./geometry"
import type Messages from "./messages/en.json"

export function CutSettings({
  axis,
  position,
  plane,
  min,
  max,
  valid,
  working,
  format,
  messages: m,
  onAxis,
  onPosition,
}: {
  axis: Axis
  position: string
  plane?: number
  min: number
  max: number
  valid: boolean
  working: boolean
  format: Intl.NumberFormat
  messages: typeof Messages
  onAxis: (axis: Axis) => void
  onPosition: (position: string) => void
}) {
  const id = useId()
  return (
    <>
      <fieldset disabled={working} className="grid gap-1.5">
        <legend className="mb-1.5 text-sm font-medium">{m.axis}</legend>
        <div className="grid grid-cols-3 gap-1.5" dir="ltr">
          {axisIndexes.map((index) => (
            <label key={index} className="block">
              <input
                className="peer sr-only"
                name={`${id}-axis`}
                type="radio"
                checked={axis === index}
                onChange={() => onAxis(index)}
              />
              <span className="grid min-h-9 cursor-pointer place-items-center rounded-md border text-sm font-medium peer-checked:border-primary peer-checked:bg-primary/10 peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-disabled:opacity-60">
                {axes[index]}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-1.5">
        <Label htmlFor={`${id}-position`}>{m.position}</Label>
        <Input
          id={`${id}-position`}
          type="text"
          inputMode="decimal"
          value={position}
          onChange={(event) => onPosition(event.currentTarget.value)}
          aria-invalid={!valid}
          aria-describedby={`${id}-range`}
          disabled={working}
        />
        <input
          aria-label={m.position}
          aria-describedby={`${id}-range`}
          type="range"
          dir="ltr"
          min={min}
          max={max}
          step="any"
          value={Math.min(max, Math.max(min, plane ?? midpoint(min, max)))}
          onChange={(event) =>
            onPosition(format.format(event.currentTarget.valueAsNumber))
          }
          disabled={working || !(max > min)}
          className="h-7 w-full accent-primary"
        />
        <p id={`${id}-range`} className="text-xs text-muted-foreground">
          {m.positionRange
            .replace("{min}", () => format.format(min))
            .replace("{max}", () => format.format(max))}
        </p>
        {(plane === min || plane === max) && (
          <p className="text-xs text-muted-foreground">{m.noSplit}</p>
        )}
      </div>
    </>
  )
}
