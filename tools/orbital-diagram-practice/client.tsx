import { useId, useState } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import {
  Check,
  ChevronDown,
  Eraser,
  Eye,
  EyeOff,
  RefreshCcw,
} from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"

import {
  assess,
  cycleOrbital,
  emptyDiagram,
  formatConfiguration,
  groundState,
  nextChallenge,
  subshells,
  symbols,
  totalElectrons,
} from "./core/diagram"
import type English from "./messages/en.json"

type Messages = Omit<typeof English, "article">
type Props = { lang: string; names: string[]; messages: Messages }

const arrows = ["", "↑", "↑↓"]
const boxClass =
  "flex size-10 shrink-0 items-center justify-center rounded-md border font-mono text-xl leading-none min-[380px]:size-11"

// Keep a Latin subshell label together in right-to-left sentences.
const isolate = (text: string) => `\u2066${text}\u2069`

export default function Client({ lang, names, messages: m }: Props) {
  const [element, setElement] = useState(7)
  const [attempt, setAttempt] = useState(emptyDiagram)
  const [checked, setChecked] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const selectId = useId()
  const hintId = useId()
  const diagramId = useId()
  const number = new Intl.NumberFormat(lang)
  const answer = groundState(element)
  const diagram = revealed ? answer : attempt
  const placed = totalElectrons(diagram)
  const feedback = checked && !revealed ? assess(attempt, answer) : null
  let feedbackText = ""
  if (feedback?.kind === "correct") feedbackText = m.correct
  if (feedback?.kind === "count") {
    feedbackText = m.countHint.replace("{count}", number.format(element))
  }
  if (feedback?.kind === "subshell" || feedback?.kind === "pairing") {
    const hint = feedback.kind === "subshell" ? m.subshellHint : m.pairingHint
    feedbackText = hint.replace("{subshell}", isolate(feedback.subshell))
  }

  function clear() {
    setAttempt(emptyDiagram())
    setChecked(false)
  }

  function changeElement(value: number) {
    setElement(value)
    setRevealed(false)
    clear()
  }

  return (
    <div className="overflow-hidden rounded-xl border bg-background">
      <div className="flex flex-wrap items-end gap-3 border-b p-3 sm:px-5">
        <div className="min-w-0 flex-1 basis-36 sm:max-w-md">
          <label
            htmlFor={selectId}
            className="mb-1.5 block text-sm font-medium"
          >
            {m.element}
          </label>
          <div className="relative">
            <select
              id={selectId}
              value={element}
              onChange={(event) =>
                changeElement(Number(event.currentTarget.value))
              }
              className="h-9 w-full appearance-none rounded-md border border-input bg-background ps-3 pe-8 text-sm capitalize shadow-xs outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              {symbols.map((symbol, index) => (
                <option key={symbol} value={index + 1}>
                  {`${number.format(index + 1)} · ${names[index]} (${isolate(symbol)})`}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute inset-e-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            />
          </div>
        </div>
        <Button
          type="button"
          variant="outline"
          onClick={() => changeElement(nextChallenge(element))}
        >
          <RefreshCcw aria-hidden="true" />
          {m.newChallenge}
        </Button>
      </div>

      <div className="grid gap-3 p-3 sm:gap-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <bdi className="grid size-11 shrink-0 place-items-center rounded-lg border bg-muted font-mono text-xl font-semibold">
              {symbols[element - 1]}
            </bdi>
            <h2 className="text-lg font-semibold wrap-anywhere first-letter:uppercase">
              {names[element - 1]}
            </h2>
          </div>
          <p className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            {m.placed}
            <bdi
              dir="ltr"
              className="rounded-md bg-muted px-2 py-1 font-medium text-foreground tabular-nums"
            >
              {number.format(placed)} / {number.format(element)}
            </bdi>
          </p>
        </div>

        {!revealed && (
          <p id={hintId} className="text-sm text-muted-foreground">
            {m.hint}
          </p>
        )}
        <div
          id={diagramId}
          aria-describedby={revealed ? undefined : hintId}
          className="grid grid-cols-[minmax(0,1fr)_auto] gap-2 rounded-lg border bg-muted/25 p-2 sm:p-3 lg:grid-flow-col lg:grid-cols-2 lg:grid-rows-4 lg:gap-x-4"
        >
          {subshells.map(({ name }, row) => (
            <div
              className={cn(
                "flex items-center gap-1.5 min-[380px]:gap-2",
                (name === "3d" || name === "4p") && "col-span-2 lg:col-span-1"
              )}
              key={name}
            >
              <bdi
                dir="ltr"
                className="w-6 shrink-0 text-center font-mono text-sm font-semibold text-muted-foreground"
              >
                {name}
              </bdi>
              <div dir="ltr" className="flex gap-1 min-[380px]:gap-1.5">
                {diagram[row]!.map((occupancy, column) => {
                  const label = m.orbitalLabel
                    .replace("{subshell}", isolate(name))
                    .replace("{index}", number.format(column + 1))
                    .replace("{count}", number.format(occupancy))
                  const classes = cn(
                    boxClass,
                    occupancy > 0
                      ? "border-primary/45 bg-primary/10 text-foreground"
                      : "border-input bg-background"
                  )
                  const content = (
                    <span aria-hidden="true">{arrows[occupancy]}</span>
                  )
                  return revealed ? (
                    <span
                      role="img"
                      aria-label={label}
                      className={classes}
                      key={column}
                    >
                      {content}
                    </span>
                  ) : (
                    <button
                      type="button"
                      aria-label={label}
                      className={cn(
                        classes,
                        "cursor-pointer hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      )}
                      key={column}
                      onClick={() => {
                        setAttempt((current) =>
                          cycleOrbital(current, row, column)
                        )
                        setChecked(false)
                      }}
                    >
                      {content}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        {revealed && (
          <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm">
            <span className="text-muted-foreground">{m.configuration}</span>
            <bdi dir="ltr" className="font-mono font-semibold">
              {formatConfiguration(answer)}
            </bdi>
          </p>
        )}

        <div className="flex flex-wrap gap-2">
          {!revealed && (
            <>
              <Button type="button" onClick={() => setChecked(true)}>
                <Check aria-hidden="true" />
                {m.check}
              </Button>
              <Button
                type="button"
                variant="outline"
                disabled={placed === 0}
                onClick={clear}
              >
                <Eraser aria-hidden="true" />
                {m.clear}
              </Button>
            </>
          )}
          <Button
            type="button"
            variant={revealed ? "outline" : "ghost"}
            aria-expanded={revealed}
            aria-controls={diagramId}
            onClick={() => setRevealed(!revealed)}
          >
            {revealed ? (
              <EyeOff aria-hidden="true" />
            ) : (
              <Eye aria-hidden="true" />
            )}
            {revealed ? m.back : m.showAnswer}
          </Button>
        </div>
        <div
          role="status"
          className={
            feedback
              ? "rounded-lg border bg-muted/35 px-3 py-2 text-sm"
              : "sr-only"
          }
        >
          {feedbackText}
        </div>
      </div>
    </div>
  )
}
