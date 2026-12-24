import { useState, useId, useEffect, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { parse, count, calculate } from "./core/sequence"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = ["3", "2", "10"]
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const card = "grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"

export default function SequenceCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [values, setValues] = useState(example)
  const [geo, setGeo] = useState(false)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const firstInput = useRef<HTMLInputElement>(null)
  const hint = useId()
  const first = parse(values[0]!, lang),
    step = parse(values[1]!, lang),
    n = count(values[2]!, lang)
  const empty = values.every((v) => !v.trim())
  const result =
    first &&
    first !== "invalid" &&
    step &&
    step !== "invalid" &&
    n &&
    n !== "invalid"
      ? calculate(first, step, n, geo)
      : undefined
  const invalid = first === "invalid" || step === "invalid"
  const isolate = (text: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + text + "\u2069" : text
  const fields = [
    [m.first, "a₁", first],
    [geo ? m.ratio : m.difference, geo ? "r" : "d", step],
    [m.count, "n", n],
  ] as const
  const copy = result
    ? [
        `${geo ? m.geometric : m.arithmetic} ${isolate(`(n = ${n})`)}`,
        isolate(`a(n) = ${result.term}`),
        isolate(`S(n) = ${result.sum}`),
        isolate(result.preview),
      ].join("\n")
    : ""
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2"
    >
      <div className={card}>
        <div
          role="group"
          aria-label={m.type}
          className="flex flex-wrap gap-1 rounded-lg bg-muted p-1"
        >
          {[false, true].map((g) => (
            <Button
              key={String(g)}
              variant={g === geo ? "default" : "ghost"}
              aria-pressed={geo === g}
              className={action + " flex-auto"}
              onClick={() => setGeo(g)}
            >
              {g ? m.geometric : m.arithmetic}
            </Button>
          ))}
        </div>
        <p id={hint} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        {fields.map(([label, symbol, val], i) => (
          <label key={i} className="grid gap-1.5 text-sm font-medium">
            <span>
              {label}{" "}
              <bdi dir="ltr" className="text-muted-foreground">
                {symbol}
                {i === 2 ? " (1–1000)" : ""}
              </bdi>
            </span>
            <Input
              dir="ltr"
              ref={i === 0 ? firstInput : undefined}
              className="h-11 font-mono md:text-base"
              autoComplete="off"
              spellCheck={false}
              inputMode={i === 2 ? "numeric" : "text"}
              value={values[i]}
              aria-invalid={val === "invalid"}
              aria-describedby={
                i === 2
                  ? n === "invalid"
                    ? hint + "-range"
                    : undefined
                  : val === "invalid"
                    ? hint + "-error"
                    : hint
              }
              onChange={(e) =>
                setValues(
                  values.map((v, j) =>
                    i === j
                      ? e.target.value.replace(/\p{Bidi_Control}/gu, "")
                      : v
                  )
                )
              }
            />
          </label>
        ))}
        {invalid && (
          <p
            role="alert"
            id={hint + "-error"}
            className="text-sm text-destructive"
          >
            {m.invalid}
          </p>
        )}
        {n === "invalid" && (
          <p
            role="alert"
            id={hint + "-range"}
            className="text-sm text-destructive"
          >
            {m.range}
          </p>
        )}
        <Button
          variant="outline"
          className={action + " justify-self-start"}
          onClick={() => {
            setValues(empty ? example : example.map(() => ""))
            firstInput.current?.focus()
          }}
        >
          {empty ? <BookOpen /> : <Eraser />}
          {empty ? m.example : m.clear}
        </Button>
      </div>
      <section className={card}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.results}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready || !result}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={action}
          />
        </div>
        {result ? (
          <>
            <dl aria-live="polite" className="grid divide-y">
              {(
                [
                  [m.term, "a", result.term, result.termFormula],
                  [m.sum, "S", result.sum, result.sumFormula],
                ] as const
              ).map(([label, symbol, value, formula]) => (
                <div key={symbol} className="grid gap-1 py-3 first:pt-0">
                  <dt className="text-sm text-muted-foreground">
                    {label}{" "}
                    <bdi dir="ltr">
                      {symbol}
                      <sub>{n}</sub>
                    </bdi>
                  </dt>
                  <dd
                    dir="ltr"
                    className="text-start text-2xl font-semibold tabular-nums"
                  >
                    {value}
                  </dd>
                  <dd dir="ltr" className="text-sm text-muted-foreground">
                    {formula}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="grid gap-2 rounded-lg bg-muted/60 p-4">
              <h3 className="text-sm font-medium">{m.preview}</h3>
              <p dir="ltr" className="font-mono">
                {result.preview}
              </p>
            </div>
          </>
        ) : result === null ? (
          <p role="alert" className="text-sm text-destructive">
            {m.large}
          </p>
        ) : (
          !invalid &&
          n !== "invalid" && (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )
        )}
      </section>
    </fieldset>
  )
}
