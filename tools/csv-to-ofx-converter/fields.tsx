import type { ComponentProps, ReactNode } from "react"
import { Input } from "@workspace/ui/components/ui/input"
import { ChevronDown } from "@workspace/ui/icons"

export function Field({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <label className="grid min-w-0 content-start gap-1.5 text-sm font-medium">
      <span>{label}</span>
      {children}
    </label>
  )
}

export function Select({ children, ...props }: ComponentProps<"select">) {
  return (
    <span className="relative min-w-0">
      <select
        className="h-9 w-full min-w-0 appearance-none rounded-md border border-input bg-background py-1 ps-2.5 pe-8 text-sm font-normal focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:outline-none"
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="inset-e-2.5 pointer-events-none absolute top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
      />
    </span>
  )
}

export function OptionalInput({
  label,
  ...props
}: ComponentProps<typeof Input> & { label: string }) {
  return (
    <Field label={label}>
      <Input dir="ltr" {...props} />
    </Field>
  )
}

export function ColumnSelect({
  label,
  headers,
  placeholder,
  value,
  onChange,
}: {
  label: string
  headers: string[]
  placeholder: string
  value: number
  onChange: (index: number) => void
}) {
  return (
    <Field label={label}>
      <Select
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      >
        <option value={-1}>{placeholder}</option>
        {headers.map((name, i) => (
          <option key={i} value={i}>
            {name || "#" + (i + 1)}
          </option>
        ))}
      </Select>
    </Field>
  )
}
