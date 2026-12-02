import { useId } from "react"
import type { Harmonic } from "./core/wave"
import type English from "./messages/en.json"

const fields = [
  { key: "amplitude", label: "harmonicAmplitude", max: 100 },
  { key: "phase", label: "harmonicPhase", max: 360 },
] as const

export function HarmonicControls({
  harmonics,
  frequency,
  labels: m,
  numbers,
  onChange,
}: {
  harmonics: readonly Harmonic[]
  frequency: number
  labels: typeof English
  numbers: Intl.NumberFormat
  onChange: (index: number, field: keyof Harmonic, value: number) => void
}) {
  const id = useId()
  const columns =
    "grid grid-cols-[3.25rem_minmax(0,1fr)_minmax(0,1fr)] items-center gap-x-2.5 sm:gap-x-3"
  return (
    <section aria-labelledby={id} className="grid content-start gap-2">
      <h2 id={id} className="text-sm font-semibold">
        {m.harmonics}
      </h2>
      <div className="divide-y rounded-lg border bg-background px-2.5 sm:px-3">
        <div
          className={
            columns + " py-2 text-xs font-medium text-muted-foreground"
          }
          aria-hidden="true"
        >
          <span />
          <span className="wrap-anywhere">{m.amplitude}</span>
          <span className="wrap-anywhere">{m.phase}</span>
        </div>
        {harmonics.map((harmonic, index) => {
          const number = numbers.format(index + 1)
          const label = m.harmonic.replace("{number}", number)
          return (
            <div
              key={index}
              role="group"
              aria-label={label}
              className={columns + " py-1.5"}
            >
              <div className="grid text-xs tabular-nums" dir="ltr">
                <span className="font-semibold">{number}</span>
                <span className="text-muted-foreground">
                  {numbers.format((index + 1) * frequency)} Hz
                </span>
              </div>
              {fields.map(({ key, label, max }) => {
                const value = harmonic[key]
                const display =
                  numbers.format(Math.round(value)) +
                  (key === "amplitude" ? "%" : "°")
                return (
                  <div key={key} className="grid min-w-0">
                    <span
                      aria-hidden="true"
                      className="text-xs text-muted-foreground tabular-nums"
                      dir="ltr"
                    >
                      {display}
                    </span>
                    <input
                      dir="ltr"
                      type="range"
                      min={0}
                      max={max}
                      value={value}
                      aria-label={m[label].replace("{number}", number)}
                      aria-valuetext={display}
                      onChange={(event) =>
                        onChange(index, key, Number(event.target.value))
                      }
                      className="h-7 w-full min-w-0 cursor-pointer accent-sky-700 focus-visible:outline-2 focus-visible:outline-ring dark:accent-sky-300"
                    />
                  </div>
                )
              })}
            </div>
          )
        })}
      </div>
    </section>
  )
}
