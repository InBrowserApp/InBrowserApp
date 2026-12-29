import { useId, useState, useEffect, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { blank, calculate, example, type Field, type Mode } from "./core/payout"
import type english from "./messages/en.json"
export type Messages = typeof english

const action = "h-auto min-h-10 max-w-full whitespace-normal"
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
export default function PayoutCalculator({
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
  const [mode, setMode] = useState<Mode>("share")
  const [drafts, setDrafts] = useState({ share: blank, total: blank })
  const input = drafts[mode]
  const update = (next: typeof blank) => setDrafts({ ...drafts, [mode]: next })
  const { result, errors } = calculate(input, lang)
  const share = mode === "share"
  const rows = [
    [m.payout, result?.payout],
    [m.retention, result?.retention],
    [share ? m.balance : m.remaining, result?.amount],
    [m.cover, result?.cover],
  ] as const
  const note = result?.note ? m[result.note] : undefined
  const copy = result
    ? [
        m[mode],
        ...rows.flatMap(([label, value]) =>
          value
            ? [
                label +
                  ": " +
                  (lang === "he" || lang === "ar"
                    ? "\u2066" + value + "\u2069"
                    : value),
              ]
            : []
        ),
        ...(note ? [note] : []),
      ].join("\n")
    : ""
  function field(key: Field, label: string) {
    const name = id + key,
      error = errors[key]
    return (
      <div className="grid min-w-0 gap-2">
        <Label htmlFor={name} className="leading-snug">
          {label}
        </Label>
        <Input
          id={name}
          ref={key === "dividend" ? first : undefined}
          className="h-11 tabular-nums md:text-base"
          dir="ltr"
          inputMode={key === "dividend" ? "decimal" : "text"}
          required
          autoComplete="off"
          value={input[key]}
          onChange={(e) =>
            update({
              ...input,
              [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
            })
          }
          aria-invalid={!!error}
          aria-describedby={error ? name + "error" : id + "hint"}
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
    <div className="grid min-w-0 items-start gap-4 md:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        <div className="flex flex-wrap gap-1 rounded-lg bg-muted p-1">
          {(["share", "total"] as const).map((key) => (
            <Button
              key={key}
              className={action + " flex-auto"}
              size="sm"
              variant={key === mode ? "default" : "ghost"}
              aria-pressed={mode === key}
              onClick={() => setMode(key)}
            >
              {m[key]}
            </Button>
          ))}
        </div>
        {field("dividend", share ? m.dps : m.dividends)}
        {field("earnings", share ? m.eps : m.earnings)}
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            className={action}
            onClick={() => update(example(mode, lang))}
          >
            <BookOpen />
            {m.example}
          </Button>
          <Button
            variant="ghost"
            className={action}
            disabled={!input.dividend && !input.earnings}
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
        <dl className="grid gap-4 tabular-nums">
          {rows.map(([label, value], i) => (
            <div
              key={label}
              aria-live={i === 0 ? "polite" : undefined}
              className={
                i === 0
                  ? "grid gap-1"
                  : "flex flex-wrap items-center justify-between gap-2 border-t pt-3"
              }
            >
              <dt className="font-medium">{label}</dt>
              <dd
                className={
                  i === 0
                    ? "text-3xl font-semibold sm:text-4xl"
                    : "text-xl font-semibold"
                }
                dir="ltr"
              >
                {value ?? "—"}
              </dd>
            </div>
          ))}
        </dl>
        {(!result || note) && (
          <p role="status" className="text-sm text-muted-foreground">
            {note ?? m.empty}
          </p>
        )}
        <ToolCopyButton
          key={copy}
          disabled={!ready}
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
