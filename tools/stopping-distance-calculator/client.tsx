import { useId, useEffect, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, fields, units, type Unit } from "./core/stop"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const action = "h-auto min-h-11 whitespace-normal"
const row = "flex flex-wrap items-center justify-between gap-2"
const detailKeys = ["thinking", "braking", "time"] as const
const colors = {
  thinking: "bg-sky-600 dark:bg-sky-400",
  braking: "bg-amber-500 dark:bg-amber-400",
}
export default function StoppingDistanceCalculator({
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
  const format = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 })
    .format
  const example = {
    speed: format(72),
    reaction: format(1.5),
    deceleration: format(5),
  }
  const [input, setInput] = useState(example)
  const [unit, setUnit] = useState<Unit>("km/h")
  const empty = fields.every((k) => !input[k].trim())
  const { result, errors, range } = calculate(input, unit, lang)
  const suffix = { speed: unit, reaction: "s", deceleration: "m/s²" }
  const scientific = new Intl.NumberFormat(lang, {
    notation: "scientific",
    maximumSignificantDigits: 3,
  }).format
  const number = (n: number) =>
    n >= 1e9 || (n > 0 && n < 0.01) ? scientific(n) : format(n)
  const distance = (n: number) =>
    number(n) + " m · " + number(n / 0.3048) + " ft"
  const output = result && {
    total: distance(result.total),
    thinking: distance(result.thinking),
    braking: distance(result.braking),
    time: number(result.time) + " s",
  }
  const isolate = (s: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + s + "\u2069" : s
  const copy = output
    ? [
        ...fields.map(
          (k) => m[k] + " · " + isolate(input[k].trim() + " " + suffix[k])
        ),
        m.total + " · " + isolate(output.total),
        ...detailKeys.map((k) => m[k] + " · " + isolate(output[k])),
        m.note,
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        {fields.map((k) => {
          const error = errors[k]
          return (
            <div className="grid min-w-0 gap-1.5" key={k}>
              <div className={row}>
                <label className="text-sm font-medium" htmlFor={id + k}>
                  {m[k]}
                </label>
                {k === "speed" && (
                  <Button
                    variant="ghost"
                    className={action}
                    onClick={() => {
                      setInput(
                        empty
                          ? example
                          : { speed: "", reaction: "", deceleration: "" }
                      )
                      if (empty) setUnit("km/h")
                      first.current?.focus()
                      if (empty) queueMicrotask(() => first.current?.select())
                    }}
                  >
                    {empty ? <BookOpen /> : <Eraser />}
                    {empty ? m.example : m.clear}
                  </Button>
                )}
              </div>
              <div className="flex min-w-0 items-center gap-2">
                <Input
                  ref={k === "speed" ? first : undefined}
                  id={id + k}
                  dir="ltr"
                  inputMode="decimal"
                  autoComplete="off"
                  className="h-11 min-w-0 tabular-nums md:text-base"
                  value={input[k]}
                  onFocus={(e) => e.currentTarget.select()}
                  onChange={(e) => setInput({ ...input, [k]: e.target.value })}
                  aria-invalid={!!error}
                  aria-describedby={
                    id +
                    k +
                    "unit " +
                    (error
                      ? id + k + "err"
                      : k === "deceleration"
                        ? id + "hint"
                        : "")
                  }
                />
                <span
                  id={id + k + "unit"}
                  dir="ltr"
                  className={
                    k === "speed"
                      ? "sr-only"
                      : "w-24 shrink-0 px-3 text-muted-foreground"
                  }
                >
                  {suffix[k]}
                </span>
                {k === "speed" && (
                  <select
                    dir="ltr"
                    className="h-11 w-24 shrink-0 rounded-lg border border-input bg-background px-2 dark:scheme-dark"
                    aria-label={m.unit}
                    value={unit}
                    onChange={(e) => setUnit(e.target.value as Unit)}
                  >
                    {Object.keys(units).map((u) => (
                      <option key={u}>{u}</option>
                    ))}
                  </select>
                )}
              </div>
              {error ? (
                <p
                  role="alert"
                  className="text-sm text-destructive"
                  id={id + k + "err"}
                >
                  {m[error]}
                </p>
              ) : (
                k === "deceleration" && (
                  <p className="text-sm text-muted-foreground" id={id + "hint"}>
                    {m.hint}
                  </p>
                )
              )}
            </div>
          )
        })}
      </fieldset>
      <section className={panel}>
        <div className={row}>
          <h2 className="font-semibold">{m.total}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready || !result}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={action}
          />
        </div>
        <div className="grid min-w-0 gap-4 tabular-nums" role="status">
          {result && output ? (
            <>
              <strong className="text-2xl tracking-tight sm:text-3xl">
                <bdi dir="ltr">{output.total}</bdi>
              </strong>
              <div
                aria-hidden="true"
                className={
                  "flex h-3 overflow-hidden rounded-full " + colors.braking
                }
              >
                <div
                  className={colors.thinking}
                  style={{
                    width: (result.thinking / result.total) * 100 + "%",
                  }}
                />
              </div>
              <dl className="grid gap-3">
                {detailKeys.map((k) => (
                  <div key={k} className={row}>
                    <dt className="flex items-center gap-2 text-sm">
                      {k !== "time" && (
                        <span
                          className={
                            "size-2.5 shrink-0 rounded-full " + colors[k]
                          }
                        />
                      )}
                      {m[k]}
                    </dt>
                    <dd dir="ltr" className="font-medium">
                      {output[k]}
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <p className={range ? "text-destructive" : "text-muted-foreground"}>
              {range ? m.range : Object.keys(errors).length ? "—" : m.empty}
            </p>
          )}
        </div>
        <p className="border-t pt-3 text-sm text-muted-foreground">{m.note}</p>
      </section>
    </div>
  )
}
