import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { blank, example, calculate, type Field } from "./core/cash"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const bar = "flex flex-wrap items-center justify-between gap-2"
export default function FreeCashFlowCalculator({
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
  const empty = Object.values(input).every((v) => !v.trim())
  const { result, errors } = calculate(input, lang)
  const isolate = (s: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + s + "\u2069" : s
  const copy =
    result && !Object.keys(errors).length
      ? [
          m.results + " · " + isolate(result.equation),
          ...(result.margin ? [m.margin + " · " + isolate(result.margin)] : []),
          ...(result.yield ? [m.yield + " · " + isolate(result.yield)] : []),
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
          required={key === "operating" || key === "capex"}
          dir="ltr"
          inputMode={
            key === "operating" || key === "capex" ? "text" : "decimal"
          }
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
            error
              ? id + key + "error"
              : id + (key === "capex" ? "spending" : "hint")
          }
        />
        {key === "capex" && (
          <p className="text-sm text-muted-foreground" id={id + "spending"}>
            {m.spending}
          </p>
        )}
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
          <h2 className="font-medium">{m.inputs}</h2>
          <Button
            variant="outline"
            size="sm"
            className={action}
            onClick={() => {
              setInput(empty ? example : blank)
              document.getElementById(id + "operating")?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        {field("operating")}
        {field("capex")}
        {field("revenue")}
        {field("market")}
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
          <bdi className="text-3xl font-semibold" dir="ltr">
            {result?.total ?? "—"}
          </bdi>
          {result && (
            <bdi dir="ltr" className="text-sm text-muted-foreground">
              {result.equation}
            </bdi>
          )}
          {(["margin", "yield"] as const).map((k) => (
            <div key={k} className={bar + " border-t pt-3"}>
              <span className="text-sm font-medium">{m[k]}</span>
              <bdi className="text-lg font-medium" dir="ltr">
                {result?.[k] ?? "—"}
              </bdi>
            </div>
          ))}
          {!result && !Object.keys(errors).length && (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
      </section>
    </div>
  )
}
