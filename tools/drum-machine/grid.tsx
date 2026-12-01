import { useRef, useState, type KeyboardEvent } from "react"
import {
  drums,
  nextCell,
  stepCount,
  type Drum,
  type Pattern,
} from "./core/pattern"

import type English from "./messages/en.json"

type Cell = { drum: Drum; step: number }
type Props = {
  pattern: Pattern
  activeStep: number | null
  enabled: boolean
  language: string
  messages: typeof English
  toggle: (drum: Drum, step: number) => void
}

export function DrumGrid({
  pattern,
  activeStep,
  enabled,
  language,
  messages: m,
  toggle,
}: Props) {
  const grid = useRef<HTMLDivElement>(null)
  const [focus, setFocus] = useState<Cell>({ drum: "kick", step: 0 })
  const digits = new Intl.NumberFormat(language)
  const numbers = Array.from({ length: stepCount }, (_, step) =>
    digits.format(step + 1)
  )

  function move(
    event: KeyboardEvent<HTMLButtonElement>,
    drum: Drum,
    step: number,
    count: number
  ) {
    const next = nextCell(drum, step, event.key)
    if (!next) return
    event.preventDefault()
    grid.current
      ?.querySelector<HTMLButtonElement>(
        `[data-columns="${count}"][data-drum="${next.drum}"][data-step="${next.step}"]`
      )
      ?.focus()
  }

  function section(first: number, count: number) {
    const steps = Array.from({ length: count }, (_, i) => first + i)
    const gridClass =
      count === stepCount
        ? "grid-cols-[5rem_repeat(16,minmax(0,1fr))] gap-1.5"
        : "grid-cols-[2.75rem_repeat(8,minmax(0,1fr))] gap-0.5 sm:grid-cols-[4rem_repeat(8,minmax(0,1fr))] sm:gap-1.5"
    return (
      <div className={`grid items-stretch ${gridClass}`}>
        <span aria-hidden="true" />
        {steps.map((step) => (
          <span
            key={step}
            aria-hidden="true"
            data-playhead={step === activeStep}
            className="flex min-h-7 items-center justify-center rounded-md px-0.5 text-xs text-muted-foreground tabular-nums data-[playhead=true]:bg-sky-100 data-[playhead=true]:font-semibold data-[playhead=true]:text-sky-900 dark:data-[playhead=true]:bg-sky-900 dark:data-[playhead=true]:text-sky-100"
          >
            {numbers[step]}
          </span>
        ))}
        {drums.map((drum) => (
          <div key={drum} className="contents">
            <span
              dir="auto"
              className="flex min-w-0 items-center self-center text-xs leading-tight font-medium wrap-anywhere md:text-sm"
            >
              {m[drum]}
            </span>
            {steps.map((step) => {
              const set = pattern[drum][step]
              const group = Math.floor(step / 4) % 2 === 0
              return (
                <button
                  key={step}
                  type="button"
                  data-columns={count}
                  data-drum={drum}
                  data-step={step}
                  data-playhead={step === activeStep}
                  data-group={group}
                  aria-label={m.cell
                    .replace("{drum}", m[drum])
                    .replace("{step}", numbers[step]!)}
                  aria-pressed={set}
                  disabled={!enabled}
                  tabIndex={focus.drum === drum && focus.step === step ? 0 : -1}
                  className="min-h-9 min-w-0 rounded-md border border-border bg-muted/40 outline-none hover:border-ring focus-visible:relative focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background aria-pressed:border-primary aria-pressed:bg-primary aria-[pressed=false]:data-[group=true]:bg-muted/80 data-[playhead=true]:border-sky-600 aria-pressed:data-[playhead=true]:bg-sky-700 md:min-h-10 dark:data-[playhead=true]:border-sky-400 dark:aria-pressed:data-[playhead=true]:bg-sky-300"
                  onFocus={() => setFocus({ drum, step })}
                  onKeyDown={(event) => move(event, drum, step, count)}
                  onClick={() => toggle(drum, step)}
                />
              )
            })}
          </div>
        ))}
      </div>
    )
  }

  return (
    <div
      ref={grid}
      role="group"
      aria-label={m.grid}
      dir="ltr"
      className="min-w-0"
    >
      <div className="hidden md:block">{section(0, stepCount)}</div>
      <div className="space-y-3 md:hidden">
        {section(0, stepCount / 2)}
        {section(stepCount / 2, stepCount / 2)}
      </div>
    </div>
  )
}
