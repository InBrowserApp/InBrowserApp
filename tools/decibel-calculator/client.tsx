import { useId, useState } from "react"
import { flushSync } from "react-dom"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser, Plus, Trash2 } from "@workspace/ui/icons"
import { calculate, read } from "./core/levels"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-10 max-w-full whitespace-normal"
const examples = { add: [60, 60], subtract: [65, 60] }
export default function DecibelCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const n = (value: number) => value.toLocaleString(lang)
  const [mode, setMode] = useState<"add" | "subtract">("add")
  const [data, setData] = useState(() => ({
    add: examples.add.map(n),
    subtract: examples.subtract.map(n),
  }))
  const subtract = mode === "subtract"
  const fields = data[mode]
  const setFields = (values: string[]) => setData({ ...data, [mode]: values })
  function replaceAndFocus(values: string[], index: number) {
    flushSync(() => setFields(values))
    document.getElementById(id + index)?.focus()
  }
  const empty = fields.every((text) => !text.trim())
  const values = fields.map((text) => read(text, lang))
  const result = calculate(values, subtract)
  const valid = result && result !== "order" ? result : null
  const warning = subtract && valid && valid.difference < 3 - 1e-12
  const title = subtract ? m.alone : m.combined
  const subtitle = subtract ? m.gap : m.increase
  function db(value: number) {
    const display = Math.abs(value) < 0.005 ? 0 : value
    return (
      display
        .toLocaleString(lang, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })
        .replace(/\p{Bidi_Control}/gu, "") + " dB"
    )
  }
  const level = valid ? db(valid.level) : ""
  const difference =
    valid && valid.difference < 0.005
      ? "< " + db(0.01)
      : warning && valid.difference >= 2.995
        ? "< " + db(3)
        : db(valid?.difference ?? 0)
  function reading(text: string) {
    return lang === "ar" || lang === "he" ? "\u2066" + text + "\u2069" : text
  }
  const copy = valid
    ? [
        title + " " + reading(level),
        subtitle + " " + reading(difference),
        ...(warning ? [m.close] : []),
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere]">
      <div className="flex flex-wrap gap-1 rounded-xl bg-muted p-1 md:w-fit [&>button]:grow">
        {(["add", "subtract"] as const).map((key) => (
          <Button
            key={key}
            variant={key === mode ? "default" : "ghost"}
            className={button}
            aria-pressed={key === mode}
            onClick={() => setMode(key)}
          >
            {m[key]}
          </Button>
        ))}
      </div>
      <div className="grid min-w-0 items-start gap-4 md:grid-cols-2">
        <div className={panel}>
          {fields.map((text, i) => {
            const number = n(i + 1)
            const error = Number.isNaN(values[i])
              ? m.invalid
              : result === "order" && i === 1
                ? m.order
                : null
            const label = subtract
              ? i
                ? m.background
                : m.total
              : m.source.replace("{n}", number)
            return (
              <div key={i} className="grid min-w-0 gap-2">
                <Label htmlFor={id + i} className="block leading-snug">
                  {label}
                  <span className="sr-only"> dB</span>
                </Label>
                <div className="flex min-w-0 items-center gap-2">
                  <div className="relative min-w-0 flex-1" dir="ltr">
                    <Input
                      id={id + i}
                      className="h-11 pe-12 font-mono md:text-base"
                      autoComplete="off"
                      inputMode="text"
                      value={text}
                      aria-invalid={!!error}
                      aria-describedby={error ? id + "error" + i : undefined}
                      onChange={(event) => {
                        const next = [...fields]
                        next[i] = event.target.value.replace(
                          /\p{Bidi_Control}/gu,
                          ""
                        )
                        setFields(next)
                      }}
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 end-3 grid place-items-center text-sm text-muted-foreground"
                    >
                      dB
                    </span>
                  </div>
                  {fields.length > 2 && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-10"
                      aria-label={m.remove.replace("{n}", number)}
                      onClick={() =>
                        setFields(fields.filter((_, index) => index !== i))
                      }
                    >
                      <Trash2 />
                    </Button>
                  )}
                </div>
                {error && (
                  <p
                    role="alert"
                    className="text-sm text-destructive"
                    id={id + "error" + i}
                  >
                    {error}
                  </p>
                )}
              </div>
            )
          })}
          <div className="flex flex-wrap items-center justify-between gap-2">
            {!subtract && (
              <Button
                variant="outline"
                className={button}
                disabled={fields.length >= 20}
                onClick={() => replaceAndFocus([...fields, ""], fields.length)}
              >
                <Plus />
                {m.more}
              </Button>
            )}
            <Button
              variant="ghost"
              className={button}
              onClick={() =>
                replaceAndFocus(empty ? examples[mode].map(n) : ["", ""], 0)
              }
            >
              {empty ? <BookOpen /> : <Eraser />}
              {empty ? m.example : m.clear}
            </Button>
          </div>
        </div>
        <section className={panel}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-medium">{title}</h2>
            <ToolCopyButton
              key={copy}
              value={copy}
              className={button}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          </div>
          <div aria-live="polite" className="grid min-w-0 gap-4 tabular-nums">
            {valid ? (
              <>
                <bdi dir="ltr" className="text-3xl font-semibold sm:text-4xl">
                  {level}
                </bdi>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-4">
                  <span className="text-sm">{subtitle}</span>
                  <bdi dir="ltr" className="text-lg font-medium">
                    {difference}
                  </bdi>
                </div>
                {warning && (
                  <p className="rounded-lg bg-muted p-3 text-sm">{m.close}</p>
                )}
              </>
            ) : (
              <p className="text-sm text-muted-foreground">
                {result === "order" || values.some(Number.isNaN)
                  ? "—"
                  : subtract
                    ? m.both
                    : m.empty}
              </p>
            )}
          </div>
          <p className="text-sm text-muted-foreground">
            {subtract ? m.hint : m.note}
          </p>
        </section>
      </div>
    </div>
  )
}
