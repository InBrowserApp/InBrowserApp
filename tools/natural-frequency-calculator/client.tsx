import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  blank,
  example,
  initial,
  units,
  targets,
  format,
  parse,
  factor,
  type Values,
  type Target,
  type Field,
  type Given,
} from "./core/frequency"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const selectClass =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
export default function NaturalFrequencyCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [target, setTarget] = useState<Target>("frequency")
  const [given, setGiven] = useState<Given>("frequency")
  const [input, setInput] = useState<Values>(example)
  const [selected, setSelected] = useState(initial)
  const { result, fields, errors } = calculate(
    target,
    given,
    input,
    selected,
    lang
  )
  const empty = fields.every((k) => !format(input[k], lang).trim())
  const metrics = [
    target,
    ...(["frequency", "period"] as const).filter((k) => k !== target),
    "angular",
  ] as const
  const labels = { ...selected, angular: "rad/s" }
  const copy = result
    ? (["mass", "stiffness", "frequency", "period", "angular"] as const)
        .map((k) => {
          const text = format(result[k], lang) + " " + labels[k]
          return (
            m[k] +
            " · " +
            (lang === "ar" || lang === "he" ? "\u2066" + text + "\u2069" : text)
          )
        })
        .join("\n")
    : ""

  function unit(k: Field) {
    return (
      <select
        className={selectClass + " w-24 shrink-0"}
        dir="ltr"
        disabled={!ready}
        aria-label={m[k] + " · " + m.unit}
        value={selected[k]}
        onChange={(e) => {
          const next = e.target.value
          const value = parse(input[k], lang)
          if (value)
            setInput({
              ...input,
              [k]: value.times(factor(k, selected[k])).div(factor(k, next)),
            })
          setSelected({ ...selected, [k]: next })
        }}
      >
        {Object.keys(units[k]).map((u) => (
          <option key={u}>{u}</option>
        ))}
      </select>
    )
  }
  function change(next: Target, source: Given) {
    const values: Values = { ...blank, ...result }
    for (const k of fields) values[k] = input[k]
    if (!result && given !== source && !errors[given]) {
      const measured = parse(input[given], lang)
      if (measured)
        values[source] = measured
          .times(factor(given, selected[given]))
          .pow(-1)
          .div(factor(source, selected[source]))
    }
    setInput(values)
    setTarget(next)
    setGiven(source)
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className="grid gap-1.5">
          <Label htmlFor={id}>{m.solve}</Label>
          <select
            id={id}
            className={selectClass}
            value={target}
            onChange={(e) => change(e.target.value as Target, given)}
          >
            {targets.map((k) => (
              <option key={k} value={k}>
                {m[k]}
              </option>
            ))}
          </select>
        </div>
        {fields.map((k, i) => (
          <div className="grid min-w-0 gap-1.5" key={i}>
            {i === 1 && target !== "frequency" ? (
              <select
                className={selectClass}
                value={given}
                aria-label={m.known}
                onChange={(e) => change(target, e.target.value as Given)}
              >
                <option value="frequency">{m.frequency}</option>
                <option value="period">{m.period}</option>
              </select>
            ) : (
              <Label htmlFor={id + i}>{m[k]}</Label>
            )}
            <div className="flex min-w-0 items-center gap-2">
              <Input
                id={id + i}
                dir="ltr"
                inputMode="decimal"
                aria-label={m[k]}
                autoComplete="off"
                className="h-11 min-w-0 flex-1 tabular-nums md:text-base"
                aria-invalid={!!errors[k]}
                aria-describedby={
                  id + k + "unit" + (errors[k] ? " " + id + k : "")
                }
                value={format(input[k], lang)}
                onChange={(e) =>
                  setInput({
                    ...input,
                    [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                  })
                }
              />
              <span hidden id={id + k + "unit"}>
                {selected[k]}
              </span>
              {unit(k)}
            </div>
            {errors[k] && (
              <p id={id + k} role="alert" className="text-sm text-destructive">
                {m[errors[k]]}
              </p>
            )}
          </div>
        ))}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <div className="flex flex-wrap gap-2">
          <Button
            className={action}
            variant="outline"
            disabled={!empty}
            onClick={() => {
              setTarget("frequency")
              setGiven("frequency")
              setSelected(initial)
              setInput(example)
              document.getElementById(id + "0")?.focus()
            }}
          >
            <BookOpen />
            {m.example}
          </Button>
          <Button
            className={action}
            variant="ghost"
            disabled={empty}
            onClick={() => {
              setInput(blank)
              document.getElementById(id + "0")?.focus()
            }}
          >
            <Eraser />
            {m.clear}
          </Button>
        </div>
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <div role="status" className="grid min-w-0 gap-4 tabular-nums">
          <dl className="grid min-w-0 gap-3">
            {metrics.map((k) => (
              <div
                className="flex flex-wrap items-center justify-between gap-2 border-b pb-3"
                key={k}
              >
                <dt className="text-sm font-medium">{m[k]}</dt>
                <dd className="flex flex-wrap items-center gap-2">
                  <bdi
                    dir="ltr"
                    className={
                      k === target
                        ? "text-2xl font-semibold"
                        : "text-lg font-medium"
                    }
                  >
                    {result
                      ? format(result[k], lang) +
                        (k === target ? "" : " " + labels[k])
                      : "—"}
                  </bdi>
                  {k === target && unit(k)}
                </dd>
              </div>
            ))}
          </dl>
          {!result && !Object.keys(errors).length && (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
        <ToolCopyButton
          key={copy}
          className={action + " justify-self-start"}
          value={copy}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </section>
    </div>
  )
}
