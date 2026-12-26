import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  periods,
  type Field,
  type Mode,
  type Period,
} from "./core/pay"
import type english from "./messages/en.json"

export type Messages = typeof english
const empty = { current: "", rate: "", offer: "", hours: "40", weeks: "52" }
const columns = ["before", "after", "change"] as const
const select =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-3 text-base focus-visible:outline-2 focus-visible:outline-ring dark:scheme-dark"

export default function PayRaiseCalculator({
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
  const [period, setPeriod] = useState<Period>("annual")
  const [mode, setMode] = useState<Mode>("rate")
  const [input, setInput] = useState(empty)
  const { errors, result } = calculate(input, period, mode, lang)
  const example =
    !input.current &&
    !input.rate &&
    !input.offer &&
    input.hours === empty.hours &&
    input.weeks === empty.weeks
  const isolate = (value: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value
  const copy = result
    ? [
        m.change + ": " + isolate(result.rate),
        ...result.rows.map(
          (row) =>
            m[row.key] +
            "\n" +
            columns.map((key) => m[key] + ": " + isolate(row[key])).join("\n")
        ),
      ].join("\n\n")
    : ""

  function field(key: Field) {
    const error = errors.get(key)
    return (
      <div className="grid min-w-0 gap-2">
        <Label
          htmlFor={id + key}
          className={key === mode ? "sr-only" : "leading-snug"}
        >
          {m[key]}
        </Label>
        <Input
          name={key}
          ref={key === "current" ? first : undefined}
          id={id + key}
          dir="ltr"
          inputMode={key === "rate" ? "text" : "decimal"}
          autoComplete="off"
          required
          className="h-11 tabular-nums md:text-base"
          value={input[key]}
          onChange={(e) => setInput({ ...input, [key]: e.currentTarget.value })}
          aria-invalid={!!error}
          aria-describedby={id + (error ? key + "Error" : "hint")}
        />
        {error && (
          <p
            role="alert"
            className="text-sm text-destructive"
            id={id + key + "Error"}
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }

  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="grid grid-cols-2 gap-x-3 gap-y-2 [&>div]:row-span-3 [&>div]:grid-rows-subgrid">
          <div className="grid min-w-0">
            <Label className="leading-snug" htmlFor={id + "period"}>
              {m.period}
            </Label>
            <select
              id={id + "period"}
              className={select}
              value={period}
              onChange={(e) => setPeriod(e.currentTarget.value as Period)}
            >
              {periods.map((key) => (
                <option key={key} value={key}>
                  {m[key]}
                </option>
              ))}
            </select>
          </div>
          {field("current")}
          {period === "hourly" && field("hours")}
          {period === "hourly" && field("weeks")}
        </div>
        <fieldset className="grid min-w-0 gap-2">
          <legend className="mb-2 text-sm font-medium">{m.mode}</legend>
          <div className="flex flex-wrap gap-2">
            {(["rate", "offer"] as const).map((key) => (
              <label
                key={key}
                className="flex min-h-11 flex-auto cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm has-checked:border-primary has-checked:bg-muted"
              >
                <input
                  type="radio"
                  name={id + "mode"}
                  value={key}
                  checked={mode === key}
                  onChange={() => setMode(key)}
                  className="shrink-0 accent-primary dark:scheme-dark"
                />
                {m[key]}
              </label>
            ))}
          </div>
          {field(mode)}
        </fieldset>
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        <Button
          type="button"
          variant="outline"
          className="h-auto min-h-10 whitespace-normal"
          onClick={() => {
            setInput(
              example ? { ...empty, current: "60000", rate: "5" } : empty
            )
            setPeriod("annual")
            setMode("rate")
            first.current?.focus()
          }}
        >
          {example ? <BookOpen /> : <Eraser />}
          {example ? m.example : m.clear}
        </Button>
      </fieldset>
      <section
        hidden={errors.size > 0}
        className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-medium">{m.results}</span>
          {result && (
            <ToolCopyButton
              key={copy}
              value={copy}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          )}
        </div>
        <div role="status" className="grid min-w-0 gap-3">
          {result ? (
            <>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span>{m.change}</span>
                <strong dir="ltr" className="text-2xl tabular-nums">
                  {result.rate}
                </strong>
              </div>
              {result.rows.map((row) => (
                <div key={row.key} className="grid min-w-0 gap-2 border-t pt-3">
                  <div className="font-medium">{m[row.key]}</div>
                  <dl className="grid gap-1">
                    {columns.map((key) => (
                      <div
                        key={key}
                        className="flex flex-wrap items-baseline justify-between gap-x-2"
                      >
                        <dt className="text-sm text-muted-foreground">
                          {m[key]}
                        </dt>
                        <dd
                          dir="ltr"
                          className={
                            key === "change"
                              ? "font-semibold tabular-nums"
                              : "tabular-nums"
                          }
                        >
                          {row[key]}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
              <p className="text-sm text-muted-foreground">{m.note}</p>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
      </section>
    </div>
  )
}
