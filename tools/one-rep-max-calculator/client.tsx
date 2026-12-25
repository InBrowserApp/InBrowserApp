import { useEffect, useId, useRef, useState } from "react"
import { parseDecimalText } from "@workspace/localized-number"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = { text: "100", unit: "kg" }
const selectClass =
  "h-11 rounded-lg border border-input bg-background px-3 dark:scheme-dark"
const percentages = [50, 55, 60, 65, 70, 75, 80, 85, 90, 95]

export default function OneRepMaxCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const field = useRef<HTMLInputElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState(example)
  const [unit, setUnit] = useState("kg")
  const [reps, setReps] = useState(6)

  // Keep the original entry so toggling units never compounds rounding.
  const raw = input.text.trim()
  const parsed = parseDecimalText(
    raw
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
      .replace(/[๐-๙]/g, (d) => String(d.charCodeAt(0) - 0xe50)),
    lang,
    { allowGrouping: false }
  )
  const weight =
    parsed.kind === "valid" && !/e/i.test(raw) && raw.length <= 20
      ? Number(parsed.value)
      : 0
  const empty = parsed.kind === "empty"
  const hasResult = weight > 0
  const invalid = !empty && !hasResult
  const converted =
    input.unit === unit
      ? weight
      : unit === "kg"
        ? weight * 0.45359237
        : weight / 0.45359237
  // Apply the percentage before division to avoid rounding the intermediate max.
  const numerator = converted * (reps === 1 ? 30 : 30 + reps)
  const format = (n: number) =>
    n.toLocaleString(lang, {
      useGrouping: false,
      ...(n < 1
        ? { maximumSignificantDigits: 3 }
        : { maximumFractionDigits: 2 }),
    })
  const load = (percent: number) =>
    format((numerator * percent) / 3000) + " " + unit
  const rows = hasResult
    ? percentages.map((p) => ({
        label: (p / 100).toLocaleString(lang, { style: "percent" }),
        value: load(p),
      }))
    : []
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="grid gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Label htmlFor={id}>{m.weight}</Label>
            <Button
              size="sm"
              variant="ghost"
              className="h-auto min-h-10 whitespace-normal"
              onClick={() => {
                if (empty) {
                  setInput(example)
                  setReps(6)
                  setUnit("kg")
                } else setInput({ text: "", unit })
                field.current?.focus()
              }}
            >
              {empty ? <BookOpen /> : <Eraser />}
              {empty ? m.example : m.clear}
            </Button>
          </div>
          <div className="flex gap-2">
            <Input
              id={id}
              ref={field}
              className="h-11 min-w-0"
              dir="ltr"
              inputMode="decimal"
              aria-invalid={invalid}
              aria-describedby={invalid ? id + "-error" : undefined}
              value={
                input.unit === unit || !hasResult
                  ? input.text
                  : format(converted)
              }
              onChange={(e) => setInput({ text: e.target.value, unit })}
            />
            <select
              className={selectClass}
              aria-label={m.unit}
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
            >
              <option>kg</option>
              <option>lb</option>
            </select>
          </div>
          {invalid && (
            <p
              id={id + "-error"}
              role="alert"
              className="text-sm text-destructive"
            >
              {m.invalid}
            </p>
          )}
        </div>
        <div className="grid gap-2">
          <Label htmlFor={id + "-reps"}>{m.reps}</Label>
          <select
            id={id + "-reps"}
            className={selectClass}
            value={reps}
            onChange={(e) => setReps(Number(e.target.value))}
          >
            {Array.from({ length: 10 }, (_, i) => (
              <option key={i} value={i + 1}>
                {(i + 1).toLocaleString(lang)}
              </option>
            ))}
          </select>
          <p className="text-sm text-muted-foreground">{m.hint}</p>
        </div>
      </fieldset>
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div role="status">
          {!hasResult ? (
            <p className="text-muted-foreground">{m.empty}</p>
          ) : (
            <>
              <p className="text-sm text-muted-foreground">{m.max}</p>
              <bdi dir="ltr" className="text-3xl font-semibold tabular-nums">
                {load(100)}
              </bdi>
            </>
          )}
        </div>
        {hasResult && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-medium">{m.loads}</h2>
              <ToolCopyButton
                disabled={!ready}
                value={[
                  m.max + ": " + load(100),
                  ...rows.map((r) => r.label + " · " + r.value),
                ].join("\n")}
                copyLabel={m.copy}
                copiedLabel={m.copied}
                failedLabel={m.failed}
                className="h-auto min-h-10 whitespace-normal"
              />
            </div>
            <dl className="grid gap-x-6 gap-y-1 tabular-nums sm:grid-cols-2">
              {rows.map((r) => (
                <div
                  key={r.label}
                  className="flex flex-wrap justify-between gap-1 border-t py-2"
                >
                  <dt className="text-muted-foreground">{r.label}</dt>
                  <dd dir="ltr" className="font-medium">
                    {r.value}
                  </dd>
                </div>
              ))}
            </dl>
          </>
        )}
      </div>
    </div>
  )
}
