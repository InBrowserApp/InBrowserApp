import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  investment,
  funds,
  type Field,
  type InputValues,
} from "./core/fees"
import type english from "./messages/en.json"
export type Messages = typeof english
const blank: InputValues = {
  initial: "",
  monthly: "",
  rate: "",
  years: "",
  a: "",
  b: "",
}
const rows = ["ending", "paid", "impact"] as const
const shared = ["contributed", "baseline"] as const

export default function ExpenseRatioCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const example = {
    initial: "10000",
    monthly: "200",
    rate: "7",
    years: "20",
    a: (0.05).toLocaleString(lang),
    b: "1",
  }
  const [input, setInput] = useState<InputValues>(example)
  const empty = Object.values(input).every((v) => !v.trim())
  const { errors, result } = calculate(input, lang)
  const isolate = (value: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value
  const headline = result?.higher
    ? m.higher
        .replace("{fund}", m[result.higher])
        .replace("{value}", isolate(result.gap))
    : m.equal
  const copy = result
    ? [
        m.gap + " · " + headline,
        ...shared.map((key) => m[key] + " · " + isolate(result[key])),
        ...investment.map((key) => m[key] + " · " + isolate(input[key].trim())),
        ...funds.map((key) =>
          [
            m[key] + " · " + isolate(result[key].ratio),
            ...rows.map((row) => m[row] + " · " + isolate(result[key][row])),
          ].join("\n")
        ),
        m.note,
      ].join("\n")
    : ""
  function field(key: Field) {
    const error = errors[key]
    return (
      <div
        key={key}
        className="row-span-3 grid min-w-0 grid-rows-subgrid gap-1.5"
      >
        <Label className="leading-snug" htmlFor={id + key}>
          {m[key]}
        </Label>
        <Input
          ref={key === "initial" ? first : undefined}
          id={id + key}
          autoComplete="off"
          dir="ltr"
          inputMode={
            key === "years" ? "numeric" : key === "rate" ? "text" : "decimal"
          }
          className="h-11 tabular-nums md:text-base"
          aria-invalid={!!error}
          aria-describedby={
            [
              (key === "a" || key === "b") && id + "hint",
              error && id + key + "error",
            ]
              .filter(Boolean)
              .join(" ") || undefined
          }
          value={input[key]}
          onChange={(e) =>
            setInput({
              ...input,
              [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
            })
          }
        />
        {error && (
          <p
            id={id + key + "error"}
            className="text-sm text-destructive"
            role="alert"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.plan}</h2>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto min-h-11 max-w-full whitespace-normal"
            onClick={() => {
              setInput(empty ? example : blank)
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {investment.map(field)}
        </div>
        <fieldset className="grid min-w-0 gap-2 border-t pt-3">
          <legend className="pe-2 text-sm font-medium">{m.fees}</legend>
          <div className="grid grid-cols-2 gap-3">{funds.map(field)}</div>
        </fieldset>
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
      </fieldset>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.results}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready || !result}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-11 max-w-full whitespace-normal"
          />
        </div>
        {result ? (
          <>
            <output className="grid gap-1 rounded-lg bg-muted p-4">
              <span className="text-sm text-muted-foreground">{m.gap}</span>
              <span className="text-xl font-semibold tabular-nums">
                {headline}
              </span>
            </output>
            <dl className="grid gap-2">
              {shared.map((key) => (
                <div
                  key={key}
                  className="flex flex-wrap items-center justify-between gap-2 text-sm"
                >
                  <dt>{m[key]}</dt>
                  <dd className="font-medium tabular-nums">
                    <bdi dir="ltr">{result[key]}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
            <div className="grid min-w-0 grid-cols-[repeat(auto-fit,minmax(min(100%,11rem),1fr))] gap-4">
              {funds.map((key) => (
                <section key={key} className="grid min-w-0 gap-3 border-t pt-3">
                  <h3 className="flex flex-wrap items-baseline gap-2 font-semibold">
                    {m[key]}
                    <bdi
                      dir="ltr"
                      className="text-sm font-medium text-muted-foreground"
                    >
                      {result[key].ratio}
                    </bdi>
                  </h3>
                  <dl className="grid content-start gap-2">
                    {rows.map((row) => (
                      <div key={row}>
                        <dt className="text-sm text-muted-foreground">
                          {m[row]}
                        </dt>
                        <dd className="font-medium tabular-nums">
                          <bdi dir="ltr">{result[key][row]}</bdi>
                        </dd>
                      </div>
                    ))}
                  </dl>
                </section>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">{m.note}</p>
          </>
        ) : Object.keys(errors).length === 0 ? (
          <p className="text-sm text-muted-foreground">{m.empty}</p>
        ) : null}
      </section>
    </div>
  )
}
