import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { blank, example, calculate, type Field, type Start } from "./earnings"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const bar = "flex flex-wrap items-center justify-between gap-2"

export default function EbitdaCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState(blank)
  const [start, setStart] = useState<Start>("net")
  const fields: Field[] =
    start === "net"
      ? ["net", "interest", "tax", "da", "revenue"]
      : ["ebit", "da", "revenue"]
  const empty = Object.values(input).every((value) => !value.trim())
  const { result, errors } = calculate(input, start, lang)
  function line(label: string, value: string) {
    return (
      label +
      " · " +
      (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
    )
  }
  const copy =
    result && !errors.revenue
      ? [
          line(m.ebit, result.ebit),
          line("EBITDA", result.equation),
          ...(result.margin ? [line(m.margin, result.margin)] : []),
        ].join("\n")
      : ""
  function field(key: Field) {
    const error = errors[key]
    const required = key !== "revenue"
    return (
      <div key={key} className="grid min-w-0 gap-1.5">
        <Label htmlFor={id + key} className="self-end leading-snug">
          {m[key]}
        </Label>
        <Input
          id={id + key}
          required={required}
          dir="ltr"
          inputMode={key === "revenue" || key === "da" ? "decimal" : "text"}
          autoComplete="off"
          className="h-11 tabular-nums md:text-base"
          value={input[key]}
          onChange={(e) =>
            setInput({
              ...input,
              [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
            })
          }
          aria-invalid={!!error}
          aria-describedby={
            id +
            "hint" +
            (start === "net" && key !== "da" && key !== "revenue"
              ? " " + id + "signs"
              : "") +
            (error ? " " + id + key + "error" : "")
          }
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
          <h2 className="font-medium">{m.start}</h2>
          <Button
            variant="outline"
            size="sm"
            className={action}
            onClick={() => {
              setInput(
                empty
                  ? {
                      ...blank,
                      ...Object.fromEntries(fields.map((k) => [k, example[k]])),
                    }
                  : blank
              )
              document.getElementById(id + start)?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div
          className="grid grid-cols-[3fr_2fr] rounded-lg bg-muted p-1 sm:grid-cols-2"
          role="group"
          aria-label={m.start}
        >
          {(["net", "ebit"] as const).map((k) => (
            <Button
              className={action + " px-2"}
              key={k}
              variant={start === k ? "default" : "ghost"}
              aria-pressed={start === k}
              onClick={() => setStart(k)}
            >
              {m[k]}
            </Button>
          ))}
        </div>
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        {start === "net" && (
          <p id={id + "signs"} className="text-sm text-muted-foreground">
            {m.signs}
          </p>
        )}
        {fields.map(field)}
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <div className={bar}>
          <h2 className="font-medium">EBITDA</h2>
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
          <bdi className="text-3xl font-semibold" dir="ltr">
            {result?.total ?? "—"}
          </bdi>
          {result && (
            <>
              <div className="grid gap-1 border-t pt-3">
                <span className="text-sm font-medium">{m.ebit}</span>
                <bdi dir="ltr" className="text-muted-foreground">
                  {result.ebit}
                </bdi>
              </div>
              <div className="grid gap-1">
                <span className="text-sm font-medium">EBITDA</span>
                <bdi dir="ltr" className="text-muted-foreground">
                  {result.equation}
                </bdi>
              </div>
              {result.margin && (
                <div className={bar + " border-t pt-3"}>
                  <span className="text-sm font-medium">{m.margin}</span>
                  <bdi dir="ltr" className="text-lg font-medium">
                    {result.margin}
                  </bdi>
                </div>
              )}
            </>
          )}
          {!result && !Object.keys(errors).length && (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
      </section>
    </div>
  )
}
