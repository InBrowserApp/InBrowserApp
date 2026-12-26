import { useEffect, useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { RotateCcw } from "@workspace/ui/icons"
import { calculate, example, nutrients, type Measure } from "./core/amounts"
import { Results } from "./results"
import type english from "./messages/en.json"

export type Messages = typeof english
const card =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const alert = "text-sm text-red-700 dark:text-red-400"
const field = "h-11 px-2 tabular-nums md:text-base"
const clean = (text: string) => text.replace(/\p{Bidi_Control}/gu, "")

export default function FertilizerCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState(example)
  const { invalid, missing, sum, measurement, result } = calculate(input, lang)
  const gradeError = invalid.some((key) => nutrients.some((n) => n === key))
    ? m.percentage
    : sum
      ? m.sum
      : missing
        ? m.missing
        : undefined
  function pair(key: Measure) {
    const { values, approximate } = measurement(key)
    const name = m[key] + (key === "target" ? " (" + input.basis + ")" : "")
    return (
      <div role="group" aria-label={name} className="grid gap-1.5">
        <span className="text-sm font-medium">{name}</span>
        <div className="relative grid min-w-0 grid-cols-2 gap-5">
          {approximate && (
            <span className="absolute bottom-0 left-1/2 flex h-11 -translate-x-1/2 items-center text-muted-foreground">
              ≈
            </span>
          )}
          {values.map(({ unit, text, us }) => {
            const bad = invalid.includes(key) && us === input[key].us
            return (
              <label
                key={unit}
                className="grid min-w-0 gap-1 text-sm text-muted-foreground"
              >
                <bdi dir="ltr">{unit}</bdi>
                <Input
                  value={text}
                  dir="ltr"
                  aria-label={name + " (" + unit + ")"}
                  className={field + " text-foreground"}
                  aria-invalid={bad}
                  aria-describedby={id + (bad ? key : "hint")}
                  inputMode="decimal"
                  autoComplete="off"
                  onFocus={(e) => e.currentTarget.select()}
                  onChange={(e) =>
                    setInput({
                      ...input,
                      [key]: { text: clean(e.target.value), us },
                    })
                  }
                />
              </label>
            )
          })}
        </div>
        {invalid.includes(key) && (
          <p role="alert" className={alert} id={id + key}>
            {m.positive}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[1fr_1.25fr]">
      <fieldset disabled={!ready} className={card}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.title}</h2>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto min-h-10 max-w-full whitespace-normal"
            onClick={() => setInput(example)}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        {pair("area")}
        <div role="group" aria-label={m.grade} className="grid gap-1.5">
          <span className="text-sm font-medium">{m.grade}</span>
          <div dir="ltr" className="grid grid-cols-3 gap-2">
            {nutrients.map((n) => {
              const bad =
                invalid.includes(n) || sum || (missing && n === input.basis)
              return (
                <label
                  key={n}
                  className="grid min-w-0 gap-1 text-sm text-muted-foreground"
                >
                  {n} (%)
                  <Input
                    className={field + " text-foreground"}
                    autoComplete="off"
                    inputMode="decimal"
                    value={input.grade[n]}
                    aria-invalid={bad}
                    aria-describedby={bad ? id + "grade" : undefined}
                    onChange={(e) =>
                      setInput({
                        ...input,
                        grade: { ...input.grade, [n]: clean(e.target.value) },
                      })
                    }
                  />
                </label>
              )
            })}
          </div>
          {gradeError && (
            <p id={id + "grade"} className={alert} role="alert">
              {gradeError}
            </p>
          )}
        </div>
        <div role="radiogroup" aria-label={m.basis} className="grid gap-2">
          <span className="text-sm font-medium">{m.basis}</span>
          <div dir="ltr" className="grid grid-cols-3 gap-2">
            {nutrients.map((n) => (
              <label
                key={n}
                className="flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-1 text-sm has-checked:border-primary has-checked:bg-muted"
              >
                <input
                  type="radio"
                  name={id}
                  checked={input.basis === n}
                  className="accent-primary"
                  onChange={() => setInput({ ...input, basis: n })}
                />
                {n}
              </label>
            ))}
          </div>
        </div>
        {pair("target")}
        {pair("bag")}
      </fieldset>
      <section className={card}>
        {result ? (
          <Results result={result} m={m} input={input} ready={ready} />
        ) : (
          <p role="status" className="text-sm text-muted-foreground">
            {m.empty}
          </p>
        )}
      </section>
    </div>
  )
}
