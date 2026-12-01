import { Input } from "@workspace/ui/components/ui/input"

import { webUrl } from "../core/markup"

const field = "grid min-w-0 gap-1.5 text-sm font-medium"

export function InputField({
  label,
  value,
  onChange,
  type = "text",
  required,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  type?: "text" | "url" | "date"
  required?: boolean
}) {
  return (
    <label className={field}>
      {label}
      <Input
        dir={type === "text" ? "auto" : "ltr"}
        type={type}
        value={value}
        onChange={(event) => onChange(event.currentTarget.value)}
        required={required}
        aria-invalid={type === "url" && webUrl(value) === null}
      />
    </label>
  )
}

export function ChoiceField<T extends string>({
  label,
  options,
  optionLabel = (value) => value,
  value,
  onChange,
}: {
  label: string
  options: readonly T[]
  optionLabel?: (value: T) => string
  value: T
  onChange: (value: T) => void
}) {
  return (
    <label className={field}>
      {label}
      <select
        value={value}
        onChange={(event) => onChange(event.currentTarget.value as T)}
        className="h-8 w-full min-w-0 rounded-lg border border-input bg-background px-2.5 font-normal focus-visible:outline-2 focus-visible:outline-ring"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {optionLabel(option)}
          </option>
        ))}
      </select>
    </label>
  )
}
