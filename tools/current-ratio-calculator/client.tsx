import { useEffect, useState, useId, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, blank, example, type Field } from "./core/liquidity"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const metrics = ["current", "capital", "quick", "liquid"] as const

export default function CurrentRatioCalculator({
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
  const [input, setInput] = useState(blank)
  const { invalid, excess, result } = calculate(input, lang)
  const empty = Object.values(input).every((v) => !v.trim())
  const valid = !invalid.length && !excess
  const iso = (s: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + s + "\u2069" : s
  const copy =
    result && valid
      ? [
          ...metrics.flatMap((k) =>
            result[k] ? [m[k] + " · " + iso(result[k])] : []
          ),
          ...(result.current ? [] : [m.zero]),
        ].join("\n")
      : ""

  function field(key: Field) {
    const optional = key === "cash" || key === "due"
    const error = invalid.includes(key)
    const inconsistent = optional && excess && !!input[key].trim()
    return (
      <div className="grid min-w-0 gap-1.5">
        <Label htmlFor={id + key} className="leading-snug">
          {m[key]}
        </Label>
        <Input
          id={id + key}
          ref={key === "assets" ? first : undefined}
          required={!optional}
          dir="ltr"
          inputMode="decimal"
          autoComplete="off"
          className="h-11 tabular-nums md:text-base"
          value={input[key]}
          onChange={(e) =>
            setInput({
              ...input,
              [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
            })
          }
          aria-invalid={error || inconsistent}
          aria-describedby={
            error
              ? id + key + "error"
              : inconsistent
                ? id + "excess"
                : optional
                  ? id + "hint"
                  : id + "basis"
          }
        />
        {error && (
          <p
            id={id + key + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m.error}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p
            id={id + "basis"}
            className="min-w-40 flex-1 text-sm text-muted-foreground"
          >
            {m.basis}
          </p>
          <Button
            className={action}
            variant="outline"
            size="sm"
            onClick={() => {
              setInput(empty ? example : blank)
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        {field("assets")}
        {field("debts")}
        <div className="grid gap-1 border-t pt-4">
          <h2 className="font-medium">{m.optional}</h2>
          <p id={id + "hint"} className="text-sm text-muted-foreground">
            {m.hint}
          </p>
        </div>
        {field("cash")}
        {field("due")}
        {excess && (
          <p
            role="alert"
            id={id + "excess"}
            className="text-sm text-destructive"
          >
            {m.excess}
          </p>
        )}
      </fieldset>
      <section className={panel + " bg-muted/30 tabular-nums"}>
        <div role="status" aria-atomic="false" className="grid gap-3">
          <dl className="grid gap-3">
            {metrics.map((k) => (
              <div
                key={k}
                aria-atomic="true"
                className={
                  k === "current"
                    ? "grid gap-1"
                    : "flex flex-wrap items-baseline justify-between gap-2 border-t pt-3"
                }
              >
                <dt className="text-sm font-medium">{m[k]}</dt>
                <dd
                  dir="ltr"
                  className={
                    k === "current"
                      ? "justify-self-start text-3xl font-semibold"
                      : "text-lg font-semibold"
                  }
                >
                  {result?.[k] ?? "—"}
                </dd>
              </div>
            ))}
          </dl>
          {result ? (
            <>
              <p className="text-sm">{m[result.direction]}</p>
              {!result.current ? (
                <p className="text-sm">{m.zero}</p>
              ) : (
                valid &&
                !result.quick &&
                (input.cash.trim() || input.due.trim()) && (
                  <p className="text-sm text-muted-foreground">{m.complete}</p>
                )
              )}
            </>
          ) : (
            valid && <p className="text-sm text-muted-foreground">{m.prompt}</p>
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
