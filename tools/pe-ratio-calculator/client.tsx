import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  blank,
  example,
  calculate,
  periods,
  type Field,
} from "./core/valuation"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const bar = "flex flex-wrap items-center justify-between gap-2"
export default function PeCalculator({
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
  const names = { past: m.trailing, future: m.forward }
  const copy =
    result && !errors.past && !errors.future
      ? [
          m.price + " · " + isolate(input.price.trim()),
          ...periods.flatMap((k) => {
            const row = result[k]
            if (!row) return []
            return [
              m[k] + " · " + isolate(input[k].trim()),
              names[k] +
                " · " +
                (row.note ? m[row.note] : isolate(row.multiple)),
              m.yield + " · " + isolate(row.yield),
            ]
          }),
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
          required={key === "price"}
          dir="ltr"
          inputMode={key === "price" ? "decimal" : "text"}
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
          <h2 className="font-medium">{m.inputs}</h2>
          <Button
            variant="outline"
            size="sm"
            className={action}
            onClick={() => {
              setInput(empty ? example : blank)
              document.getElementById(id + "price")?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        {field("price")}
        {periods.map(field)}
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
          {periods.map((k) => {
            const row = result?.[k]
            return (
              <div key={k} className="grid gap-2 border-t pt-3">
                <div className={bar}>
                  <h3 className="font-medium">{names[k]}</h3>
                  <bdi className="text-2xl font-semibold" dir="ltr">
                    {row?.multiple ?? "—"}
                  </bdi>
                </div>
                <div className={bar + " text-sm"}>
                  <span>{m.yield}</span>
                  <bdi dir="ltr">{row?.yield ?? "—"}</bdi>
                </div>
                {row?.note && (
                  <p className="text-sm text-muted-foreground">{m[row.note]}</p>
                )}
              </div>
            )
          })}
          {!result && !Object.keys(errors).length && (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
      </section>
    </div>
  )
}
