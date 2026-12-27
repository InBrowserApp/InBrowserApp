/// <reference lib="es2023.intl" />
import { useId, useState } from "react"
import type Decimal from "decimal.js"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { RotateCcw } from "@workspace/ui/icons"
import {
  calculate,
  positions,
  fields,
  example,
  type Position,
} from "./core/payoff"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"

export default function OptionsProfitCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [position, setPosition] = useState<Position>("longCall")
  const [inputs, setInputs] = useState(example)
  const { result: r, errors } = calculate(inputs, position, lang)
  const format = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  })
  const show = (n: Decimal) => format.format(n.toFixed() as `${number}`)
  const net = r ? show(r.net) : ""
  const rows: [string, string][] = r
    ? [
        [r.buyer ? m.paid : m.received, show(r.cost)],
        [m.breakEven, r.breakEven ? show(r.breakEven) : m.none],
        [m.gain, r.gain ? show(r.gain) : m.unlimited],
        [m.loss, r.loss ? show(r.loss) : m.unlimited],
      ]
    : []
  function copyLine(label: string, value: string) {
    const rtl = lang === "ar" || lang === "he"
    return label + " — " + (rtl ? "\u2066" + value + "\u2069" : value)
  }
  const copy = r
    ? [
        m[position],
        ...fields.map((k) => copyLine(m[k], inputs[k])),
        copyLine(m.net, net),
        ...rows.map(([label, value]) => copyLine(label, value)),
      ].join("\n")
    : ""
  const chart = r?.chart
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <section className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label className="font-medium" htmlFor={id}>
            {m.position}
          </label>
          <Button
            variant="ghost"
            size="sm"
            className={action}
            onClick={() => {
              setInputs(example)
              setPosition("longCall")
            }}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        <select
          value={position}
          id={id}
          className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"
          onChange={(e) => setPosition(e.target.value as Position)}
        >
          {positions.map((key) => (
            <option key={key} value={key}>
              {m[key]}
            </option>
          ))}
        </select>
        <div className="grid grid-cols-2 gap-x-3 gap-y-2">
          {fields.map((k) => {
            const error = errors.get(k)
            return (
              <div
                className={
                  "row-span-3 grid min-w-0 grid-rows-subgrid" +
                  (k === "spot" ? " col-span-2" : "")
                }
                key={k}
              >
                <label
                  htmlFor={id + k}
                  className="self-end text-sm font-medium"
                >
                  {m[k]}
                </label>
                <Input
                  id={id + k}
                  inputMode={
                    k === "contracts" || k === "size" ? "numeric" : "decimal"
                  }
                  dir="ltr"
                  required
                  autoComplete="off"
                  value={inputs[k]}
                  aria-invalid={!!error}
                  aria-describedby={error ? id + k + "error" : undefined}
                  className="h-11 tabular-nums md:text-base"
                  onChange={(e) =>
                    setInputs({ ...inputs, [k]: e.target.value })
                  }
                />
                {error && (
                  <p
                    id={id + k + "error"}
                    role="alert"
                    className="text-sm text-destructive"
                  >
                    {m[error]}
                  </p>
                )}
              </div>
            )
          })}
        </div>
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </section>
      <section className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.net}</h2>
          <ToolCopyButton
            className={action}
            value={copy}
            key={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <p
          aria-live="polite"
          className={
            r
              ? "text-3xl font-semibold tabular-nums"
              : "text-sm text-muted-foreground"
          }
        >
          {r ? <bdi dir="ltr">{net}</bdi> : m.empty}
        </p>
        {chart && (
          <>
            <dl className="divide-y">
              {rows.map(([label, value]) => (
                <div
                  className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-2 first:pt-0"
                  key={label}
                >
                  <dt className="text-sm">{label}</dt>
                  <dd className="ms-auto font-semibold tabular-nums">
                    <bdi>{value}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
            <figure className="grid min-w-0 gap-2">
              <figcaption className="text-sm font-medium">{m.chart}</figcaption>
              <div
                dir="ltr"
                className="grid min-w-0 grid-cols-[fit-content(36%)_minmax(0,1fr)] gap-2 text-xs text-muted-foreground tabular-nums"
              >
                <div className="flex flex-col justify-between text-end">
                  <span>{show(chart.high)}</span>
                  <span>{show(chart.low)}</span>
                </div>
                <div className="relative mx-1 h-32 border-s border-b bg-muted/40">
                  <svg
                    aria-hidden="true"
                    className="size-full overflow-visible"
                    viewBox="0 0 1 1"
                    preserveAspectRatio="none"
                    fill="none"
                  >
                    <line
                      x1="0"
                      y1={chart.zero}
                      x2="1"
                      y2={chart.zero}
                      stroke="currentColor"
                      vectorEffect="non-scaling-stroke"
                      strokeDasharray="5 4"
                    />
                    <polyline
                      points={`0,${chart.start} ${chart.strike},${chart.kink} 1,${chart.end}`}
                      vectorEffect="non-scaling-stroke"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                      className="text-foreground"
                    />
                  </svg>
                  <span
                    className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-card bg-foreground ring-1 ring-foreground"
                    style={{
                      left: chart.spot * 100 + "%",
                      top: chart.net * 100 + "%",
                    }}
                  />
                </div>

                <div className="col-start-2 flex justify-between gap-3">
                  <span>{show(chart.left)}</span>
                  <span>{show(chart.right)}</span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">{m.guide}</p>
            </figure>
          </>
        )}
      </section>
    </div>
  )
}
