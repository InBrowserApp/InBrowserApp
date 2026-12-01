import { useEffect, useRef } from "react"

export const selectStyle =
  "min-h-11 w-full min-w-0 rounded-md border border-input bg-background px-2 text-sm sm:min-h-9"

export function ColumnSelect({
  title,
  placeholder,
  headers,
  selected,
  onChange,
  focus,
}: Readonly<{
  title: string
  placeholder: string
  headers: string[]
  selected: number
  onChange: (index: number) => void
  focus?: boolean
}>) {
  const select = useRef<HTMLSelectElement>(null)
  useEffect(() => {
    if (focus) select.current?.focus()
  }, [focus])

  return (
    <label className="grid min-w-0 gap-1.5 text-sm font-medium">
      {title}
      <select
        ref={select}
        className={selectStyle}
        value={selected}
        onChange={(event) => onChange(Number(event.currentTarget.value))}
      >
        <option value={-1}>{placeholder}</option>
        {headers.map((header, index) => (
          <option key={header} value={index} dir="auto">
            {header}
          </option>
        ))}
      </select>
    </label>
  )
}
