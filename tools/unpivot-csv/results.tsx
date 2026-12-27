import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { Download } from "@workspace/ui/icons"
import { exportsFor } from "./core/unpivot"
import type { Messages } from "./client"
import { actions, panel } from "./style"

export function Results({
  m,
  table,
  summary,
  filename = "unpivoted.csv",
}: {
  filename?: string
  m: Pick<
    Messages,
    "copy" | "copied" | "failed" | "download" | "preview" | "warning"
  >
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
                filename
              )
            }
          >
            <Download />
            {m.download}
          </Button>
        </div>
      </div>
      {table.length > 21 && (
        <p className="text-sm text-muted-foreground">{m.preview}</p>
      )}
      <div
        role="region"
        aria-label={summary}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Keyboard scrolling for wide tables.
        tabIndex={0}
        className="max-h-96 overflow-auto rounded-lg focus-visible:ring-2 focus-visible:ring-ring"
      >
        <table className="w-max min-w-full border-collapse text-sm [overflow-wrap:anywhere] tabular-nums [&_td]:max-w-64 [&_td]:border [&_td]:p-3 [&_td]:whitespace-pre-wrap [&_th]:max-w-64 [&_th]:border [&_th]:bg-muted [&_th]:p-3 [&_th]:text-start [&_th]:whitespace-pre-wrap">
          <thead className="sticky top-0 z-10">
            <tr>
              {table[0]!.map((s, i) => (
                <th key={i} scope="col">
                  <bdi>{s}</bdi>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.slice(1, 21).map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (
                  <td key={j}>
                    <bdi>{cell}</bdi>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {warning && <p className="text-sm">{m.warning}</p>}
    </section>
  )
}
