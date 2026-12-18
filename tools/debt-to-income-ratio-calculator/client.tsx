import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  blank,
  calculate,
  example,
  payments,
  periods,
  type Field,
  type Period,
} from "./core/dti"
import type english from "./messages/en.json"
export type Messages = typeof english
const rows = ["gross", "total", "share"] as const

export default function DebtToIncomeCalculator({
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
  const [period, setPeriod] = useState<Period>("monthly")
  const [input, setInput] = useState(blank)
  const empty = Object.values(input).every((v) => !v.trim())
  const { result, errors } = calculate(input, period, lang)
  const target = result?.target
  const copy = result
    ? [
        ...[...rows, "ratio" as const].map((k) => m[k] + " — " + result[k]),
        ...(target
          ? [
              m.target + " — " + target.rate,
              target.limit ? m.limit + " — " + target.limit : m.exceeded,
              ...(target.limit ? [m.note] : []),
            ]
          : []),
      ].join("\n")
    : ""
  function field(k: Field) {
    const invalid = errors.has(k)
    return (
      <div key={k} className="grid min-w-0 content-start gap-1.5">
        <Label htmlFor={id + k} className="leading-snug">
          {m[k]}
        </Label>
        <Input
          id={id + k}
          ref={k === "income" ? first : undefined}
          inputMode="decimal"
          autoComplete="off"
          dir="ltr"
          className="h-11 tabular-nums md:text-base"
          placeholder={k === "target" || k === "income" ? undefined : "0"}
          aria-invalid={invalid}
          aria-describedby={
            invalid
              ? id + (k === "income" || k === "target" ? k : "payments") + "err"
              : undefined
          }
          value={input[k]}
          onChange={(e) =>
            setInput({
              ...input,
              [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
            })
          }
        />
        {invalid && (k === "income" || k === "target") && (
          <p
            id={id + k + "err"}
            role="alert"
            className="text-sm text-destructive"
          >
            {k === "target" ? m.targetError : m.invalid}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="grid items-start gap-3 sm:grid-cols-2">
          {field("income")}
          <div className="grid min-w-0 gap-1.5">
            <Label className="leading-snug" htmlFor={id}>
              {m.period}
            </Label>
            <select
              id={id}
              className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"
              value={period}
              onChange={(e) => setPeriod(e.target.value as Period)}
            >
              {(Object.keys(periods) as Period[]).map((k) => (
                <option key={k} value={k}>
                  {m[k]}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="grid gap-1 border-t pt-3">
          <div className="flex flex-wrap items-center justify-between gap-1">
            <h2 className="font-medium">{m.debts}</h2>
            <Button
              size="sm"
              variant="ghost"
              className="h-auto min-h-10 max-w-full whitespace-normal"
              onClick={() => {
                setInput(empty ? example : blank)
                setPeriod("monthly")
                first.current?.focus()
              }}
            >
              {empty ? (
                <>
                  <BookOpen />
                  {m.example}
                </>
              ) : (
                <>
                  <Eraser />
                  {m.clear}
                </>
              )}
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">{m.hint}</p>
        </div>
        {field("housing")}
        <div className="grid grid-cols-2 items-end gap-3">
          {payments.slice(1).map(field)}
        </div>
        {payments.some((k) => errors.has(k)) && (
          <p
            id={id + "paymentserr"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m.invalid}
          </p>
        )}
      </fieldset>
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-1">
          <h2 className="font-medium">{m.ratio}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-10 max-w-full whitespace-normal"
          />
        </div>
        <div aria-live="polite" className="grid min-w-0 gap-3 tabular-nums">
          <bdi dir="ltr" className="justify-self-start text-3xl font-semibold">
            {result?.ratio ?? "—"}
          </bdi>
          {!input.income.trim() && !errors.size && (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
          {result && (
            <dl className="divide-y">
              {rows.map((k) => (
                <div
                  key={k}
                  className="flex flex-wrap items-baseline justify-between gap-1 py-2"
                >
                  <dt>{m[k]}</dt>
                  <dd className="font-medium">
                    <bdi dir="ltr">{result[k]}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        <div className="grid gap-3 border-t pt-4">
          {field("target")}
          <div aria-live="polite">
            {target && (
              <div className="grid gap-2">
                {target.limit ? (
                  <>
                    <p className="text-sm">{m.limit}</p>
                    <bdi
                      dir="ltr"
                      className="justify-self-start text-2xl font-semibold tabular-nums"
                    >
                      {target.limit}
                    </bdi>
                    <p className="text-sm text-muted-foreground">{m.note}</p>
                  </>
                ) : (
                  <p>{m.exceeded}</p>
                )}
              </div>
            )}
          </div>
        </div>
      </fieldset>
    </div>
  )
}
