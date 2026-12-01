import { units } from "@workspace/ui/lib/planar-measurement"
import type English from "./messages/en.json"

export function UnitSelect({
  id,
  label,
  messages,
  value,
  onChange,
}: {
  id?: string
  label?: string
  messages: typeof English
  value: number
  onChange: (unitIndex: number) => void
}) {
  return (
    <select
      id={id}
      aria-label={label}
      value={value}
      className="h-11 min-w-0 rounded-lg border bg-background px-3 text-sm"
      onChange={(event) => onChange(Number(event.currentTarget.value))}
    >
      {units.map(({ symbol, label }, index) => (
        <option key={symbol} value={index}>
          {messages[label]}
        </option>
      ))}
    </select>
  )
}
