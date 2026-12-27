import { useState } from "react"
import { writeCsv } from "@workspace/record-csv"
import { Button } from "@workspace/ui/components/ui/button"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { Download } from "@workspace/ui/icons"
import type { Plan } from "./core/layout"
import type { Messages } from "./client"

function Dimension({ value }: { value: Plan["total"] }) {
  return (
    <span className="inline-flex max-w-full flex-wrap justify-end gap-x-2 tabular-nums">
      <bdi dir="ltr" className="font-medium">
        {value.mm} mm
      </bdi>{" "}
      <bdi dir="ltr" className="text-muted-foreground">
        {value.inch} in
      </bdi>
    </span>
  )
}

function view(plan: Plan, m: Messages) {
  const { x, y, full } = plan
  const across = full ? [{ offset: 0 }] : x.marks.slice(0, -1)
  const down = full ? y.marks.slice(0, -1) : [{ offset: 0 }]
  return (
    <svg
      role="img"
      aria-label={m.preview + " · " + (full ? m.horizontal : m.vertical)}
      direction="ltr"
      viewBox="0 0 1 1"
      preserveAspectRatio="none"
      style={{ aspectRatio: plan.ratio, maxWidth: 420 * plan.ratio }}
      className="mx-auto w-full bg-stone-100 dark:bg-stone-800"
    >
      <g className="fill-sky-700 dark:fill-sky-400">
        {y.marks.map((row, i) => (
          <g key={i}>
            {across.map((col, j) => (
              <rect
                key={j}
                x={full ? 0 : col.offset + x.thickness}
                y={row.offset}
                width={full ? 1 : x.gap}
                height={y.thickness}
              />
            ))}
          </g>
        ))}
      </g>
      <g className="fill-amber-700 dark:fill-amber-400">
        {x.marks.map((col, i) => (
          <g key={i}>
            {down.map((row, j) => (
              <rect
                key={j}
                x={col.offset}
                y={full ? row.offset + y.thickness : 0}
                width={x.thickness}
                height={full ? y.gap : 1}
              />
            ))}
          </g>
        ))}
      </g>
    </svg>
  )
}

function sheet(plan: Plan, m: Messages) {
  const headings = [m.face, m.length, m.edge, m.center].flatMap((name) => [
    name + " (mm)",
    name + " (in)",
  ])
  const positions = (name: string, axis: Plan["x"]) =>
    axis.marks.map((mark, i) => [
      name,
      i + 1,
      "",
      "",
      "",
      "",
      "",
      ...mark.edge.raw,
      ...mark.center.raw,
    ])
  return writeCsv(
    [m.part, m.index, m.qty, ...headings],
    [
      ...plan.cuts.map((cut) => [
        m[cut.part],
        "",
        cut.qty,
        ...cut.face.raw,
        ...cut.length.raw,
        "",
        "",
        "",
        "",
      ]),
      ...positions(m.fromLeft, plan.x),
      ...positions(m.fromTop, plan.y),
    ]
  )
}

const card =
  "grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"
export function Results({
  plan,
  m,
  lang,
  ready,
}: {
  plan: Plan
  m: Messages
  lang: string
  ready: boolean
}) {
  const [failed, setFailed] = useState(false)
  const format = new Intl.NumberFormat(lang).format
  function save() {
    try {
      downloadBlob(
        new Blob(["\uFEFF", sheet(plan, m)], {
          type: "text/csv;charset=utf-8",
        }),
        "wall-paneling.csv"
      )
      setFailed(false)
    } catch {
      setFailed(true)
    }
  }
  return (
    <>
      <section className={card}>
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <h2 className="font-medium">{m.preview}</h2>
          <span className="text-sm">
            {m.openings} · {format(plan.openings)}
          </span>
        </div>
        {view(plan, m)}
        <dl className="grid gap-2 text-sm" aria-live="polite">
          {(["clearWidth", "clearHeight", "total"] as const).map((k) => (
            <div
              key={k}
              className="flex flex-wrap justify-between gap-x-3 gap-y-1"
            >
              <dt>{m[k]}</dt>
              <dd>
                <Dimension value={plan[k]} />
              </dd>
            </div>
          ))}
        </dl>
        <h2 className="border-t pt-3 font-medium">{m.cuts}</h2>
        {plan.cuts.map((cut) => (
          <div key={cut.part} className="grid gap-1 text-sm">
            <h3 className="flex items-center gap-2 font-medium">
              <span
                className={
                  cut.part === "rails"
                    ? "size-3 shrink-0 rounded-sm bg-sky-700 dark:bg-sky-400"
                    : "size-3 shrink-0 rounded-sm bg-amber-700 dark:bg-amber-400"
                }
              />
              {m[cut.part]} <bdi dir="ltr">× {format(cut.qty)}</bdi>
            </h3>
            <dl className="grid gap-1">
              {(["face", "length"] as const).map((k) => (
                <div
                  key={k}
                  className="flex flex-wrap justify-between gap-x-3 gap-y-1"
                >
                  <dt>{m[k]}</dt>
                  <dd>
                    <Dimension value={cut[k]} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
        <p className="text-sm text-muted-foreground">{m.note}</p>
        <Button
          disabled={!ready}
          className="h-auto min-h-11 w-full whitespace-normal"
          onClick={save}
        >
          <Download />
          {m.download}
        </Button>
        {failed && (
          <p role="alert" className="text-sm text-destructive">
            {m.failed}
          </p>
        )}
      </section>
      <section className={card + " lg:col-span-2"}>
        <h2 className="font-medium">{m.marks}</h2>
        <p className="text-sm text-muted-foreground">{m.guide}</p>
        <div className="grid items-start gap-4 md:grid-cols-2">
          {(["fromLeft", "fromTop"] as const).map((k) => (
            <table
              key={k}
              className="w-full table-fixed text-end text-sm tabular-nums [&_td]:p-1.5 [&_th]:p-1.5 [&_th]:text-end [&_th]:font-medium"
            >
              <caption className="pb-2 text-start font-medium">{m[k]}</caption>
              <thead className="bg-muted">
                <tr>
                  <th scope="col" className="w-12">
                    {m.index}
                  </th>
                  <th scope="col">{m.edge}</th>
                  <th scope="col">{m.center}</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {(k === "fromLeft" ? plan.x : plan.y).marks.map(
                  ({ edge, center }, i) => (
                    <tr key={i}>
                      <th scope="row">{format(i + 1)}</th>
                      <td>
                        <Dimension value={edge} />
                      </td>
                      <td>
                        <Dimension value={center} />
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          ))}
        </div>
      </section>
    </>
  )
}
