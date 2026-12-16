import { useId, useEffect, useState, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Button } from "@workspace/ui/components/ui/button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, fields, units } from "./core/ohm"
import type english from "./messages/en.json"
export type Messages = typeof english
const blank = { V: "", I: "", R: "", P: "" }
const example = { ...blank, V: "12", R: "1" }
const defaults = { V: "V", I: "mA", R: "kΩ", P: "mW" }

export default function OhmsLawCalculator({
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
  const [input, setInput] = useState(example)
  const [selected, setSelected] = useState(defaults)
  const empty = fields.every((k) => !input[k])
  const { error, invalid, rows } = calculate(input, selected, lang)
  const copy = rows?.map(({ k, value }) => `${k} = ${value}`).join("\n") ?? ""
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5 md:gap-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.known}</h2>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto min-h-9 max-w-full whitespace-normal"
            onClick={() => {
              setInput(empty ? example : blank)
              if (empty) setSelected(defaults)
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <p className="text-sm text-muted-foreground" id={id + "hint"}>
          {m.hint}
        </p>
        {fields.map((k) => (
          <div key={k} className="grid min-w-0 gap-2">
            <Label htmlFor={id + k} className="leading-snug">
              {m[k]} ({k})
            </Label>
            <div className="flex min-w-0 gap-2">
              <Input
                id={id + k}
                ref={k === "V" ? first : undefined}
                dir="ltr"
                autoComplete="off"
                inputMode="decimal"
                className="h-11 min-w-0 font-mono md:text-base"
                value={input[k]}
                aria-invalid={invalid?.includes(k)}
                aria-describedby={
                  id +
                  (invalid?.includes(k) || error === "excess"
                    ? "error"
                    : "hint")
                }
                onChange={(e) =>
                  setInput({ ...input, [k]: e.currentTarget.value })
                }
              />
              <select
                dir="ltr"
                aria-label={m[k] + " (" + k + ") — " + m.unit}
                className="h-11 w-24 shrink-0 rounded-lg border border-input bg-background px-2"
                value={selected[k]}
                onChange={(e) =>
                  setSelected({ ...selected, [k]: e.currentTarget.value })
                }
              >
                {Object.keys(units[k]).map((u) => (
                  <option key={u}>{u}</option>
                ))}
              </select>
            </div>
          </div>
        ))}
        {error && (
          <p
            role="alert"
            id={id + "error"}
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </fieldset>
      <section className="grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5 md:gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.results}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-9 max-w-full whitespace-normal"
          />
        </div>
        <p className="text-sm text-muted-foreground">{m.rounding}</p>
        <dl className="grid divide-y" aria-live="polite">
          {fields.map((k, i) => {
            const row = rows?.[i]
            return (
              <div
                key={k}
                className="flex min-h-14 flex-wrap items-center justify-between gap-2 py-2 md:min-h-20 md:py-3"
              >
                <dt className="grid gap-1 text-sm text-muted-foreground">
                  {m[k]} ({k})
                  {row?.formula && (
                    <span dir="ltr" className="font-mono text-xs">
                      {k} = {row.formula}
                    </span>
                  )}
                </dt>
                <dd
                  dir="ltr"
                  className={
                    row?.formula
                      ? "text-xl font-semibold tabular-nums"
                      : "text-base text-muted-foreground tabular-nums"
                  }
                >
                  {row?.value ?? "—"}
                </dd>
              </div>
            )
          })}
        </dl>
      </section>
    </div>
  )
}
