import { useState, useId, useRef, useEffect } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { blank, calculate, example } from "./core/balloon"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const outputs = ["monthly", "extra", "final", "interest", "total"] as const
export default function BalloonPaymentCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [input, setInput] = useState(blank)
  const { errors, result, rounding } = calculate(input, lang)
  const empty = !Object.values(input).some((s) => s.trim())
  function field(k: keyof typeof blank) {
    const problem = errors[k]
    return (
      <div className="grid min-w-0 gap-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label className="text-sm font-medium" htmlFor={id + k}>
            {m[k]}
          </label>
          {k === "amount" && (
            <Button
              className="h-auto min-h-10 max-w-full whitespace-normal"
              variant="ghost"
              onClick={() => {
                setInput(empty ? example : blank)
                first.current?.focus()
              }}
            >
              {empty ? <BookOpen /> : <Eraser />}
              {empty ? m.example : m.clear}
            </Button>
          )}
        </div>
        <Input
          id={id + k}
          ref={k === "amount" ? first : undefined}
          dir="ltr"
          className="h-11 tabular-nums md:text-base"
          value={input[k]}
          inputMode={k === "months" || k === "due" ? "numeric" : "decimal"}
          autoComplete="off"
          aria-invalid={!!problem}
          aria-describedby={
            [
              (k === "months" || k === "due") && id + "hint",
              problem && id + k + "error",
            ]
              .filter(Boolean)
              .join(" ") || undefined
          }
          onChange={(e) =>
            setInput({
              ...input,
              [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
            })
          }
        />
        {problem && (
          <p
            role="alert"
            id={id + k + "error"}
            className="text-sm text-destructive"
          >
            {m[`${k}Error`]}
          </p>
        )}
      </div>
    )
  }
  const copy = result
    ? [
        [m.amount, input.amount.trim()],
        [m.rate, input.rate.trim()],
        [m.months, input.months.trim()],
        [m.due, input.due.trim()],
        ...outputs.map((k) => [m[k], result[k]]),
      ]
        .map(
          ([label, value]) =>
            label +
            ": " +
            (lang === "ar" || lang === "he"
              ? "\u2068" + value + "\u2069"
              : value)
        )
        .join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        {field("amount")}
        {field("rate")}
        {field("months")}
        <p className="text-sm text-muted-foreground" id={id + "hint"}>
          {m.hint}
        </p>
        {field("due")}
        {rounding && (
          <p role="alert" className="text-sm text-destructive">
            {m.rounding}
          </p>
        )}
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <h2 className="font-medium">{m.results}</h2>
        <div className="grid min-w-0 gap-4">
          {outputs.map((k) => (
            <div
              key={k}
              aria-live={k === "final" ? "polite" : undefined}
              aria-atomic={k === "final"}
              className="grid min-w-0 gap-1 border-t pt-3"
            >
              <span className="text-sm text-muted-foreground">{m[k]}</span>
              <bdi
                dir="ltr"
                className={
                  k !== "final"
                    ? "text-lg font-medium tabular-nums"
                    : "text-2xl font-semibold tabular-nums"
                }
              >
                {result?.[k] ?? "—"}
              </bdi>
            </div>
          ))}
        </div>
        {!rounding && !Object.keys(errors).length ? (
          <p className="text-sm text-muted-foreground">
            {result ? m.note : m.empty}
          </p>
        ) : null}
        <ToolCopyButton
          key={copy}
          value={copy}
          disabled={!ready}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
          className="h-auto min-h-11 max-w-full whitespace-normal"
        />
      </section>
    </div>
  )
}
