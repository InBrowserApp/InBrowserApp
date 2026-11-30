import { axes, axisIndexes } from "./geometry"
import type { Source } from "./geometry"
import type Messages from "./messages/en.json"

export function Dimensions({
  source,
  factor,
  format,
  messages: m,
}: {
  source: Source
  factor?: number
  format: Intl.NumberFormat
  messages: typeof Messages
}) {
  return (
    <div className="grid min-w-0 gap-1.5 border-t pt-3 text-sm">
      <dl className="grid gap-1.5">
        <SizeRow
          label={m.originalSize}
          source={source}
          factor={1}
          format={format}
        />
        {factor !== undefined && (
          <SizeRow
            label={m.scaledSize}
            source={source}
            factor={factor}
            format={format}
          />
        )}
      </dl>
      <p className="text-xs text-muted-foreground">{m.fileUnits}</p>
    </div>
  )
}

function SizeRow({
  label,
  source,
  factor,
  format,
}: {
  label: string
  source: Source
  factor: number
  format: Intl.NumberFormat
}) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="flex flex-wrap gap-x-2 tabular-nums" dir="ltr">
        {axisIndexes.map((axis) => (
          <span key={axis} className="whitespace-nowrap">
            {axes[axis]}{" "}
            {format.format((source.max[axis] - source.min[axis]) * factor)}
          </span>
        ))}
      </dd>
    </div>
  )
}
