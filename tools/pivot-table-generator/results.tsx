import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { Download } from "@workspace/ui/icons"
import { exportsFor } from "./core/pivot"
import type { Messages } from "./client"
import { actions, panel } from "./style"

export function Results({
  m,
  table,
  summary,
}: {
  m: Messages
  table: string[][]
  summary: string
}) {
  const { tsv, csv, warning } = exportsFor(table)
  return (
    <section className={panel + " lg:col-span-2"}>
      <div className={actions + " justify-between"}>
        <h2 className="font-medium">
          <bdi role="status">{summary}</bdi>
        </h2>
        <div className={actions}>
          <ToolCopyButton
            key={tsv}
            value={tsv}
            size="default"
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
          <Button
            onClick={() =>
              downloadBlob(
                new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }),
                "pivot-table.csv"
              )
            }
          >
            <Download />
            {m.download}
          </Button>
        </div>
      </div>
      <div
        role="region"
        aria-label={summary}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Keyboard scrolling for wide tables.
        tabIndex={0}
        className="max-h-96 overflow-auto rounded-lg focus-visible:ring-2 focus-visible:ring-ring"
      >
        <table className="w-max min-w-full border-collapse text-sm tabular-nums [&_td]:border [&_td]:p-3 [&_td]:text-end [&_th]:max-w-64 [&_th]:border [&_th]:bg-muted [&_th]:p-3 [&_th]:text-end [&_th]:whitespace-pre-wrap [&_th:first-child]:sticky [&_th:first-child]:start-0 [&_th:first-child]:max-w-[min(35vw,14rem)] [&_th:first-child]:text-start">
          <thead className="sticky top-0 z-10">
            <tr>
              {table[0]!.map((s, i) => (
                <th key={i} scope="col">
                  <bdi>{s}</bdi>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="[&_tr:last-child]:bg-muted [&_tr:last-child]:font-semibold">
            {table.slice(1).map(([label, ...cells], i) => (
              <tr key={i}>
                <th scope="row">
                  <bdi>{label}</bdi>
                </th>
                {cells.map((s, j) => (
                  <td key={j}>
                    <bdi dir="ltr">{s}</bdi>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {warning && <p className="text-sm">{m.spreadsheet}</p>}
    </section>
  )
}
