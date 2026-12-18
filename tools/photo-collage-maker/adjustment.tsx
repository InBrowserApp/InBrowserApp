export function Adjustment({
  title,
  value,
  min = 0,
  max = 100,
  change,
  disabled,
  pixels,
  lang,
}: {
  title: string
  value: number
  min?: number
  max?: number
  change: (value: number) => void
  disabled?: boolean
  pixels?: boolean
  lang: string
}) {
  return (
    <label className="grid min-w-0 text-sm font-medium">
      <span className="flex justify-between gap-2">
        {title}
        <bdi className="font-normal tabular-nums">
          {pixels
            ? value.toLocaleString(lang) + " px"
            : (value / 100).toLocaleString(lang, { style: "percent" })}
        </bdi>
      </span>
      <input
        type="range"
        dir="ltr"
        min={min}
        max={max}
        step="1"
        aria-label={title}
        value={Math.round(value)}
        disabled={disabled}
        onChange={(e) => change(e.target.valueAsNumber)}
        className="h-8 w-full min-w-0 accent-primary disabled:opacity-50"
      />
    </label>
  )
}
