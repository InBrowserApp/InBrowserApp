import { useId, useState, useEffect, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  blank,
  calculate,
  example,
  modes,
  type Mode,
  type Field,
} from "./core/peg"
import type english from "./messages/en.json"
export type Messages = typeof english

const action = "h-auto min-h-10 max-w-full whitespace-normal"
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
export default function PegCalculator({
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
  const [mode, setMode] = useState<Mode>("direct")
  const [input, update] = useState(blank)
  const [editing, setEditing] = useState<Field>()
  const fields = modes[mode]
  const empty = Object.values(input).every((v) => !v.trim())
  const { result, errors } = calculate(input, mode, lang, editing)
  const rows = ["peg", "pe"] as const
  const isolate = (value: string) =>
    lang === "he" || lang === "ar" ? "\u2066" + value + "\u2069" : value
  const copy = result
    ? ([...rows, "growth"] as const)
        .map((key) => m[key] + " · " + isolate(result[key]))
        .join("\n")
    : ""
  function field(key: Field) {
    const name = id + key
    const error = errors[key]
    return (
      <div key={key} className="grid min-w-0 gap-2">
        <Label htmlFor={name} className="leading-snug">
          {m[key]}
        </Label>
        <Input
          id={name}
          ref={key === fields[0] ? first : undefined}
          className="h-11 tabular-nums md:text-base"
          dir="ltr"
          inputMode="decimal"
          required
          autoComplete="off"
          placeholder={key === "growth" ? "15" : undefined}
          onFocus={() => setEditing(key)}
          onBlur={() => setEditing(undefined)}
          value={input[key]}
          onChange={(e) =>
            update({
              ...input,
              [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
            })
          }
          aria-invalid={!!error}
          aria-describedby={
            error ? name + "error" : key === "growth" ? id + "hint" : undefined
          }
        />
        {error && (
          <p
            id={name + "error"}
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
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        <div className="flex flex-wrap gap-1 rounded-lg bg-muted p-1">
          {(["direct", "shares"] as const).map((key) => (
            <Button
              key={key}
              className={action + " flex-auto"}
              size="sm"
              variant={mode === key ? "default" : "ghost"}
              aria-pressed={mode === key}
              onClick={() => setMode(key)}
            >
              {m[key]}
            </Button>
          ))}
        </div>
        {fields.map(field)}
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            className={action}
            disabled={fields.some((key) => !!input[key].trim())}
            onClick={() => {
              const next = { ...input }
              for (const key of fields) next[key] = example[mode][key]
              update(next)
              first.current?.focus()
            }}
          >
            <BookOpen />
            {m.example}
          </Button>
          <Button
            variant="ghost"
            className={action}
            disabled={empty}
            // Blur validation could move Clear between mouse down and click.
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => {
              update(blank)
              first.current?.focus()
            }}
          >
            <Eraser />
            {m.clear}
          </Button>
        </div>
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <dl
          aria-live="polite"
          aria-atomic="true"
          className="grid gap-4 tabular-nums"
        >
          {rows.map((key) => (
            <div
              key={key}
              className={
                key === "peg"
                  ? "grid gap-1"
                  : "flex flex-wrap items-center justify-between gap-2 border-t pt-3"
              }
            >
              <dt className="font-medium">{m[key]}</dt>
              <dd
                className={
                  key === "peg" && (result?.[key].length ?? 0) <= 12
                    ? "text-3xl font-semibold sm:text-4xl"
                    : "text-base font-semibold text-balance sm:text-xl"
                }
                dir="ltr"
              >
                {result?.[key] ?? "—"}
              </dd>
            </div>
          ))}
        </dl>
        {!Object.keys(errors).length &&
          fields.some((k) => !input[k].trim()) && (
            <p role="status" className="text-sm text-muted-foreground">
              {m.empty}
            </p>
          )}
        <ToolCopyButton
          key={copy}
          className={action + " justify-self-start"}
          variant="default"
          value={copy}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </section>
    </div>
  )
}
