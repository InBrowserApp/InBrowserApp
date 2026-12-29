import { useId, useState, useEffect, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { blank, calculate, examples, type Field, type Mode } from "./core/book"
import type english from "./messages/en.json"
export type Messages = typeof english

const action = "h-auto min-h-10 max-w-full whitespace-normal"
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
export default function PriceToBookCalculator({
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
  const { result, errors } = calculate(input, mode, lang)
  const share = mode === "share"
  const rows = [
    [m.ratio, result?.ratio],
    [m.book, result?.book],
    [m[result?.kind ?? "difference"], result?.difference],
  ] as const
  const note = result?.note ? m[result.note] : undefined
  const isolate = (value: string) =>
    lang === "he" || lang === "ar" ? "\u2066" + value + "\u2069" : value
  const copy = result
    ? [
        m[mode],
        ...rows.map(([label, value]) => value && label + ": " + isolate(value)),
        note,
      ]
        .filter(Boolean)
        .join("\n")
    : ""
  function field(key: Field) {
    const name = id + key,
      error = errors[key]
    return (
      <div className="grid min-w-0 gap-2">
        <Label htmlFor={name} className="leading-snug">
          {m[key]}
        </Label>
        <Input
          id={name}
          ref={key === "price" ? first : undefined}
          className="h-11 tabular-nums md:text-base"
          dir="ltr"
          inputMode={key === "price" || key === "shares" ? "decimal" : "text"}
          required
          autoComplete="off"
          placeholder={
            key === "price"
              ? (30).toLocaleString(lang, { minimumFractionDigits: 2 })
              : examples[mode][key]
          }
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
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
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
        {field("price")}
        {field(share ? "book" : "equity")}
        {!share && field("shares")}
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {share ? m.hint : m.scale}
        </p>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            className={action}
            onClick={() => update(examples[mode])}
          >
            <BookOpen />
            {m.example}
          </Button>
          <Button
            variant="ghost"
            className={action}
            disabled={!Object.values(input).some(Boolean)}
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
          {rows.map(([label, value], i) => (
            <div
              key={label}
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
        {(note || (!result && !Object.keys(errors).length)) && (
          <p role="status" className="text-sm text-muted-foreground">
            {note ?? m.empty}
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
