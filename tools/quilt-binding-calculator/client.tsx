import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  calculate,
  fields,
  sample,
  initial,
  type Input as Values,
  type Unit,
} from "./binding"
import type english from "./messages/en.json"
export type Messages = typeof english
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const fractions = ["", "⅛", "¼", "⅜", "½", "⅝", "¾", "⅞"]

export default function QuiltBindingCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [unit, setUnit] = useState<Unit>("in")
  const [plans, setPlans] = useState(() => ({
    in: initial("in", lang),
    cm: initial("cm", lang),
  }))
  const example = sample(unit, lang)
  const input = plans[unit]
  const update = (next: Values) => setPlans({ ...plans, [unit]: next })
  const { result, errors, message } = calculate(input, unit, lang)
  const missing = fields.filter((key) => !input[key].trim())
  const fmt = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumFractionDigits: 3,
  }).format
  const length = (n: number) => fmt(n / 1000) + " " + unit
  const yards = (n: number) =>
    (n >= 8 ? fmt(Math.floor(n / 8)) : "") + fractions[n % 8] + " yd"
  const rows = result
    ? ([
        [m.cut, fmt(result.count)],
        [m.size, fmt(result.strip / 1000) + " × " + length(result.fabric)],
        [m.buy, yards(result.eighths) + " / " + fmt(result.tenths / 10) + " m"],
        [m.minimum, length(result.minimum)],
        [m.perimeter, length(result.perimeter)],
        [m.target, length(result.target)],
        [m.joined, length(result.joined)],
      ] as const)
    : []
  const copy = rows
    .map(
      ([label, value]) =>
        label +
        ": " +
        (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
    )
    .join("\n")
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 grid-cols-2 gap-x-4 gap-y-1.5 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="col-span-2 mb-2 flex flex-wrap items-center justify-between gap-2">
          <Label htmlFor={id + "unit"}>{m.unit}</Label>
          <select
            dir="ltr"
            id={id + "unit"}
            value={unit}
            onChange={(e) => setUnit(e.target.value as Unit)}
            className="h-10 rounded-md border border-input bg-background px-3"
          >
            <option>in</option>
            <option>cm</option>
          </select>
        </div>
        {fields.map((key) => {
          const error = errors[key]
          return (
            <div
              key={key}
              className={
                "row-span-3 grid min-w-0 grid-rows-subgrid " +
                (key === "extra" ? "col-span-2" : "")
              }
            >
              <Label className="block self-end leading-snug" htmlFor={id + key}>
                {m[key]} <bdi>({unit})</bdi>
              </Label>
              <Input
                name={key}
                dir="ltr"
                id={id + key}
                inputMode="decimal"
                autoComplete="off"
                className="h-11 min-w-0 tabular-nums md:text-base"
                value={input[key]}
                placeholder={example[key]}
                aria-invalid={!!error}
                aria-describedby={error ? id + key + "error" : undefined}
                onChange={(e) => update({ ...input, [key]: e.target.value })}
              />
              {error && (
                <p
                  role="alert"
                  id={id + key + "error"}
                  className="text-sm text-destructive"
                >
                  {m[error]}{" "}
                  {error !== "narrow" && (
                    <bdi dir="ltr" className="whitespace-nowrap">
                      2½ = {fmt(2.5)}
                    </bdi>
                  )}
                </p>
              )}
            </div>
          )
        })}
        <p className="col-span-2 text-sm text-muted-foreground">{m.hint}</p>
        <div className="col-span-2 mt-2 flex flex-wrap gap-2">
          <Button
            variant="outline"
            className={action}
            onClick={() => update(example)}
          >
            {m.example}
          </Button>
          <Button
            variant="ghost"
            className={action}
            onClick={() => update(initial(unit, lang))}
          >
            {m.reset}
          </Button>
        </div>
      </fieldset>
      {Object.keys(errors).length === 0 && (
        <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
          <div role="status" className="min-w-0 tabular-nums">
            {message === "limit" ? (
              <p className="text-destructive">{m.limit}</p>
            ) : message === "empty" ? (
              <p className="text-muted-foreground">
                {missing.some((key) => key !== "width" && key !== "length")
                  ? missing.map((key) => m[key]).join(" · ") + " …"
                  : m.empty}
              </p>
            ) : (
              <dl className="grid gap-3">
                {rows.map(([label, value], i) => (
                  <div
                    key={label}
                    className={
                      "flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 " +
                      (i === 3 ? "border-t pt-4" : "")
                    }
                  >
                    <dt className="text-sm text-muted-foreground">{label}</dt>
                    <dd
                      dir="ltr"
                      className={
                        i === 0 || i === 2
                          ? "text-xl font-semibold"
                          : "font-medium"
                      }
                    >
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
          {result && (
            <>
              <p className="text-sm text-muted-foreground">{m.note}</p>
              <ToolCopyButton
                key={copy}
                className={action}
                value={copy}
                copyLabel={m.copy}
                copiedLabel={m.copied}
                failedLabel={m.failed}
              />
            </>
          )}
        </div>
      )}
    </div>
  )
}
