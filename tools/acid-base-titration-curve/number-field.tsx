import { useId } from "react"

import { parseNumber } from "@workspace/localized-number"
import { Input } from "@workspace/ui/components/ui/input"

const limits = {
  sampleVolume: { min: 1, max: 250, unit: "mL" },
  sampleConcentration: { min: 0.001, max: 1, unit: "mol/L" },
  titrantConcentration: { min: 0.001, max: 1, unit: "mol/L" },
  pK: { min: 0, max: 14, unit: "" },
}
export type Field = keyof typeof limits

export function readField(raw: string, field: Field, lang: string) {
  const result = parseNumber(raw, lang)
  const { min, max } = limits[field]
  if (result.kind === "valid" && result.value >= min && result.value <= max)
    return result.value
  return undefined
}

export function NumberField({
  field,
  label,
  value,
  invalid,
  onChange,
  errorMessage,
  format,
}: {
  field: Field
  label: string
  value: string
  invalid: boolean
  onChange: (value: string) => void
  errorMessage: string
  format: (value: number) => string
}) {
  const id = useId()
  const { min, max, unit } = limits[field]
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
        {unit && (
          <>
            {" "}
            <bdi dir="ltr" className="font-normal text-muted-foreground">
              ({unit})
            </bdi>
          </>
        )}
      </label>
      <Input
        id={id}
        dir="ltr"
        inputMode="decimal"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={invalid || undefined}
        aria-describedby={invalid ? `${id}-error` : undefined}
        className="w-full tabular-nums"
      />
      {invalid && (
        <p id={`${id}-error`} className="text-xs text-destructive">
          {errorMessage
            .replace("{min}", format(min))
            .replace("{max}", format(max))}
        </p>
      )}
    </div>
  )
}
