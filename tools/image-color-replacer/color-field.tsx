import { useId } from "react"
import { Input } from "@workspace/ui/components/ui/input"
export function ColorField({
  label,
  value,
  rgb,
  optional = false,
  error,
  change,
}: {
  label: string
  value: string
  rgb: number | null
  optional?: boolean
  error: string
  change: (s: string) => void
}) {
  const errorId = useId()
  const invalid = rgb === null && (!optional || value !== "")
  return (
    <div className="grid min-w-0 gap-1.5">
      <span className="text-sm font-medium">{label}</span>
      <div className="flex gap-2">
        <input
          type="color"
          className="h-10 w-12 shrink-0 cursor-pointer rounded-md border bg-background p-1"
          aria-label={label}
          value={"#" + (rgb ?? 0).toString(16).padStart(6, "0")}
          onChange={(e) => change(e.currentTarget.value.toUpperCase())}
        />
        <Input
          className="h-10 font-mono"
          aria-label={label + " (HEX)"}
          dir="ltr"
          placeholder="#FF8800"
          value={value}
          aria-invalid={invalid}
          aria-describedby={invalid ? errorId : undefined}
          onChange={(e) => change(e.currentTarget.value)}
        />
      </div>
      {invalid && (
        <p id={errorId} role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
