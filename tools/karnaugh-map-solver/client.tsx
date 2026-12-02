import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Eraser, Lightbulb, Undo2 } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"
import { useId, useState } from "react"

import { KarnaughMap, TruthTable } from "./components/views"
import {
  blankTable,
  exampleTable,
  minimize,
  nextCell,
  variableCounts,
} from "./core/karnaugh"
import type { Cell, Form, Variables } from "./core/karnaugh"
import type english from "./messages/en.json"

type Messages = typeof english

const radioClass =
  "relative inline-flex min-h-9 items-center justify-center rounded-md border px-2.5 text-sm has-focus-visible:ring-2 has-focus-visible:ring-ring has-checked:border-primary has-checked:bg-primary has-checked:text-primary-foreground"
type TableState = { cells: Cell[]; previous: Cell[] | null }
const startingTables: Record<Variables, TableState> = {
  2: { cells: exampleTable(2), previous: null },
  3: { cells: exampleTable(3), previous: null },
  4: { cells: exampleTable(4), previous: null },
}

export default function Client({ messages }: { messages: Messages }) {
  const [variables, setVariables] = useState<Variables>(4)
  const [form, setForm] = useState<Form>("sop")
  const [tables, setTables] = useState(startingTables)
  const [term, setTerm] = useState<string | null>(null)
  const id = useId()
  const { cells, previous } = tables[variables]
  const { expression, groups } = minimize(variables, cells, form)
  const highlighted = groups.find((group) => group.term === term) ?? groups[0]

  function setTable(next: typeof cells) {
    setTables((current) => {
      const previous = current[variables].cells
      if (next.every((value, index) => value === previous[index]))
        return current
      return { ...current, [variables]: { cells: next, previous } }
    })
  }

  function replaceTable(next: typeof cells) {
    setTable(next)
    setTerm(null)
  }

  function undo() {
    if (!previous) return
    setTables((current) => ({
      ...current,
      [variables]: { cells: previous, previous: null },
    }))
    setTerm(null)
  }

  const views = {
    variables,
    cells,
    highlighted: highlighted?.indexes ?? [],
    messages,
    onCycle: (index: number) =>
      setTable(
        cells.map((value, i) => (index === i ? nextCell[value] : value))
      ),
  }

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <section className="min-w-0 rounded-xl border bg-card shadow-sm">
        <div className="flex flex-wrap items-end gap-x-5 gap-y-3 border-b px-3 py-3 sm:px-4">
          <fieldset>
            <legend className="mb-1 text-sm font-medium">
              {messages.variables}
            </legend>
            <div className="flex gap-1.5">
              {variableCounts.map((count) => (
                <label
                  key={count}
                  className={cn(radioClass, "min-w-9 font-mono")}
                >
                  <input
                    type="radio"
                    className="sr-only"
                    name={`${id}-variables`}
                    checked={count === variables}
                    onChange={() => {
                      setVariables(count)
                      setTerm(null)
                    }}
                  />
                  {count}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-1 text-sm font-medium">
              {messages.form}
            </legend>
            <div className="flex gap-1.5">
              {(["sop", "pos"] as const).map((mode) => (
                <label key={mode} className={radioClass} title={messages[mode]}>
                  <input
                    type="radio"
                    className="sr-only"
                    name={`${id}-form`}
                    checked={mode === form}
                    onChange={() => {
                      setForm(mode)
                      setTerm(null)
                    }}
                  />
                  {mode.toUpperCase()}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="ms-auto flex flex-wrap gap-1.5 max-[360px]:grid max-[360px]:w-full max-[360px]:grid-cols-[minmax(0,1fr)_auto_auto]">
            <Button
              type="button"
              variant="outline"
              size="lg"
              className="max-[360px]:px-1.5 max-[360px]:text-xs max-[360px]:whitespace-normal"
              onClick={() => replaceTable(exampleTable(variables))}
            >
              <Lightbulb aria-hidden="true" />
              {messages.example}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="lg"
              className="max-[360px]:px-1.5 max-[360px]:text-xs"
              onClick={() => replaceTable(blankTable(variables))}
            >
              <Eraser aria-hidden="true" />
              {messages.clear}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="lg"
              aria-label={messages.undo}
              title={messages.undo}
              className="max-[360px]:w-9 max-[360px]:px-0"
              onClick={undo}
              disabled={!previous}
            >
              <Undo2 aria-hidden="true" />
              <span className="max-[360px]:sr-only">{messages.undo}</span>
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 px-3 py-3 sm:px-4">
          <div className="min-w-0">
            <h2 className="mb-1 text-sm font-medium text-muted-foreground">
              {messages.result}
            </h2>
            <output
              dir="ltr"
              className="block font-mono text-xl font-semibold wrap-anywhere"
            >
              F = {expression}
            </output>
          </div>
          <ToolCopyButton
            value={expression}
            copyLabel={messages.copy}
            copiedLabel={messages.copied}
            failedLabel={messages.copyFailed}
            className="max-[360px]:size-8 max-[360px]:px-0 max-[360px]:[&>span]:sr-only"
          />
        </div>

        {!!groups.length && (
          <div className="flex flex-wrap items-center gap-2 border-t px-3 py-2.5 sm:px-4">
            <span className="text-xs font-medium text-muted-foreground">
              {messages.groups}
            </span>
            {groups.map(({ term }) => {
              const active = term === highlighted?.term
              return (
                <Button
                  key={term}
                  type="button"
                  size="sm"
                  variant="outline"
                  aria-pressed={active}
                  aria-label={messages.group.replace("{term}", term)}
                  className={cn(
                    "font-mono",
                    active &&
                      "border-2 border-sky-600/65 bg-sky-500/12 dark:border-sky-400/70 dark:bg-sky-400/12"
                  )}
                  onClick={() => setTerm(term)}
                >
                  <bdi>{term}</bdi>
                </Button>
              )
            })}
            <p aria-live="polite" className="text-xs text-muted-foreground">
              {messages.groupRows} <bdi>{highlighted?.indexes.join(", ")}</bdi>
            </p>
          </div>
        )}
      </section>
      <p className="text-sm text-muted-foreground">{messages.cycle}</p>
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <KarnaughMap {...views} />
        <TruthTable {...views} />
      </div>
    </div>
  )
}

export type { Messages }
