import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, fields, type Inputs } from "./core/coast"
import type english from "./messages/en.json"
export type Messages = typeof english

const initial: Inputs = {
  spending: "",
  years: "",
  saved: "",
  deposit: "",
  rate: "5",
  withdrawal: "4",
}
const example: Inputs = {
  spending: "3000",
  years: "20",
  saved: "300000",
  deposit: "1000",
  rate: "5",
  withdrawal: "4",
}

function duration(months: number, lang: string) {
  const unit = (value: number, unit: string) =>
    new Intl.NumberFormat(lang, {
      style: "unit",
      unit,
      unitDisplay: "long",
    }).format(value)
  const years = Math.floor(months / 12)
  const rest = months % 12
  const parts = []
  if (years) parts.push(unit(years, "year"))
  if (rest) parts.push(unit(rest, "month"))
  return new Intl.ListFormat(lang, { type: "unit" }).format(parts)
}

export default function CoastFireCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [input, setInput] = useState(initial)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const { errors, result } = calculate(input, lang)
  const time = result
    ? typeof result.months === "number"
      ? duration(result.months, lang)
      : m[result.months]
    : ""
  const rows: [string, string][] = result
    ? [
        [m.coast, result.coast],
        [m.gap, result.gap],
        [m.target, result.target],
        [m.projected, result.projected],
        [m.full, result.full],
      ]
    : []
  const isolate = (value: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value
  const copy = result
    ? [
        m.time + " — " + time,
        ...rows.map(([label, value]) => label + " — " + isolate(value)),
        ...fields.map(
          (key) =>
            m[key] +
            " — " +
            isolate(input[key].replace(/\p{Bidi_Control}/gu, "").trim())
        ),
        m.note,
      ].join("\n")
    : ""
  function reset(next: Inputs) {
    setInput(next)
    first.current!.focus()
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <div className="grid min-w-0 grid-cols-2 gap-x-3 gap-y-2">
          {fields.map((key) => {
            const error = errors[key]
            return (
              <div
                key={key}
                className="row-span-3 grid min-w-0 grid-rows-subgrid"
              >
                <label
                  htmlFor={id + key}
                  className="self-end text-sm font-medium"
                >
                  {m[key]}
                </label>
                <Input
                  name={key}
                  id={id + key}
                  ref={key === "spending" ? first : undefined}
                  dir="ltr"
                  autoComplete="off"
                  inputMode={
                    key === "rate"
                      ? "text"
                      : key === "years"
                        ? "numeric"
                        : "decimal"
                  }
                  value={input[key]}
                  className="h-11 min-w-0 text-base tabular-nums"
                  aria-invalid={!!error}
                  aria-describedby={error ? id + key + "error" : undefined}
                  onChange={(e) =>
                    setInput({ ...input, [key]: e.target.value })
                  }
                />
                {error && (
                  <p
                    role="alert"
                    id={id + key + "error"}
                    className="text-sm text-destructive"
                  >
                    {m[error]}
                  </p>
                )}
              </div>
            )
          })}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant="secondary"
            className="h-auto min-h-10 max-w-full whitespace-normal"
            onClick={() => reset(example)}
          >
            <BookOpen />
            {m.example}
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="h-auto min-h-10 max-w-full whitespace-normal"
            onClick={() => reset(initial)}
          >
            <Eraser />
            {m.clear}
          </Button>
        </div>
      </fieldset>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div aria-live="polite">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-medium">{m.time}</h2>
            <ToolCopyButton
              key={copy}
              value={copy}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
              className="min-h-10 max-w-full whitespace-normal"
            />
          </div>
          {result ? (
            <>
              <p className="mt-3 text-2xl font-semibold tabular-nums">{time}</p>
              <dl className="mt-2 divide-y">
                {rows.map(([label, value]) => (
                  <div
                    key={label}
                    className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3"
                  >
                    <dt className="text-sm">{label}</dt>
                    <dd
                      className="min-w-0 font-semibold tabular-nums"
                      dir="ltr"
                    >
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <p className="mt-3 text-sm text-muted-foreground">
              {Object.keys(errors).length ? "—" : m.empty}
            </p>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </section>
    </div>
  )
}
