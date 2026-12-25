import { useId, useEffect, useState, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, examples, type Field, type Mode } from "./core/interval"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-11 max-w-full whitespace-normal"
const bar = "flex flex-wrap items-center justify-between gap-2"
export default function ConfidenceIntervalCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [mode, setMode] = useState<Mode>("mean")
  const [level, setLevel] = useState(95)
  const [samples, setSamples] = useState(examples)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const first = useRef<HTMLInputElement>(null)
  const id = useId()
  const input: Partial<Record<Field, string>> = samples[mode]
  const fields = Object.keys(input) as Field[]
  const empty = fields.every((key) => !input[key]?.trim())
  const { result, errors } = calculate(mode, input, level, lang)
  const isolate = (value: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value
  const title = m.interval + " · " + isolate(level + "%")
  const limits = result
    ? [
        [m.lower, result.lower],
        [m.upper, result.upper],
      ]
    : []
  const details = result
    ? Object.entries(result)
        .filter(([key]) => key !== "lower" && key !== "upper")
        .map(([key, value]) => [m[key as keyof Messages], value])
    : []
  const inputs = Object.entries(samples[mode]).map(([key, value]) => [
    m[key as Field],
    value.trim(),
  ])
  const method = mode === "mean" ? m.student : m.wilson
  const copy = result
    ? [
        title,
        method,
        ...[...limits, ...details, ...inputs].map(
          ([label, value]) => label + " · " + isolate(value)
        ),
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 id={id + "mode"} className="font-semibold">
            {m.mode}
          </h2>
          <Button
            variant="outline"
            className={button}
            onClick={() => {
              setSamples({
                ...samples,
                [mode]: empty
                  ? examples[mode]
                  : Object.fromEntries(fields.map((key) => [key, ""])),
              })
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div
          role="group"
          aria-labelledby={id + "mode"}
          className="flex flex-wrap gap-1 rounded-lg bg-muted p-1"
        >
          {(["mean", "proportion"] as const).map((key) => (
            <Button
              key={key}
              variant={mode === key ? "default" : "ghost"}
              aria-pressed={mode === key}
              className={button + " min-w-0 flex-auto px-2 py-2"}
              onClick={() => setMode(key)}
            >
              {m[key]}
            </Button>
          ))}
        </div>
        {fields.map((key) => {
          const error = errors[key]
          return (
            <div key={key} className="grid gap-1.5">
              <label htmlFor={id + key} className="text-sm font-medium">
                {m[key]}
              </label>
              <Input
                dir="ltr"
                id={id + key}
                ref={key === "n" ? first : undefined}
                inputMode={
                  key === "average"
                    ? "text"
                    : key === "sd"
                      ? "decimal"
                      : "numeric"
                }
                autoComplete="off"
                className="h-11 tabular-nums md:text-base"
                value={input[key]}
                onChange={(e) =>
                  setSamples({
                    ...samples,
                    [mode]: {
                      ...input,
                      [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                    },
                  })
                }
                aria-invalid={!!error}
                aria-describedby={
                  error
                    ? id + key + "err"
                    : key === "successes"
                      ? id + "hint"
                      : undefined
                }
              />
              {error ? (
                <p
                  id={id + key + "err"}
                  role="alert"
                  className="text-sm text-destructive"
                >
                  {m[error]}
                </p>
              ) : (
                key === "successes" && (
                  <p id={id + "hint"} className="text-sm text-muted-foreground">
                    {m.hint}
                  </p>
                )
              )}
            </div>
          )
        })}
        <div className="grid gap-1.5">
          <span id={id + "level"} className="text-sm font-medium">
            {m.level}
          </span>
          <div
            role="group"
            aria-labelledby={id + "level"}
            className="grid grid-cols-3 gap-2"
            dir="ltr"
          >
            {[90, 95, 99].map((value) => (
              <Button
                key={value}
                className={button}
                variant={value === level ? "default" : "outline"}
                aria-pressed={value === level}
                onClick={() => setLevel(value)}
              >
                {value}%
              </Button>
            ))}
          </div>
        </div>
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{title}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready || !result}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={button}
          />
        </div>
        {result ? (
          <>
            <output
              aria-label={title}
              className="flex flex-wrap gap-3 rounded-lg bg-muted p-4"
            >
              {limits.map(([label, value]) => (
                <span
                  key={label}
                  className="basis-max grid max-w-full min-w-[min(100%,9rem)] grow content-between gap-1 text-center"
                >
                  <span className="text-sm text-muted-foreground">{label}</span>
                  <bdi
                    dir="ltr"
                    className="text-xl font-semibold tabular-nums sm:text-2xl"
                  >
                    {value}
                  </bdi>
                </span>
              ))}
            </output>
            <dl className="grid divide-y">
              {details.map(([label, value]) => (
                <div key={label} className={bar + " py-3"}>
                  <dt className="text-sm">{label}</dt>
                  <dd className="font-medium tabular-nums">
                    <bdi dir="ltr">{value}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="text-sm text-muted-foreground">{method}</p>
          </>
        ) : Object.keys(errors).length === 0 ? (
          <p className="rounded-lg bg-muted p-4 text-sm">{m.empty}</p>
        ) : null}
      </section>
    </div>
  )
}
