import { useState, useRef, useId, useEffect } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  initial,
  example,
  basis,
  costs,
  counts,
  calculate,
  type Field,
} from "./core/budget"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel = "grid min-w-0 grid-cols-1 gap-4 rounded-xl border p-4 sm:p-5"
const main = ["total", "person", "average"] as const
export default function TravelBudgetCalculator({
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
  const [input, setInput] = useState(initial)
  const { result, errors } = calculate(input, lang)
  const empty = Object.entries(initial).every(
    ([key, value]) => input[key as Field].trim() === value
  )
  function field(k: Field) {
    const error = errors[k]
    const hint = k in basis ? m[basis[k as keyof typeof basis]] : null
    return (
      <div
        key={k}
        className={
          hint
            ? "grid min-w-0 grid-cols-[minmax(0,1fr)_minmax(5rem,38%)] items-center gap-x-3 gap-y-1"
            : "contents"
        }
      >
        <div className="grid gap-0.5">
          <label htmlFor={id + k} className="text-sm font-medium">
            {m[k]}
          </label>
          {hint && (
            <span
              id={id + k + "hint"}
              className="text-xs text-muted-foreground"
            >
              {hint}
            </span>
          )}
        </div>
        <Input
          dir="ltr"
          className="order-1 h-11 tabular-nums md:text-base"
          id={id + k}
          ref={k === "people" ? first : undefined}
          inputMode={
            hint || k === "buffer" || k === "limit" ? "decimal" : "numeric"
          }
          autoComplete="off"
          value={input[k]}
          aria-invalid={!!error}
          aria-describedby={
            [hint && id + k + "hint", error && id + k + "error"]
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
        {error && (
          <p
            className="order-2 col-span-full text-sm text-destructive"
            role="alert"
            id={id + k + "error"}
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  const copy = result
    ? [
        ...counts.map((k) => [m[k], input[k].trim()]),
        ...result.breakdown.map(({ key, value }) => [m[key], value]),
        ...main.map((k) => [m[k], result[k]]),
        ...(result.balance
          ? [
              [m.limit, input.limit.trim()],
              [m[result.balance.key], result.balance.value],
            ]
          : []),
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
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.trip}</h2>
          <Button
            variant="ghost"
            className="h-auto min-h-10 max-w-full whitespace-normal"
            onClick={() => {
              setInput(empty ? example : initial)
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div className="grid grid-cols-3 items-end gap-x-2 gap-y-1.5">
          {counts.map(field)}
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <div className="grid min-w-0 gap-3">{costs.map(field)}</div>
        <div className="grid grid-cols-2 items-end gap-x-3 gap-y-1.5 border-t pt-3">
          {field("buffer")}
          {field("limit")}
        </div>
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <h2 className="font-medium">{m.estimate}</h2>
        {main.map((k) => (
          <div
            key={k}
            className="grid gap-1 border-t pt-3"
            aria-live={k === "total" ? "polite" : undefined}
            aria-atomic={k === "total"}
          >
            <span className="text-sm text-muted-foreground">{m[k]}</span>
            <bdi
              dir="ltr"
              className={
                k === "total"
                  ? "text-2xl font-semibold tabular-nums"
                  : "text-lg font-medium tabular-nums"
              }
            >
              {result?.[k] ?? "—"}
            </bdi>
          </div>
        ))}
        {result?.balance && (
          <div
            role="status"
            className={
              "flex flex-wrap justify-between gap-2 font-medium " +
              (result.balance.key === "over" ? "text-destructive" : "")
            }
          >
            <span>{m[result.balance.key]}</span>
            <bdi dir="ltr">{result.balance.value}</bdi>
          </div>
        )}
        {result ? (
          <dl className="grid gap-2 border-t pt-3 text-sm">
            {result.breakdown.map(({ key, value }) => (
              <div
                key={key}
                className={
                  "flex flex-wrap justify-between gap-1 " +
                  (key === "subtotal" ? "border-t pt-2 font-medium" : "")
                }
              >
                <dt>{m[key]}</dt>
                <dd dir="ltr" className="tabular-nums">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          !Object.keys(errors).length && (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )
        )}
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
