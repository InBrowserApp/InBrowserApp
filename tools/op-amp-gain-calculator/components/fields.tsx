import { Input } from "@workspace/ui/components/ui/input"
import { useId } from "react"

import { resistanceUnits } from "../core/quantities"
import type { ResistanceInput, ResistanceUnit } from "../core/quantities"

const labelClass = "mb-1.5 block text-sm font-medium wrap-anywhere"
const selectClass =
  "h-8 shrink-0 rounded-md border border-input bg-background px-1 text-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"

function ValueField({
  label,
  value,
  unit = "V",
  onChange,
}: {
  label: string
  value: string
  unit?: string
  onChange: (value: string) => void
}) {
  const id = useId()
  return (
    <div className="min-w-0">
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <div className="flex items-center gap-1.5" dir="ltr">
        <Input
          id={id}
          aria-describedby={`${id}-unit`}
          className="min-w-0 tabular-nums"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
        <span
          id={`${id}-unit`}
          className="shrink-0 text-sm text-muted-foreground"
        >
          {unit}
        </span>
      </div>
    </div>
  )
}

function ResistanceField({
  label,
  symbol,
  unitLabel,
  value,
  onChange,
}: {
  label: string
  symbol: string
  unitLabel: string
  value: ResistanceInput
  onChange: (value: ResistanceInput) => void
}) {
  const id = useId()
  return (
    <div className="min-w-0">
      <label htmlFor={id} className={labelClass}>
        {label} <bdi>{symbol}</bdi>
      </label>
      <div className="flex items-center gap-1.5" dir="ltr">
        <Input
          id={id}
          inputMode="decimal"
          className="min-w-0 tabular-nums"
          value={value.raw}
          onChange={(event) => onChange({ ...value, raw: event.target.value })}
        />
        <select
          className={selectClass}
          aria-label={unitLabel}
          value={value.unit}
          onChange={(event) =>
            onChange({ ...value, unit: event.target.value as ResistanceUnit })
          }
        >
          {Object.keys(resistanceUnits).map((unit) => (
            <option key={unit} value={unit}>
              {unit}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}

export { ResistanceField, ValueField }
