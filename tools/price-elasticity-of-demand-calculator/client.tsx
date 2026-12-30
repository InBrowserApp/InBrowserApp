/// <reference lib="es2023.intl" />
import { useId, useEffect, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Input } from "@workspace/ui/components/ui/input"
import { Button } from "@workspace/ui/components/ui/button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, empty, type Inputs } from "./core/elasticity"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const example = { p1: "10", q1: "100", p2: "12", q2: "80" }
const metrics = [
  "elasticity",
  "price",
  "quantity",
  "r1",
  "r2",
  "difference",
] as const
export default function PriceElasticityCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState(empty)
  const { errors, result, classification, issue } = calculate(input, lang)
  const blank = Object.values(input).every((value) => !value.trim())
  const same = result?.elasticity.gt(0)
  const rows = metrics.map((key) => {
    const n = result?.[key]
    if (!n) return { key, text: "" }
    const percent = key === "price" || key === "quantity"
    const money = key === "r1" || key === "r2" || key === "difference"
    const near =
      key === "elasticity" && classification !== "unit" && n.abs().toSD(8).eq(1)
    const precision = money || near ? 21 : 8
    const format = new Intl.NumberFormat(lang, {
      style: percent ? "percent" : "decimal",
      signDisplay: percent || key === "difference" ? "exceptZero" : "auto",
      notation: n.e < -5 || n.e >= 15 ? "scientific" : "standard",
      maximumSignificantDigits: precision,
    })
    const approx =
      (money && n.sd() > precision) || (near && n.abs().toSD(precision).eq(1))
    return {
      key,
      text: (approx ? "≈ " : "") + format.format(n.toFixed() as `${number}`),
    }
  })
  const copy = result
    ? [
        ...rows.map(
          ({ key, text }) =>
            m[key] +
            "\t" +
            (lang === "ar" || lang === "he" ? "\u2066" + text + "\u2069" : text)
        ),
        m[classification],
        ...(same ? [m.same] : []),
      ].join("\n")
    : ""
  function reset(values: Inputs) {
    setInput(values)
    document.getElementById(id + "p1")?.focus()
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <div className="grid min-w-0 grid-cols-2 gap-3">
          {(Object.keys(empty) as (keyof Inputs)[]).map((key) => {
            const error = errors[key]
            return (
              <div
                key={key}
                className="row-span-2 grid min-w-0 grid-rows-subgrid gap-1.5"
              >
                <label
                  htmlFor={id + key}
                  className="self-end text-sm font-medium"
                >
                  {m[key]}
                </label>
                <div>
                  <Input
                    id={id + key}
                    required
                    value={input[key]}
                    autoComplete="off"
                    dir="ltr"
                    inputMode="decimal"
                    className="h-11 tabular-nums md:text-base"
                    aria-invalid={!!error}
                    aria-describedby={error ? id + key + "error" : undefined}
                    onChange={(ev) =>
                      setInput({
                        ...input,
                        [key]: ev.target.value.replace(
                          /\p{Bidi_Control}/gu,
                          ""
                        ),
                      })
                    }
                  />
                  {error && (
                    <p
                      role="alert"
                      className="mt-1 text-sm text-destructive"
                      id={id + key + "error"}
                    >
                      {m[error]}
                    </p>
                  )}
                </div>
              </div>
            )
          })}
        </div>
        {issue && (
          <p role="alert" className="text-sm text-destructive">
            {m[issue]}
          </p>
        )}
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            className={action}
            variant="outline"
            disabled={!blank}
            onClick={() => reset(example)}
          >
            <BookOpen />
            {m.example}
          </Button>
          <Button
            size="sm"
            className={action}
            variant="ghost"
            disabled={blank}
            onClick={() => reset(empty)}
          >
            <Eraser />
            {m.clear}
          </Button>
        </div>
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <dl className="grid min-w-0 gap-3 tabular-nums">
          {rows.map(({ key, text }) => (
            <div
              key={key}
              aria-live={key === "elasticity" ? "polite" : undefined}
              aria-atomic="true"
              className="flex flex-wrap items-center justify-between gap-2 border-b pb-3"
            >
              <dt className="text-sm font-medium">{m[key]}</dt>
              <dd
                className={
                  key === "elasticity"
                    ? "text-2xl font-semibold"
                    : "text-lg font-medium"
                }
              >
                <bdi
                  dir="ltr"
                  className={
                    text.length > 16
                      ? "text-sm tracking-tight lg:text-base"
                      : undefined
                  }
                >
                  {text || "—"}
                </bdi>
                {key === "elasticity" && result && (
                  <span className="block text-sm text-muted-foreground">
                    {m[classification]}
                  </span>
                )}
              </dd>
            </div>
          ))}
        </dl>
        {same && <p className="text-sm text-muted-foreground">{m.same}</p>}
        {!result && !issue && !Object.keys(errors).length && (
          <p className="text-sm text-muted-foreground">{m.empty}</p>
        )}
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
