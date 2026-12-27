import { useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { writeCsv } from "@workspace/record-csv"
import { scale, type Plan, type Unit } from "./plan"
import type { Messages } from "./client"

export const colors = [
  "#22776f",
  "#d59243",
  "#995272",
  "#5889af",
  "#a65031",
  "#869450",
]
function Preview({ plan, label }: { plan: Plan; label: string }) {
  const pattern = useId()
  const { finishedWidth: w, finishedHeight: h } = plan.outer
  const side = plan.first === "sides"
  const step = Math.min(w, h) / 10
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={[0, 0, w, h].join(" ")}
      className="mx-auto max-h-64 w-full"
      direction="ltr"
    >
      <defs>
        <pattern
          id={pattern}
          patternUnits="userSpaceOnUse"
          width={step}
          height={step}
        >
          <rect width={step} height={step} fill="#fff5de" />
          <path
            d={"M0 0L" + step + " " + step + "M0 " + step + "L" + step + " 0"}
            fill="none"
            stroke="#dfcba9"
            strokeWidth={step / 24}
          />
        </pattern>
      </defs>
      <rect width={w} height={h} fill={"url(#" + pattern + ")"} />
      {plan.layers.map((layer, i) => {
        const {
          finishedWidth: width,
          finishedHeight: height,
          border: b,
        } = layer
        const x = side ? 0 : b,
          y = side ? b : 0
        return (
          <g
            key={i}
            fill={colors[i]}
            transform={
              "translate(" + (w - width) / 2 + " " + (h - height) / 2 + ")"
            }
          >
            <rect x={0} y={y} width={b} height={height - 2 * y} />
            <rect x={width - b} y={y} width={b} height={height - 2 * y} />
            <g fillOpacity={0.84}>
              <rect x={x} y={0} width={width - 2 * x} height={b} />
              <rect x={x} y={height - b} width={width - 2 * x} height={b} />
            </g>
          </g>
        )
      })}
    </svg>
  )
}
function sheet(plan: Plan, unit: Unit, m: Messages) {
  const size = (label: string) => label + " (" + unit + ")"
  const dims = (w: number, h: number) => w / scale + " × " + h / scale
  const pairHeaders = plan.layers[0]!.pairs.flatMap((pair) =>
    [size(m.joined), m.full, size(m.short)].map(
      (label) => m[pair.name] + " (×2) · " + label
    )
  )
  return writeCsv(
    [
      m.border,
      size(m.borders),
      size(m.fabric),
      size(m.seam),
      size(m.cut),
      m.strips,
      size(m.required),
      m.buy + " (yd)",
      m.buy + " (m)",
      ...pairHeaders,
      size(m.subcuts),
      size(m.raw),
      size(m.finished),
    ],
    plan.layers.map((l, i) => [
      i + 1,
      l.border / scale,
      plan.fabric / scale,
      plan.seam / scale,
      l.cut / scale,
      l.strips,
      l.required / scale,
      l.eighths / 8,
      l.tenths / 10,
      ...l.pairs.flatMap((p) => [p.joined / scale, p.full, p.short / scale]),
      l.subcuts.map((row) => row.map((v) => v / scale).join(" + ")).join("\n"),
      dims(l.width, l.height),
      dims(l.finishedWidth, l.finishedHeight),
    ])
  )
}
const card = "grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5"
function Detail({ name, value }: { name: string; value: string }) {
  return (
    <div className="flex flex-wrap justify-between gap-x-3 gap-y-0.5">
      <dt>{name}</dt>
      <dd className="font-medium tabular-nums">
        <bdi dir="ltr">{value}</bdi>
      </dd>
    </div>
  )
}
export function Results({
  plan,
  unit,
  lang,
  m,
  ready,
}: {
  plan: Plan
  unit: Unit
  lang: string
  m: Messages
  ready: boolean
}) {
  const [failed, setFailed] = useState<Plan>()
  const fmt = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumFractionDigits: 4,
  }).format
  const size = (n: number) => fmt(n / scale) + " " + unit
  const dims = (w: number, h: number) => fmt(w / scale) + " × " + size(h)
  function save() {
    try {
      downloadBlob(
        new Blob(["\uFEFF", sheet(plan, unit, m)], {
          type: "text/csv;charset=utf-8",
        }),
        "quilt-borders.csv"
      )
      setFailed(undefined)
    } catch {
      setFailed(plan)
    }
  }
  return (
    <div className="grid min-w-0 gap-4">
      <section className={card + " @container"}>
        <h2 className="font-medium">{m.preview}</h2>
        <div className="grid min-w-0 items-center gap-4 @min-[26rem]:grid-cols-[2fr_3fr]">
          <Preview label={m.preview} plan={plan} />
          <dl className="grid min-w-0 gap-3" aria-live="polite">
            {(["raw", "finished"] as const).map((k) => (
              <div key={k}>
                <dt className="text-sm text-muted-foreground">{m[k]}</dt>
                <dd className="text-lg font-semibold tabular-nums">
                  <bdi dir="ltr">
                    {k === "raw"
                      ? dims(plan.outer.width, plan.outer.height)
                      : dims(
                          plan.outer.finishedWidth,
                          plan.outer.finishedHeight
                        )}
                  </bdi>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-3">
          <h2 className="font-medium">{m.cuts}</h2>
          <Button
            className="h-auto min-h-11 max-w-full whitespace-normal"
            disabled={!ready}
            onClick={save}
          >
            <Download />
            {m.download}
          </Button>
        </div>
        {failed === plan && (
          <p role="alert" className="text-sm text-destructive">
            {m.failed}
          </p>
        )}
        <p className="text-sm">{m.assembly}</p>
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </section>
      {plan.layers.map((layer, i) => (
        <section key={i} className={card + " @container text-sm"}>
          <h3 className="flex flex-wrap items-center gap-2 text-base font-medium">
            <span
              className="size-3 rounded-sm"
              style={{ backgroundColor: colors[i] }}
            />
            {m.border} {fmt(i + 1)} · <bdi dir="ltr">{size(layer.border)}</bdi>
          </h3>
          <dl className="grid min-w-0 gap-1">
            <Detail name={m.cut} value={size(layer.cut)} />
            <Detail name={m.strips} value={fmt(layer.strips)} />
            <Detail name={m.required} value={size(layer.required)} />
            <Detail
              name={m.buy}
              value={
                fmt(layer.eighths / 8) +
                " yd / " +
                fmt(layer.tenths / 10) +
                " m"
              }
            />
          </dl>
          <div className="grid min-w-0 gap-2 @min-[30rem]:grid-cols-2">
            {layer.pairs.map((p) => (
              <div
                key={p.name}
                className="grid content-start gap-2 rounded-lg bg-muted p-3"
              >
                <h4 className="font-medium">
                  {m[p.name]} <bdi dir="ltr">× {fmt(2)}</bdi>
                </h4>
                <dl className="grid gap-1">
                  <Detail name={m.joined} value={size(p.joined)} />
                  <Detail name={m.full} value={fmt(p.full)} />
                  <Detail
                    name={m.short}
                    value={p.short ? size(p.short) : "—"}
                  />
                </dl>
              </div>
            ))}
          </div>
          {layer.subcuts.length > 0 && (
            <div className="grid gap-1">
              <h4 className="font-medium">{m.subcuts}</h4>
              <p className="text-muted-foreground">{m.subcutHint}</p>
              {layer.subcuts.map((row, j) => (
                <p key={j} className="tabular-nums">
                  <bdi dir="ltr">
                    {row.map((n) => fmt(n / scale)).join(" + ")} {unit}
                  </bdi>
                </p>
              ))}
            </div>
          )}
        </section>
      ))}
    </div>
  )
}
