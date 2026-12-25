import { useEffect, useId, useState } from "react"
import { Results } from "./results"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Plus, Trash2 } from "@workspace/ui/icons"
import { layout, type Plan, type Run } from "./core/layout"
import type english from "./messages/en.json"
export type Messages = typeof english

function example(lang: string, unit: string): Plan {
  const metric = unit === "m"
  return {
    max: metric ? (2.5).toLocaleString(lang) : "8",
    closed: false,
    runs: [
      { id: 0, length: metric ? "10" : "35" },
      { id: 1, length: metric ? "6" : "16" },
    ],
  }
}
const action = "min-h-10 h-auto max-w-full whitespace-normal"

export default function FencePostCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [unit, setUnit] = useState<"m" | "ft">("m")
  const [plans, setPlans] = useState(() => ({
    m: example(lang, "m"),
    ft: example(lang, "ft"),
  }))
  const plan = plans[unit]
  const { runs } = plan
  const estimate = layout(plan, lang)
  const { invalid, loopError, result } = estimate
  function update(change: Partial<Plan>) {
    setPlans({ ...plans, [unit]: { ...plan, ...change } })
  }
  function replace(next: Run[], index: number) {
    update({ runs: next })
    requestAnimationFrame(() =>
      document.getElementById(id + next[index]!.id)?.focus()
    )
  }
  const format = new Intl.NumberFormat(lang, { maximumFractionDigits: 4 })
  const num = format.format
  function field(run?: Run, index = 0) {
    const key = run ? String(run.id) : "max"
    const name = id + key
    const hasError = invalid.has(key)
    return (
      <div className="grid min-w-0 flex-1 gap-2">
        <Label className="block leading-snug" htmlFor={name}>
          {run ? m.length + " " + num(index + 1) : m.max}{" "}
          <bdi dir="ltr">({unit})</bdi>
        </Label>
        <Input
          className="h-11 md:text-base"
          id={name}
          dir="ltr"
          autoComplete="off"
          inputMode="decimal"
          value={run ? run.length : plan.max}
          aria-invalid={hasError}
          aria-describedby={hasError ? name + "-error" : undefined}
          onChange={(e) => {
            const value = e.target.value.replace(/\p{Bidi_Control}/gu, "")
            if (run)
              update({
                runs: runs.map((r) =>
                  r === run ? { ...run, length: value } : r
                ),
              })
            else update({ max: value })
          }}
        />
        {hasError && (
          <p
            role="alert"
            id={name + "-error"}
            className="text-sm text-destructive"
          >
            {m.invalid}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-medium">{m.unit}</span>
          <div
            dir="ltr"
            role="group"
            aria-label={m.unit}
            className="flex gap-1 rounded-lg bg-muted p-1"
          >
            {(["m", "ft"] as const).map((u) => (
              <Button
                key={u}
                variant={unit === u ? "default" : "ghost"}
                aria-pressed={unit === u}
                onClick={() => setUnit(u)}
              >
                {u}
              </Button>
            ))}
          </div>
        </div>
        <p className="text-sm text-muted-foreground">{m.separate}</p>
        {field()}
        {runs.map((run, i) => (
          <div className="flex items-start gap-1" key={run.id}>
            {field(run, i)}
            {runs.length > 1 && (
              <Button
                className="mt-7 size-11"
                variant="ghost"
                size="icon"
                aria-label={m.remove + " " + num(i + 1)}
                onClick={() =>
                  replace(
                    runs.filter((r) => r !== run),
                    Math.min(i, runs.length - 2)
                  )
                }
              >
                <Trash2 aria-hidden />
              </Button>
            )}
          </div>
        ))}
        <Button
          className={action}
          variant="outline"
          onClick={() =>
            replace(
              [...runs, { id: runs.at(-1)!.id + 1, length: "" }],
              runs.length
            )
          }
        >
          <Plus aria-hidden />
          {m.add}
        </Button>
        <Label className="min-h-8 cursor-pointer leading-snug">
          <input
            type="checkbox"
            aria-describedby={id + "-loop"}
            aria-invalid={!!loopError}
            className="size-4 shrink-0 accent-primary"
            checked={plan.closed}
            onChange={(e) => update({ closed: e.target.checked })}
          />
          {m.closed}
        </Label>
        <p
          id={id + "-loop"}
          aria-live="polite"
          className={
            loopError
              ? "text-sm text-destructive"
              : "text-sm text-muted-foreground"
          }
        >
          {loopError ? m.loop : m.hint}
        </p>
        <div className="flex flex-wrap gap-2 border-t pt-4">
          <Button
            className={action}
            variant="outline"
            onClick={() => update(example(lang, unit))}
          >
            {m.example}
          </Button>
          <Button
            className={action}
            variant="ghost"
            onClick={() =>
              update({ closed: false, max: "", runs: [{ id: 0, length: "" }] })
            }
          >
            {m.clear}
          </Button>
        </div>
      </fieldset>
      {!loopError && (
        <Results
          messages={m}
          num={num}
          unit={unit}
          ready={ready}
          result={result}
        />
      )}
    </div>
  )
}
