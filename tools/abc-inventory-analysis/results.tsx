/// <reference lib="es2023.intl" />
import type { Decimal } from "decimal.js"
import { serializeCsvRow } from "@workspace/record-csv/table"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { Download } from "@workspace/ui/icons"
import { classify, type Item } from "./core/analysis"
import type { Messages } from "./client"

export function Results({
  m,
  lang,
  items,
  total,
  limits,
}: {
  m: Messages
  lang: string
  items: Item[]
  total: Decimal
  limits: { low: Decimal; high: Decimal }
}) {
  const { ranked, groups } = classify(items, total, limits)
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 20 })
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 2,
  })
  const tiny = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 3,
    notation: "scientific",
  })
  const format = (v: Decimal) =>
    (v.gt(0) && v.lt("1e-20") ? tiny : number).format(
      v.toFixed() as `${number}`
    )
  function share(v: Decimal) {
    const fraction = v.div(total)
    if (v.gt(0) && fraction.lt(0.0001)) return "<" + percent.format(0.0001)
    if (v.lt(total) && fraction.gt(0.9999)) return ">" + percent.format(0.9999)
    return percent.format(fraction.toNumber())
  }
  const headings = [m.sku, m.grade, m.value, m.share, m.cumulative]
  const pct = (v: Decimal) =>
    v.times(100).div(total).toSignificantDigits(10).toFixed() + "%"
  function serialize(separator: string) {
    const decimal =
      separator === "\t"
        ? number.formatToParts(1.5).find((p) => p.type === "decimal")!.value
        : "."
    const rows = ranked.map((r) => [
      r.safe,
      r.grade,
      r.value.toFixed().replace(".", decimal),
      pct(r.value).replace(".", decimal),
      pct(r.running).replace(".", decimal),
    ])
    return [headings, ...rows]
      .map((row) => serializeCsvRow(row, separator))
      .join("\r\n")
  }
  return (
    <section className="grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-card p-4 sm:p-5 lg:col-span-2">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-medium">{m.ranking}</h2>
        <div className="flex flex-wrap items-center gap-2">
          <ToolCopyButton
            value={() => serialize("\t")}
            size="default"
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
          <Button
            onClick={() =>
              downloadBlob(
                new Blob(["\uFEFF", serialize(",")], {
                  type: "text/csv;charset=utf-8",
                }),
                "abc-inventory.csv"
              )
            }
          >
            <Download />
            {m.download}
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4" role="status">
        <div className="grid content-start gap-1 rounded-lg bg-muted p-3">
          <span className="text-sm text-muted-foreground">{m.total}</span>
          <bdi className="font-semibold tabular-nums">{format(total)}</bdi>
          <span className="text-sm">
            {m.items} · {items.length.toLocaleString(lang)}
          </span>
        </div>
        {groups.map((g) => (
          <div
            key={g.grade}
            className="grid content-start gap-1 rounded-lg border p-3"
          >
            <div className="flex flex-wrap justify-between gap-1 text-sm">
              <strong>{g.grade}</strong>
              <bdi dir="ltr">{share(g.value)}</bdi>
            </div>
            <bdi className="font-semibold tabular-nums">{format(g.value)}</bdi>
            <span className="text-sm text-muted-foreground">
              {m.items} · {g.count.toLocaleString(lang)}
            </span>
          </div>
        ))}
      </div>
      {items.length > 50 && (
        <p className="text-sm text-muted-foreground">{m.preview}</p>
      )}
      {items.some((item) => item.safe !== item.sku) && (
        <p className="text-sm">{m.warning}</p>
      )}
      <div
        role="region"
        aria-label={m.ranking}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Keyboard scrolling for wide or long tables.
        tabIndex={0}
        className="max-h-96 overflow-auto rounded-lg focus-visible:ring-2 focus-visible:ring-ring"
      >
        <table className="w-full text-end text-xs tabular-nums sm:min-w-[32rem] sm:text-sm [&_td]:max-w-56 [&_td]:border-b [&_td]:px-1 [&_td]:py-3 sm:[&_td]:px-3 [&_td:not(:first-child)]:whitespace-nowrap [&_th]:bg-muted [&_th]:px-1 [&_th]:py-3 [&_th]:text-end [&_th]:[overflow-wrap:normal] [&_th]:hyphens-auto sm:[&_th]:px-3 [&_tr>*:first-child]:text-start [&_tr>*:nth-child(2)]:text-center">
          <thead className="sticky top-0">
            <tr>
              {headings.map((h) => (
                <th key={h} scope="col">
                  <bdi>{h}</bdi>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ranked.slice(0, 50).map((r) => (
              <tr key={r.sku}>
                <td className="min-w-11 whitespace-pre-wrap">
                  <bdi>{r.sku}</bdi>
                </td>
                <td className="font-semibold">{r.grade}</td>
                <td>
                  <bdi>{format(r.value)}</bdi>
                </td>
                <td>
                  <bdi dir="ltr">{share(r.value)}</bdi>
                </td>
                <td>
                  <bdi dir="ltr">{share(r.running)}</bdi>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
