import { useState, useId, useRef, useEffect } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  amounts,
  blank,
  calculate,
  example,
  frequencies,
  type Inputs,
} from "./core/annuity"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const select =
  "h-11 min-w-0 w-full rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark max-[400px]:text-sm"
const outputs = [...amounts, "total"] as const
export default function AnnuityCalculator({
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
  const [input, setInput] = useState<Inputs>(blank)
  const { known, frequency, timing } = input
  const { errors, result } = calculate(input, lang)
  const empty = ![input.amount, input.rate, input.count].some((s) => s.trim())
  function field(k: "amount" | "count" | "rate") {
    const problem = errors[k]
    return (
      <div className="grid min-w-0 gap-1.5">
        <label className="text-sm font-medium" htmlFor={id + k}>
          {m[k === "amount" ? known : k]}
        </label>
        <Input
          id={id + k}
          ref={k === "amount" ? first : undefined}
          dir="ltr"
          className="h-11 tabular-nums md:text-base"
          value={input[k]}
          inputMode={k === "count" ? "numeric" : "decimal"}
          autoComplete="off"
          aria-invalid={!!problem}
          aria-describedby={
            [k === "count" && id + "hint", problem && id + k + "error"]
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
            {m[`${k}Error`].replace(
              "{max}",
              String(100 * frequencies[frequency])
            )}
          </p>
        )}
      </div>
    )
  }
  const copy = result
    ? [
        [m.known, m[known]],
        [m.frequency, m[frequency]],
        [m.timing, m[timing]],
        [m.rate, input.rate.trim()],
        [m.count, input.count.trim()],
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
        <div className="grid min-w-0 gap-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor={id} className="text-sm font-medium">
              {m.known}
            </label>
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
          </div>
          <select
            id={id}
            className={select}
            value={known}
            onChange={(e) =>
              setInput({ ...input, known: e.target.value as Inputs["known"] })
            }
          >
            {amounts.map((k) => (
              <option value={k} key={k}>
                {m[k]}
              </option>
            ))}
          </select>
        </div>
        {field("amount")}
        {field("rate")}
        <label className="grid min-w-0 gap-1.5 text-sm font-medium">
          {m.frequency}
          <select
            className={select}
            value={frequency}
            onChange={(e) =>
              setInput({
                ...input,
                frequency: e.target.value as Inputs["frequency"],
              })
            }
          >
            {(["monthly", "quarterly", "annual"] as const).map((k) => (
              <option key={k} value={k}>
                {m[k]}
              </option>
            ))}
          </select>
        </label>
        {field("count")}
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        <fieldset className="grid min-w-0 gap-1">
          <legend className="mb-1 text-sm font-medium">{m.timing}</legend>
          {(["end", "begin"] as const).map((k) => (
            <label
              className="flex min-h-10 cursor-pointer items-center gap-2 text-sm"
              key={k}
            >
              <input
                type="radio"
                name={id + "timing"}
                checked={timing === k}
                onChange={() => setInput({ ...input, timing: k })}
                className="size-4 shrink-0 accent-primary"
              />
              {m[k]}
            </label>
          ))}
        </fieldset>
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <h2 className="font-medium">{m.results}</h2>
        <div className="grid min-w-0 gap-4" aria-live="polite">
          {outputs.map((k) => (
            <div key={k} className="grid min-w-0 gap-1 border-t pt-3">
              <span className="text-sm text-muted-foreground">{m[k]}</span>
              <bdi
                dir="ltr"
                className={
                  k === known || k === "total"
                    ? "text-lg font-medium tabular-nums"
                    : "text-2xl font-semibold tabular-nums"
                }
              >
                {result?.[k] ?? "—"}
              </bdi>
            </div>
          ))}
        </div>
        {result || !Object.keys(errors).length ? (
          <p className="text-sm text-muted-foreground">
            {result ? m.rounding : m.empty}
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
