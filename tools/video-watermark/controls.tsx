import { useId } from "react"
import { Label } from "@workspace/ui/components/ui/label"
import { anchors } from "./geometry"
import type { Position } from "./geometry"
import type messages from "./messages/en.json"

export type Settings = { position: Position; size: number; opacity: number }

export const defaultSettings: Settings = {
  position: "bottomRight",
  size: 22,
  opacity: 80,
}

export function WatermarkControls({
  value,
  disabled,
  language,
  onChange,
  messages: m,
}: {
  value: Settings
  disabled: boolean
  language: string
  onChange: (settings: Settings) => void
  messages: typeof messages
}) {
  const id = useId()
  const percent = new Intl.NumberFormat(language, { style: "percent" })
  return (
    <div className="grid gap-3">
      <div className="grid gap-2">
        <Label htmlFor={`${id}-position`}>{m.position}</Label>
        <select
          id={`${id}-position`}
          value={value.position}
          disabled={disabled}
          onChange={(event) =>
            onChange({
              ...value,
              position: event.currentTarget.value as Position,
            })
          }
          className="h-11 w-full rounded-lg border bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/40"
        >
          {(Object.keys(anchors) as Position[]).map((position) => (
            <option value={position} key={position}>
              {m[position]}
            </option>
          ))}
        </select>
      </div>
      {(["size", "opacity"] as const).map((setting) => (
        <div className="grid gap-1" key={setting}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Label htmlFor={`${id}-${setting}`}>{m[setting]}</Label>
            <span className="text-sm text-muted-foreground tabular-nums">
              <bdi>{percent.format(value[setting] / 100)}</bdi>
            </span>
          </div>
          <input
            id={`${id}-${setting}`}
            dir="ltr"
            type="range"
            min={setting === "size" ? 5 : 10}
            max={setting === "size" ? 60 : 100}
            value={value[setting]}
            disabled={disabled}
            aria-valuetext={percent.format(value[setting] / 100)}
            onChange={(event) =>
              onChange({
                ...value,
                [setting]: event.currentTarget.valueAsNumber,
              })
            }
            className="min-h-8 w-full accent-primary"
          />
        </div>
      ))}
    </div>
  )
}
