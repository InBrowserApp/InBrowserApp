import { useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, fields, type Values } from "./core/recast"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = {
  amount: "250000",
  rate: "6",
  months: "240",
  lump: "50000",
  fee: "250",
}
const blank = { amount: "", rate: "", months: "", lump: "", fee: "" }
const plans = ["current", "recast", "keep"] as const
const metrics = ["monthly", "duration", "interest", "saved"] as const
const highlights = ["relief", "balance"] as const

export default function MortgageRecastCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [values, setValues] = useState<Values>(example)
  const empty = fields.every((k) => !values[k].trim())
  const { result, errors, roundingError } = calculate(values, lang)
  const copy = result
    ? [
        ...fields.map((k) => m[k] + " · " + (values[k].trim() || "0")),
        ...highlights.map((k) => m[k] + " · " + result[k]),
        ...plans.map((p) =>
          [m[p], ...metrics.map((k) => m[k] + " · " + result[p][k])].join("\n")
        ),
        m.note,
      ].join("\n")
    : ""
  return (
    <div
      className="grid min-w-0 gap-4 wrap-anywhere"
      data-tool="mortgage-recast-calculator"
    >
      <div className="grid min-w-0 items-start gap-4 md:grid-cols-[1.4fr_1fr]">
        <div className="grid min-w-0 grid-cols-2 gap-x-3 gap-y-2">
          {fields.map((k) => {
            const error = errors[k]
            return (
              <div
                key={k}
                className={
                  "row-span-3 grid min-w-0 grid-rows-subgrid " +
                  (k === "amount" ? "col-span-full" : "")
                }
              >
                <Label htmlFor={id + k} className="self-end leading-snug">
                  {m[k]}
                </Label>
                <Input
                  id={id + k}
                  ref={k === "amount" ? first : undefined}
                  autoComplete="off"
                  dir="ltr"
                  inputMode={k === "months" ? "numeric" : "decimal"}
                  placeholder={k === "fee" ? "0" : undefined}
                  className="h-11 tabular-nums md:text-base"
                  value={values[k]}
                  aria-invalid={!!error}
                  aria-describedby={error ? id + k + "err" : undefined}
                  onChange={(e) =>
                    setValues({
                      ...values,
                      [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                    })
                  }
                />
                {error && (
                  <p id={id + k + "err"} className="text-sm text-destructive">
                    {m[error]}
                  </p>
                )}
              </div>
            )
          })}
          <div className="col-span-full flex min-w-0 flex-wrap items-center gap-2">
            <p className="min-w-36 flex-1 text-sm text-muted-foreground">
              {m.hint}
            </p>
            <Button
              variant="outline"
              className="h-auto min-h-10 whitespace-normal"
              onClick={() => {
                setValues(empty ? example : blank)
                first.current?.focus()
              }}
            >
              {empty ? <BookOpen /> : <Eraser />}
              {empty ? m.example : m.clear}
            </Button>
          </div>
        </div>
        <div className="grid min-w-0 gap-4 rounded-xl bg-muted p-4 sm:p-5">
          <div aria-live="polite">
            {result ? (
              <dl className="grid min-w-0 gap-4">
                {highlights.map((k) => (
                  <div key={k} className="grid min-w-0 gap-1">
                    <dt className="text-sm text-foreground/75">{m[k]}</dt>
                    <dd
                      className={
                        "font-semibold tabular-nums " +
                        (k === "relief" ? "text-3xl" : "text-xl")
                      }
                    >
                      <bdi dir="ltr">{result[k]}</bdi>
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="text-sm text-foreground/75">
                {roundingError ? m.roundingError : m.empty}
              </p>
            )}
          </div>
          <ToolCopyButton
            key={copy}
            variant="default"
            size="default"
            className="h-auto min-h-11 min-w-0 whitespace-normal"
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
      </div>
      {result && (
        <>
          <h2 className="text-lg font-semibold">{m.comparison}</h2>
          <div className="grid min-w-0 gap-3 md:grid-cols-3">
            {plans.map((p) => (
              <section
                key={p}
                className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 md:row-span-5 md:grid-rows-subgrid"
              >
                <h3 className="font-semibold">{m[p]}</h3>
                <dl className="grid min-w-0 gap-3 md:row-span-4 md:grid-rows-subgrid">
                  {metrics.map((k) => (
                    <div
                      key={k}
                      className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-2 gap-y-1"
                    >
                      <dt className="text-sm text-muted-foreground">{m[k]}</dt>
                      <dd className="font-medium tabular-nums">
                        <bdi dir="ltr">{result[p][k]}</bdi>
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}
          </div>
          <p className="text-sm text-muted-foreground">{m.note}</p>
        </>
      )}
    </div>
  )
}
