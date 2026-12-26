import { useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { Diagram } from "./diagram"
import { fixed, type Layout, type Unit } from "./core/layout"
import type { Messages } from "./client"

export function Results({
  m,
  layout,
  unit,
  lang,
}: {
  m: Messages
  layout: Layout
  unit: Unit
  lang: string
}) {
  const [failed, setFailed] = useState(false)
  const [busy, setBusy] = useState(false)
  const format = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 8,
    useGrouping: false,
  })
  const headers = [
    m.number,
    m.angle + " (°)",
    "X (" + unit + ")",
    "Y (" + unit + ")",
  ]
  const rows = layout.positions.map((p) => [p.n, p.angle, p.x, p.y])
  function serialize(csv: boolean) {
    const delimiter = csv ? "," : "\t"
    const decimal = csv
      ? "."
      : format.formatToParts(1.5).find((part) => part.type === "decimal")!.value
    const values = rows.map((row) =>
      row.map((v) => fixed(v).replace(".", decimal))
    )
    return [headers, ...values].map((r) => r.join(delimiter)).join("\r\n")
  }
  async function exportDxf() {
    setFailed(false)
    setBusy(true)
    try {
      const { drawing } = await import("./dxf")
      downloadBlob(
        new Blob([drawing(layout, unit)], { type: "application/dxf" }),
        "bolt-circle.dxf"
      )
    } catch {
      setFailed(true)
    } finally {
      setBusy(false)
    }
  }
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4">
      <section className="grid min-w-0 grid-cols-1 gap-2 rounded-xl border bg-card p-4 sm:p-5">
        <h2 className="font-medium">{m.layout}</h2>
        <Diagram layout={layout} label={m.layout} />
        <dl
          role="status"
          className="grid grid-cols-1 gap-3 rounded-lg bg-muted p-3 sm:grid-cols-3"
        >
          {(["pcd", "spacing", "step"] as const).map((key) => (
            <div
              className="flex flex-wrap justify-between gap-1 sm:flex-col sm:justify-start"
              key={key}
            >
              <dt className="text-sm text-muted-foreground">
                {key === "step" ? m.pitch : m[key]}
              </dt>
              <dd className="font-medium tabular-nums">
                <bdi dir="ltr">
                  {format.format(layout[key])}
                  {key === "step" ? "°" : " " + unit}
                </bdi>
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="grid min-w-0 grid-cols-1 gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <h2 className="font-medium">{m.coordinates}</h2>
        <div className="flex flex-wrap gap-2">
          <ToolCopyButton
            value={() => serialize(false)}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
          <Button
            size="sm"
            variant="outline"
            onClick={() =>
              downloadBlob(
                new Blob(["\uFEFF", serialize(true)], {
                  type: "text/csv;charset=utf-8",
                }),
                "bolt-circle.csv"
              )
            }
          >
            <Download />
            {m.csv}
          </Button>
          {layout.hole > 0 && !layout.overlap && (
            <Button size="sm" disabled={busy} onClick={exportDxf}>
              <Download />
              {m.dxf}
            </Button>
          )}
        </div>
        {failed && (
          <p role="alert" className="text-sm text-destructive">
            {m.dxfError}
          </p>
        )}
        <div
          role="region"
          aria-label={m.coordinates}
          // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Keyboard scrolling for long coordinate tables.
          tabIndex={0}
          className="max-h-96 overflow-auto rounded-lg focus-visible:ring-2 focus-visible:ring-ring"
        >
          <table className="w-full text-end text-xs tabular-nums sm:text-sm [&_td]:border-b [&_td]:px-1 [&_td]:py-2 [&_td]:whitespace-nowrap sm:[&_td]:px-2 [&_th]:bg-muted [&_th]:px-1 [&_th]:py-2 [&_th]:text-end [&_th]:[overflow-wrap:normal] sm:[&_th]:px-2">
            <thead className="sticky top-0">
              <tr>
                {headers.map((h) => (
                  <th key={h} scope="col">
                    <bdi>{h}</bdi>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((v, i) => (
                    <td key={i}>
                      <bdi dir="ltr">{format.format(Number(fixed(v)))}</bdi>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
