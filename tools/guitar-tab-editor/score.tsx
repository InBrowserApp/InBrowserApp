import { useId, type KeyboardEvent } from "react"
import { parseNumber } from "@workspace/localized-number"
import { cn } from "@workspace/ui/lib/utils"
import {
  isFret,
  stepsPerBar,
  stringCount,
  tunings,
  type Fret,
  type Tab,
} from "./core/tab"
import type English from "./messages/en.json"

export type Cell = { bar: number; step: number; string: number }

const moves: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
  Enter: [1, 0],
}

export function Score({
  tab,
  cursor,
  select,
  edit,
  undo,
  activeStep,
  messages,
  language,
}: {
  tab: Tab
  cursor: Cell
  select: (cell: Cell) => void
  edit: (cell: Cell, fret: Fret) => void
  undo: () => void
  activeStep: number | null
  messages: typeof English
  language: string
}) {
  const id = useId()
  const number = new Intl.NumberFormat(language)
  const labels = tunings[tab.tuning].labels

  function cellId({ bar, step, string }: Cell) {
    return `${id}-${bar}-${step}-${string}`
  }

  function onKey(event: KeyboardEvent<HTMLInputElement>, cell: Cell) {
    if (event.nativeEvent.isComposing || event.altKey) return
    if (event.metaKey || event.ctrlKey) {
      if (event.key.toLowerCase() === "z" && !event.shiftKey) {
        event.preventDefault()
        undo()
      }
      return
    }
    if (event.key === "Delete") {
      event.preventDefault()
      edit(cell, null)
      return
    }
    const move = moves[event.key]
    if (!move) return
    event.preventDefault()
    const targetStep = cell.bar * stepsPerBar + cell.step + move[0]
    const targetString = cell.string + move[1]
    if (
      targetStep < 0 ||
      targetStep >= tab.bars.length * stepsPerBar ||
      targetString < 0 ||
      targetString >= stringCount
    )
      return
    document
      .getElementById(
        cellId({
          bar: Math.floor(targetStep / stepsPerBar),
          step: targetStep % stepsPerBar,
          string: targetString,
        })
      )
      ?.focus()
  }

  function fretInput(value: string, cell: Cell) {
    if (value === "") {
      edit(cell, null)
      return
    }
    const text = value.normalize("NFKC")
    if (!/^\p{Decimal_Number}{1,2}$/u.test(text)) return
    const result = parseNumber(text, language)
    if (result.kind === "valid" && isFret(result.value))
      edit(cell, result.value)
  }

  return (
    <div className="grid min-w-0 gap-3 lg:grid-cols-2" dir="ltr">
      {tab.bars.map((bar, barIndex) => {
        const barName = messages.bar.replace(
          "{bar}",
          number.format(barIndex + 1)
        )
        return (
          <div
            key={barIndex}
            role="group"
            aria-label={barName}
            className="min-w-0 overflow-x-auto rounded-lg border bg-background"
          >
            <div className="grid min-w-[19.25rem] grid-cols-[2rem_repeat(8,minmax(0,1fr))] items-center px-1 pb-2 sm:px-2">
              <div
                dir="auto"
                aria-hidden="true"
                className="col-span-9 border-b px-2 py-2 text-start text-sm font-medium"
              >
                {barName}
              </div>
              <span />
              {bar.map((_, step) => (
                <span
                  key={step}
                  aria-hidden="true"
                  className={cn(
                    "py-1.5 text-center font-mono text-xs text-muted-foreground",
                    step % 2 === 0 && "font-semibold text-foreground"
                  )}
                >
                  {step % 2 === 0 ? step / 2 + 1 : "&"}
                </span>
              ))}
              {labels.map((label, string) => (
                <div key={string} className="contents">
                  <span
                    aria-hidden="true"
                    className="text-center font-mono text-xs font-semibold text-muted-foreground"
                  >
                    {label}
                  </span>
                  {bar.map((frets, step) => {
                    const cell = { bar: barIndex, step, string }
                    const selected =
                      cursor.bar === barIndex &&
                      cursor.step === step &&
                      cursor.string === string
                    const playing = activeStep === barIndex * stepsPerBar + step
                    const fret = frets[string]!
                    return (
                      <label
                        key={step}
                        className={cn(
                          "relative flex min-w-0 justify-center py-0.5 before:absolute before:inset-x-0 before:top-1/2 before:border-t before:border-foreground/25",
                          step % 2 === 0 && "border-l border-border/70",
                          step === stepsPerBar - 1 &&
                            "border-r border-foreground/25",
                          playing && "bg-primary/15"
                        )}
                      >
                        <input
                          id={cellId(cell)}
                          data-playing={playing || undefined}
                          aria-label={messages.cell
                            .replace("{bar}", number.format(barIndex + 1))
                            .replace("{step}", number.format(step + 1))
                            .replace("{string}", number.format(string + 1))}
                          tabIndex={selected ? 0 : -1}
                          type="text"
                          inputMode="numeric"
                          enterKeyHint="next"
                          autoComplete="off"
                          maxLength={2}
                          value={fret ?? ""}
                          className={cn(
                            "relative h-8 w-full max-w-9 rounded-sm px-0.5 text-center font-mono text-base font-semibold outline-none hover:bg-accent focus:bg-background focus:ring-2 focus:ring-ring sm:text-sm",
                            fret !== null && "max-w-6 bg-background",
                            selected &&
                              "bg-accent ring-1 ring-ring/60 ring-inset"
                          )}
                          onFocus={(event) => {
                            select(cell)
                            event.currentTarget.select()
                          }}
                          onChange={(event) =>
                            fretInput(event.currentTarget.value, cell)
                          }
                          onKeyDown={(event) => onKey(event, cell)}
                        />
                      </label>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
