import { useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { writeCsv } from "@workspace/record-csv"
import type { Messages } from "./client"
import { scale, type Plan, type Unit } from "./plan"

import { Preview, colors } from "./preview"

type Pattern = Plan["materials"][number]["patterns"][number]
function describe(pattern: Pattern, format: (n: number) => string) {
  return pattern.cuts
    .map((c) => format(c.quantity) + " × " + format(c.size / scale))
    .join(" + ")
}

function sheet(plan: Plan, unit: Unit, m: Messages) {
  const size = (key: string) => key + " (" + unit + ")"
  const dims = (w: number, h: number) => w / scale + " × " + h / scale
  const { cut, seam, fabric, finishedWidth: w, finishedHeight: h } = plan
  return writeCsv(
    [
      m.piece,
      m.quantity,
      size(m.size),
      m.full,
      size(m.short),
      size(m.seam),
      size(m.fabric),
      size(m.cut),
      m.strips,
      size(m.required),
      m.buy + " (yd)",
      m.buy + " (m)",
      m.times + " · " + size(m.subcuts),
      size(m.finished),
      size(m.raw),
    ],
    plan.materials.flatMap((mat) =>
      mat.pieces.map((p, i) => [
        m[p.name],
        p.quantity,
        dims(cut, p.size),
        p.full,
        p.short / scale,
        seam / scale,
        fabric / scale,
        cut / scale,
        i ? "" : mat.strips,
        i ? "" : mat.required / scale,
        i ? "" : mat.eighths / 8,
        i ? "" : mat.tenths / 10,
        i
          ? ""
          : mat.patterns
              .map((row) => row.times + " × (" + describe(row, String) + ")")
              .join("\n"),
        dims(w, h),
        dims(w + 2 * seam, h + 2 * seam),
      ])
    )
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
  const { finishedWidth: w, finishedHeight: h, seam, cut } = plan
  function save() {
    try {
      downloadBlob(
        new Blob(["\uFEFF", sheet(plan, unit, m)], {
          type: "text/csv;charset=utf-8",
        }),
        "quilt-sashing.csv"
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
          <Preview plan={plan} label={m.preview} />
          <dl className="grid min-w-0 gap-2 text-sm" aria-live="polite">
            <Detail name={m.blocks} value={fmt(plan.columns * plan.rows)} />
            <Detail name={m.finished} value={dims(w, h)} />
            <Detail name={m.raw} value={dims(w + 2 * seam, h + 2 * seam)} />
            {plan.materials.map((mat) => (
              <Detail
                key={mat.name}
                name={m[mat.name]}
                value={
                  fmt(mat.eighths / 8) + " yd / " + fmt(mat.tenths / 10) + " m"
                }
              />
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
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </section>
      {plan.materials.map((mat) => (
        <section key={mat.name} className={card + " @container text-sm"}>
          <h3 className="flex items-center gap-2 text-base font-medium">
            <span
              className="size-3 shrink-0 rounded-sm"
              style={{ backgroundColor: colors[mat.name] }}
            />
            {m[mat.name]}
          </h3>
          <dl className="grid min-w-0 gap-1">
            <Detail name={m.cut} value={size(cut)} />
            <Detail name={m.strips} value={fmt(mat.strips)} />
            <Detail name={m.required} value={size(mat.required)} />
            <Detail
              name={m.buy}
              value={
                fmt(mat.eighths / 8) + " yd / " + fmt(mat.tenths / 10) + " m"
              }
            />
          </dl>
          <div className="grid min-w-0 gap-2 @min-[30rem]:grid-cols-2">
            {mat.pieces.map((p) => (
              <div
                key={p.name}
                className="grid content-start gap-2 rounded-lg bg-muted p-3 only:col-span-full"
              >
                <h4 className="font-medium">
                  {m[p.name]} <bdi dir="ltr">× {fmt(p.quantity)}</bdi>
                </h4>
                <dl className="grid gap-1">
                  <Detail name={m.size} value={dims(cut, p.size)} />
                  {p.size > plan.fabric && (
                    <>
                      <Detail name={m.full} value={fmt(p.full)} />
                      <Detail
                        name={m.short}
                        value={p.short ? size(p.short) : "—"}
                      />
                    </>
                  )}
                </dl>
              </div>
            ))}
          </div>
          {mat.pieces.some((p) => p.size > plan.fabric) && <p>{m.join}</p>}
          {!!mat.patterns.length && (
            <div className="grid gap-2">
              <h4 className="font-medium">{m.subcuts}</h4>
              <p className="text-muted-foreground">{m.plan}</p>
              {mat.patterns.map((row, i) => (
                <div
                  key={i}
                  className="flex flex-wrap justify-between gap-x-4 border-t pt-2 tabular-nums"
                >
                  <span>
                    {m.times} <bdi>{fmt(row.times)}</bdi>
                  </span>
                  <bdi dir="ltr" className="font-medium">
                    {describe(row, fmt)} {unit}
                  </bdi>
                </div>
              ))}
            </div>
          )}
        </section>
      ))}
    </div>
  )
}
