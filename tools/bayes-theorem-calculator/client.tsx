import { useEffect, useId, useState, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, fields, type Values } from "./core/bay"
import type english from "./messages/en.json"

export type Messages = typeof english
const example: Values = { prior: "1", hit: "90", falseAlarm: "5" }
const blank: Values = { prior: "", hit: "", falseAlarm: "" }
const counts = ["trueCount", "falseCount"] as const
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
export default function BayesTheoremCalculator({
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
  const data = typeof result === "object" ? result : null
  const iso = (text: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + text + "\u2069" : text
  const copy = data
    ? [
        m.posterior + " · " + iso(data.posterior),
        m.positive + " · " + iso(data.positive),
        m.expected,
        ...counts.map((k) => m[k] + " · " + iso(data[k])),
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        {fields.map((k) => {
          const error = errors.includes(k)
          return (
            <div className="grid min-w-0 gap-2" key={k}>
              <Label htmlFor={id + k} className="leading-snug">
                {m[k]} (%)
              </Label>
              <Input
                ref={k === "prior" ? firstInput : undefined}
                id={id + k}
                className="h-11 tabular-nums md:text-base"
                dir="ltr"
                inputMode="decimal"
                autoComplete="off"
                value={input[k]}
                aria-invalid={error}
                aria-describedby={id + k + (error ? "error" : "hint")}
                onChange={(e) =>
                  setInput({
                    ...input,
                    [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                  })
                }
              />
              {error ? (
                <p
                  role="alert"
                  className="text-sm text-destructive"
                  id={id + k + "error"}
                >
                  {m.error}
                </p>
              ) : (
                <p
                  className="text-sm text-muted-foreground"
                  id={id + k + "hint"}
                >
                  {m[`${k}Hint`]}
                </p>
              )}
            </div>
          )
        })}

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
          {data ? (
            <>
              <dl className="grid gap-4">
                <div className="grid gap-1">
                  <dt className="text-sm font-medium">{m.posterior}</dt>
                  <dd
                    className="justify-self-start text-3xl font-semibold"
                    dir="ltr"
                  >
                    {data.posterior}
                  </dd>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <dt className="text-sm text-muted-foreground">
                    {m.positive}
                  </dt>
                  <dd dir="ltr">{data.positive}</dd>
                </div>
              </dl>
              <div className="grid gap-3 border-t pt-4">
                <p className="text-sm font-medium">{m.expected}</p>
                <div
                  aria-hidden="true"
                  className="h-3 overflow-hidden rounded-full bg-amber-500"
                >
                  <div
                    className="h-full bg-teal-600 dark:bg-teal-400"
                    style={{ width: data.share * 100 + "%" }}
                  />
                </div>
                <dl className="grid gap-2">
                  {counts.map((k) => (
                    <div
                      key={k}
                      className="flex flex-wrap items-baseline justify-between gap-2"
                    >
                      <dt className="flex items-center gap-2 text-sm">
                        <span
                          className={
                            "size-2.5 shrink-0 rounded-full " +
                            (k === "trueCount"
                              ? "bg-teal-600 dark:bg-teal-400"
                              : "bg-amber-500")
                          }
                        />
                        {m[k]}
                      </dt>
                      <dd dir="ltr" className="font-medium">
                        {data[k]}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              {result === "impossible" ? m.impossible : m.prompt}
            </p>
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
