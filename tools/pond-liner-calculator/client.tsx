import { useId, useState, useRef } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  blank,
  calculate,
  example,
  type Field,
  type Method,
  type Unit,
  type Plan,
} from "./core/liner"
import type english from "./messages/en.json"
export type Messages = typeof english
const card = "grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
const action = "h-auto min-h-11 max-w-full whitespace-normal"

export default function PondLinerCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [unit, setUnit] = useState<Unit>("metric")
  const [method, setMethod] = useState<Method>("estimate")
  const [plans, setPlans] = useState<Record<string, Plan>>(() => ({
    "metric-estimate": example("metric", lang),
  }))
  const key = unit + "-" + method
  const plan = plans[key] ?? blank
  function update(next: Plan) {
    setPlans({ ...plans, [key]: next })
  }
  const { errors, result: r } = calculate(plan, method, lang)
  const u = unit === "metric" ? "m" : "ft"
  const num = new Intl.NumberFormat(lang, { useGrouping: false }).format
  const area = new Intl.NumberFormat(lang, { maximumFractionDigits: 6 }).format
  const estimate = method === "estimate"
  const fields: Field[] = estimate
    ? ["length", "width", "depth", "edge", "roll"]
    : ["along", "across", "edge", "roll"]
  const rows: [string, string][] = []
  if (r) {
    rows.push(
      [m.sheet, num(r.length) + " × " + num(r.width) + " " + u],
      [m.area, area(r.area) + " " + u + "²"],
      [m.minimum, num(r.minimum) + " " + u]
    )
    if (r.cut && r.order)
      rows.push(
        [m.cut, num(r.cut) + " " + u],
        [m.order, area(r.order) + " " + u + "²"]
      )
  }
  const inputs = fields
    .filter((k) => plan[k].trim())
    .map((k) => [m[k], plan[k].trim() + " " + u] as const)
  const copy = r
    ? [
        m[method],
        ...[...inputs, ...rows].map(
          ([label, value]) =>
            label +
            " — " +
            (lang === "ar" || lang === "he"
              ? "\u2066" + value + "\u2069"
              : value)
        ),
        r.narrow ? m.narrow : "",
        m.note,
      ]
        .filter(Boolean)
        .join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <section className={card}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.method}</h2>
          <select
            aria-label={m.units}
            className="h-11 max-w-full rounded-md border bg-background px-2 text-base"
            value={unit}
            onChange={(e) => setUnit(e.target.value as Unit)}
          >
            <option value="metric">{m.metric}</option>
            <option value="us">{m.us}</option>
          </select>
        </div>
        <div className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1">
          {(["estimate", "contour"] as const).map((k) => (
            <Button
              key={k}
              variant={method === k ? "default" : "ghost"}
              aria-pressed={method === k}
              className={action + " h-full px-2"}
              onClick={() => setMethod(k)}
            >
              {m[k]}
            </Button>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          {estimate ? m.estimateHint : m.contourHint}
        </p>
        <div className="grid min-w-0 grid-cols-2 gap-x-3 gap-y-2">
          {fields.map((k, i) => (
            <div
              key={k}
              className={
                "row-span-3 grid min-w-0 grid-rows-subgrid " +
                (k === "roll" && estimate ? "col-span-full" : "")
              }
            >
              <label className="self-end text-sm font-medium" htmlFor={id + k}>
                {m[k]} <bdi>({u})</bdi>
              </label>
              <Input
                id={id + k}
                dir="ltr"
                inputMode="decimal"
                autoComplete="off"
                ref={i === 0 ? first : undefined}
                className="h-11 tabular-nums md:text-base"
                value={plan[k]}
                onChange={(e) =>
                  update({
                    ...plan,
                    [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                  })
                }
                aria-invalid={errors.has(k)}
                aria-describedby={errors.has(k) ? id + k + "error" : undefined}
              />
              {errors.has(k) && (
                <p
                  id={id + k + "error"}
                  className="text-sm text-destructive"
                  role="alert"
                >
                  {k === "edge" ? m.edgeError : m.invalid}
                </p>
              )}
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            className={action}
            onClick={() => update(example(unit, lang))}
          >
            <BookOpen />
            {m.example}
          </Button>
          <Button
            variant="ghost"
            className={action}
            disabled={!fields.some((k) => plan[k])}
            onClick={() => {
              update(blank)
              first.current?.focus()
            }}
          >
            <Eraser />
            {m.clear}
          </Button>
        </div>
      </section>
      <section className={card}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.sheet}</h2>
          <ToolCopyButton
            key={copy}
            className={action}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div role="status" className="grid min-w-0 gap-4 tabular-nums">
          <strong className="text-2xl sm:text-3xl">
            <bdi dir="ltr">{rows[0]?.[1] ?? "—"}</bdi>
          </strong>
          {r && (
            <dl className="grid gap-3">
              {rows.slice(1).map(([label, value]) => (
                <div
                  key={label}
                  className="flex flex-wrap items-baseline justify-between gap-2 border-t pt-3"
                >
                  <dt className="text-sm">{label}</dt>
                  <dd dir="ltr" className="text-lg font-semibold">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          )}
          {r?.narrow && (
            <p className="font-medium text-destructive">{m.narrow}</p>
          )}
          {!errors.size && (
            <p className="text-sm text-muted-foreground">
              {r ? m.note : m.empty}
            </p>
          )}
        </div>
      </section>
    </div>
  )
}
