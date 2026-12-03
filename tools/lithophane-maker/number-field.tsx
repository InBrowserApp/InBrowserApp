import { useId } from "react"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"

export function NumberField({
  label,
  value,
  errorId,
  onChange,
}: {
  label: string
  value: string
  errorId?: string
  onChange: (value: string) => void
}) {
  const id = useId()
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <Label htmlFor={id} className="min-h-5 leading-tight">
        {label}
      </Label>
      <Input
        id={id}
        type="text"
        inputMode="decimal"
        value={value}
        aria-invalid={errorId ? true : undefined}
        aria-describedby={errorId}
        onChange={(event) => onChange(event.currentTarget.value)}
        className="h-10 text-base tabular-nums"
      />
    </div>
  )
}
