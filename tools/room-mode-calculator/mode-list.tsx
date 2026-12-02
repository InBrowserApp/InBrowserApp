import { useId } from "react"
import type { Mode } from "./core/modes"
import type English from "./messages/en.json"

export function ModeList({
  modes,
  selected,
  labels: m,
  frequency,
  onChange,
}: {
  modes: readonly Mode[]
  selected: Mode
  labels: typeof English
  frequency: (hz: number) => string
  onChange: (key: string) => void
}) {
  const id = useId()
  const columns =
    "grid grid-cols-[minmax(0,1fr)_minmax(3.5rem,0.7fr)_minmax(0,1fr)] items-center gap-2 px-2.5 sm:px-3"
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 text-sm font-semibold">{m.modes}</legend>
      <div className="overflow-hidden rounded-lg border bg-background">
        <div
          className={
            columns +
            " border-s-2 border-b border-s-transparent bg-muted py-2 text-xs font-medium"
          }
          aria-hidden="true"
        >
          <span>{m.frequency}</span>
          <span>{m.mode}</span>
          <span>{m.type}</span>
        </div>
        <div className="max-h-32 divide-y overflow-auto md:max-h-[25rem]">
          {modes.map((mode) => {
            const key = mode.indices.join(",")
            const indexLabel = "(" + mode.indices.join(", ") + ")"
            const frequencyLabel = frequency(mode.frequency)
            return (
              <label
                key={key}
                aria-label={`${frequencyLabel} ${indexLabel} ${m[mode.type]}`}
                className="relative block cursor-pointer"
              >
                <input
                  type="radio"
                  name={id}
                  className="peer sr-only"
                  checked={mode === selected}
                  onChange={() => onChange(key)}
                />
                <span
                  className={
                    columns +
                    " min-h-10 border-s-2 border-s-transparent py-2 text-xs peer-checked:border-s-current peer-checked:bg-sky-100 peer-checked:text-sky-950 peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-inset hover:bg-muted dark:peer-checked:bg-sky-950 dark:peer-checked:text-sky-100"
                  }
                >
                  <span className="font-medium tabular-nums" dir="ltr">
                    {frequencyLabel}
                  </span>
                  <span className="tabular-nums" dir="ltr">
                    {indexLabel}
                  </span>
                  <span className="wrap-anywhere">{m[mode.type]}</span>
                </span>
              </label>
            )
          })}
        </div>
      </div>
    </fieldset>
  )
}
