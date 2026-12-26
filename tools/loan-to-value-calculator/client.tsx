import { useEffect, useId, useState, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, fields, type Values } from "./core/ltv"
import type english from "./messages/en.json"

export type Messages = typeof english
const example: Values = {
  value: "400000",
  first: "300000",
  other: "30000",
  target: "80",
}
const blank: Values = { value: "", first: "", other: "", target: "" }
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const summary = ["ltv", "cltv"] as const

export default function LoanToValueCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const firstInput = useRef<HTMLInputElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState(example)
  const empty = fields.every((k) => !input[k].trim())
  const { errors, result } = calculate(input, lang)
  const invalid = Object.keys(errors).length > 0
  const iso = (text: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + text + "\u2069" : text
  const details: [string, string][] = []
  const comparison = result?.comparison
  if (result) details.push([m.total, result.total], [m.equity, result.equity])
  if (comparison) {
    details.push([
      m.ceiling + " · " + iso(comparison.target),
      comparison.ceiling,
    ])
    if (comparison.adjustment !== "met")
      details.push([m[comparison.adjustment], comparison.amount])
  }
  const met = comparison?.adjustment === "met"
  const copy =
    result && !invalid
      ? [
          ...summary.map((k) => m[k] + " · " + iso(result[k])),
          ...details.map(([k, v]) => k + " · " + iso(v)),
          ...(met ? [m.met] : []),
        ].join("\n")
      : ""
  function row(label: string, value: string) {
    return (
      <div
        key={label}
        className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t py-3"
      >
        <dt className="text-sm text-muted-foreground">{label}</dt>
        <dd dir="ltr" className="font-medium">
          {value}
        </dd>
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        {fields.map((k) => {
          const error = errors[k]
          return (
            <div className="grid min-w-0 gap-2" key={k}>
              <Label htmlFor={id + k} className="leading-snug">
                {m[k]}
              </Label>
              <Input
                ref={k === "value" ? firstInput : undefined}
                id={id + k}
                className="h-11 tabular-nums md:text-base"
                dir="ltr"
                inputMode="decimal"
                autoComplete="off"
                placeholder={k === "other" ? "0" : undefined}
                value={input[k]}
                aria-invalid={!!error}
                aria-describedby={error ? id + k + "error" : undefined}
                onChange={(e) =>
                  setInput({
                    ...input,
                    [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                  })
                }
              />
              {error && (
                <p
                  role="alert"
                  className="text-sm text-destructive"
                  id={id + k + "error"}
                >
                  {m[error]}
                </p>
              )}
            </div>
          )
        })}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <Button
          className={action + " justify-self-start"}
          type="button"
          size="sm"
          variant="ghost"
          onClick={() => {
            setInput(empty ? example : blank)
            firstInput.current?.focus()
          }}
        >
          {empty ? (
            <BookOpen aria-hidden="true" />
          ) : (
            <Eraser aria-hidden="true" />
          )}
          {empty ? m.example : m.clear}
        </Button>
      </fieldset>
      <section className={panel + " bg-muted/30 tabular-nums"}>
        <div role="status" aria-atomic="false" className="grid min-w-0 gap-4">
          {result ? (
            <>
              <dl className="flex min-w-0 flex-wrap gap-4">
                {summary.map((k) => (
                  <div key={k} className="grid min-w-0 flex-1 basis-36 gap-1">
                    <dt className="text-sm font-medium">{m[k]}</dt>
                    <dd
                      className="self-end justify-self-start text-2xl font-semibold"
                      dir="ltr"
                    >
                      {result[k]}
                    </dd>
                  </div>
                ))}
              </dl>
              <dl>{details.map(([label, value]) => row(label, value))}</dl>
              {met && <p>{m.met}</p>}
            </>
          ) : (
            !invalid && (
              <p className="text-sm text-muted-foreground">{m.prompt}</p>
            )
          )}
        </div>
        <ToolCopyButton
          key={copy}
          value={copy}
          className={action + " justify-self-start"}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </section>
    </div>
  )
}
