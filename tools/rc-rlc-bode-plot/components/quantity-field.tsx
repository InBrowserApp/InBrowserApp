import { Input } from "@workspace/ui/components/ui/input"
import { useId } from "react"

import type { Quantity } from "../core/quantities"

function QuantityField({
  label,
  unitLabel,
  symbol,
  quantity,
  units,
  onChange,
}: {
  label: string
  unitLabel: string
  symbol?: string
  quantity: Quantity
  units: readonly Quantity["unit"][]
  onChange: (quantity: Quantity) => void
}) {
  const id = useId()
  return (
    <div className="min-w-0">
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-medium wrap-anywhere"
      >
        {label} {symbol && <bdi>{symbol}</bdi>}
      </label>
      <div className="flex items-center gap-1.5" dir="ltr">
        <Input
          id={id}
          inputMode="decimal"
          className="min-w-0 tabular-nums"
          value={quantity.raw}
          onChange={(event) =>
            onChange({ ...quantity, raw: event.target.value })
          }
        />
        <select
          aria-label={unitLabel}
          value={quantity.unit}
          onChange={(event) =>
            onChange({
              ...quantity,
              unit: event.target.value as Quantity["unit"],
            })
          }
          className="h-8 shrink-0 rounded-md border border-input bg-background px-1 text-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          {units.map((unit) => (
            <option key={unit} value={unit}>
              {unit}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}

export { QuantityField }
