import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  blank,
  example,
  bases,
  fields,
  calculate,
  type Basis,
  type Field,
} from "./core/leverage"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const bar = "flex flex-wrap items-center justify-between gap-2"
export default function LeverageCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [draft, setDraft] = useState<typeof blank | null>(blank)
  const input = draft ?? example
  const [basis, setBasis] = useState<Basis>("total")
  const empty = Object.values(input).every((v) => !v.trim())
  const { result, errors } = calculate(input, basis, lang)
  const isolate = (s: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + s + "\u2069" : s
  const numerator = basis === "liabilities" ? m.liabilities : m.total
  const formula = numerator + " ÷ " + m.equity
  const division = result ? result.debt + " ÷ " + result.equity : ""
  const copy = result
    ? [
        m.results +
          " · " +
          isolate(result.multiple) +
          " (" +
          isolate(result.percent) +
          ")",
        formula,
        isolate(division),
      ].join("\n")
    : ""
  function field(key: Field) {
    const error = errors[key]
    return (
      <div key={key} className="grid min-w-0 gap-1.5">
        <Label htmlFor={id + key} className="self-end leading-snug">
          {m[key]}
        </Label>
        <Input
          id={id + key}
          required
          dir="ltr"
          inputMode={key !== "equity" ? "decimal" : "text"}
          autoComplete="off"
          className="h-11 tabular-nums md:text-base"
          value={input[key]}
          onChange={(e) => {
            const next = { ...(draft ?? blank) }
            // Keep only visible example amounts when a preview becomes a manual entry.
            if (!draft) {
              for (const field of fields(basis)) next[field] = example[field]
            }
            next[key] = e.target.value.replace(/\p{Bidi_Control}/gu, "")
            setDraft(next)
          }}
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "error" : id + "hint"}
        />
        {error && (
          <p
            id={id + key + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.balance}</h2>
          <Button
            variant="outline"
            size="sm"
            className={action}
            onClick={() => {
              setDraft(empty ? null : blank)
              document.getElementById(id + fields(basis)[0])?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <fieldset className="grid gap-2">
          <legend className="mb-2 text-sm font-medium">{m.basis}</legend>
          {bases.map((k) => (
            <label
              key={k}
              className="flex min-h-7 cursor-pointer items-center gap-2 text-sm"
            >
              <input
                className="size-4 shrink-0 accent-primary dark:scheme-dark"
                type="radio"
                name={id}
                checked={basis === k}
                onChange={() => setBasis(k)}
              />
              {m[k]}
            </label>
          ))}
        </fieldset>
        {basis !== "total" && (
          <p className="text-sm text-muted-foreground">
            {basis === "split" ? m.include : m.broad}
          </p>
        )}
        {basis === "split" ? (
          <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 [&>div]:row-span-3 [&>div]:grid-rows-subgrid">
            {field("short")}
            {field("long")}
          </div>
        ) : (
          field(basis)
        )}
        {field("equity")}
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <div className={bar}>
          <h2 className="font-medium">{m.results}</h2>
          <ToolCopyButton
            key={copy}
            className={action}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div role="status" className="grid gap-3 tabular-nums">
          <strong dir="ltr" className="justify-self-start text-4xl">
            {result?.multiple ?? "—"}
          </strong>
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b pb-4">
            <span className="text-sm">{m.percent}</span>
            <strong dir="ltr" className="text-xl">
              {result?.percent ?? "—"}
            </strong>
          </div>
          <p className="text-sm font-medium">{formula}</p>
          {division && (
            <p dir="ltr" className="justify-self-start text-lg">
              {division}
            </p>
          )}
          {!result && !Object.keys(errors).length && (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
      </section>
    </div>
  )
}
