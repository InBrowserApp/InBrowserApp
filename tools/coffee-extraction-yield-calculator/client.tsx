import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Eraser } from "@workspace/ui/icons"
import {
  calculate,
  format,
  percentText,
  type Mode,
  type Values,
} from "./core/extraction"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const row = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
export default function CoffeeExtractionCalculator({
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
  const f = new Intl.NumberFormat(lang).format
  const examples = {
    espresso: { dose: f(18), mass: f(36), tds: f(10), target: f(20) },
    filter: { dose: f(20), mass: f(300), tds: f(1.3), target: f(20) },
  }
  const [values, setValues] = useState<Values>(examples.espresso)
  const [mode, setMode] = useState<Mode>("yield")
  const fields = ["dose", "mass", mode === "yield" ? "tds" : "target"] as const
  const unit = { dose: "g", mass: "g", tds: "%", target: "%" }
  const { result, errors, impossible } = calculate(values, mode, lang)
  // Apply locale spacing and sign position without rounding the original reading.
  const pattern = new Intl.NumberFormat(lang, {
    style: "percent",
  }).formatToParts(1)
  const percent = (text: string) =>
    pattern.map((p) => (p.type === "integer" ? text : p.value)).join("")
  const answer = result && percent(format(result.answer, lang))
  const grams = result && format(result.solids, lang) + " g"
  const line = (label: string, value: string) =>
    label +
    " · " +
    (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
  const copy =
    answer && grams
      ? [
          ...fields.map((k) =>
            line(
              m[k],
              unit[k] === "g"
                ? values[k].trim() + " g"
                : percent(percentText(values[k]))
            )
          ),
          line(m[mode], answer),
          line(m.solids, grams),
        ].join("\n")
      : ""
  return (
    <div className="grid min-w-0 items-start gap-4 md:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        <div className="grid gap-2">
          <div className={row}>
            <label htmlFor={id} className="text-sm font-medium">
              {m.solve}
            </label>
            <Button
              className={action}
              variant="ghost"
              onClick={() => {
                setValues({ dose: "", mass: "", tds: "", target: "" })
                first.current?.focus()
              }}
            >
              <Eraser />
              {m.clear}
            </Button>
          </div>
          <select
            id={id}
            className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-3 dark:scheme-dark"
            value={mode}
            onChange={(e) => setMode(e.target.value as Mode)}
          >
            <option value="yield">{m.yield}</option>
            <option value="targetTds">{m.targetTds}</option>
          </select>
        </div>
        {fields.map((k) => {
          const fieldId = id + k
          const error = errors[k]
          return (
            <div className="grid min-w-0 gap-1.5" key={k}>
              <label htmlFor={fieldId} className="text-sm font-medium">
                {m[k]}
              </label>
              <div className="relative">
                <Input
                  dir="ltr"
                  id={fieldId}
                  ref={k === "dose" ? first : undefined}
                  inputMode="decimal"
                  autoComplete="off"
                  className="h-11 pr-10 tabular-nums md:text-base"
                  onFocus={(e) => e.currentTarget.select()}
                  value={values[k]}
                  onChange={(e) =>
                    setValues({ ...values, [k]: e.target.value })
                  }
                  aria-invalid={!!error}
                  aria-describedby={
                    id +
                    k +
                    "unit" +
                    (error || k === "mass" ? " " + fieldId + "help" : "")
                  }
                />
                <span
                  className={
                    unit[k] === "%" && /[%٪％]/.test(values[k])
                      ? "sr-only"
                      : "pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground"
                  }
                  id={fieldId + "unit"}
                >
                  {unit[k]}
                </span>
              </div>
              {error ? (
                <p
                  id={fieldId + "help"}
                  role="alert"
                  className="text-sm text-destructive"
                >
                  {m[error]}
                </p>
              ) : (
                k === "mass" && (
                  <p
                    id={fieldId + "help"}
                    className="text-sm text-muted-foreground"
                  >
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
          <h2 className="font-semibold">{m[mode]}</h2>
          <ToolCopyButton
            className={action}
            key={copy}
            value={copy}
            disabled={!ready || !result}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div role="status" className="grid min-w-0 gap-4 tabular-nums">
          {result ? (
            <>
              <strong className="text-4xl tracking-tight [overflow-wrap:anywhere]">
                <bdi dir="ltr">{answer}</bdi>
              </strong>
              <div className={row}>
                <span className="text-muted-foreground">{m.solids}</span>
                <bdi dir="ltr" className="font-semibold">
                  {grams}
                </bdi>
              </div>
            </>
          ) : (
            <p
              className={
                impossible ? "text-destructive" : "text-muted-foreground"
              }
            >
              {impossible
                ? m.impossible
                : Object.keys(errors).length
                  ? "—"
                  : m.empty}
            </p>
          )}
        </div>
        <p className="border-t pt-4 text-sm text-muted-foreground">{m.note}</p>
        <div className="flex flex-wrap gap-2">
          {(["espresso", "filter"] as const).map((key) => (
            <Button
              key={key}
              disabled={!ready}
              variant="outline"
              className={action}
              onClick={() => {
                setValues(examples[key])
                first.current?.focus()
                queueMicrotask(() => first.current?.select())
              }}
            >
              {m[key]}
            </Button>
          ))}
        </div>
      </section>
    </div>
  )
}
