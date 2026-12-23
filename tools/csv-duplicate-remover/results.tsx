import { useMemo, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { Download } from "@workspace/ui/icons"
import { encodeCsv, type CsvFormat } from "@workspace/record-csv/table"
import { output, type partition } from "./core/ded"
import type { Messages } from "./client"
import { actions, panel } from "./style"

export function Results({
  m,
  lang,
  names,
  format,
  result,
}: {
  m: Messages
  lang: string
  names: string[] | undefined
  format: CsvFormat
  result: ReturnType<typeof partition>
}) {
  const [view, setView] = useState<"kept" | "removed">("kept")
  const rows = result[view]
  const { text, warning } = useMemo(
    () => output(rows, names, format),
    [rows, names, format]
  )
  const tsv = format.delimiter === "\t"
  function save() {
    const type = tsv ? "text/tab-separated-values" : "text/csv"
    downloadBlob(
      new Blob([encodeCsv(text, format)], { type: type + ";charset=utf-8" }),
      view + "." + format.extension
    )
  }
  return (
    <section className={panel}>
      <div role="status" className={actions}>
        {(["kept", "removed"] as const).map((k) => (
          <Button
            key={k}
            variant={view === k ? "secondary" : "outline"}
            aria-pressed={view === k}
            onClick={() => setView(k)}
          >
            {m[k]}{" "}
            <bdi className="tabular-nums">
              {result[k].length.toLocaleString(lang)}
            </bdi>
          </Button>
        ))}
      </div>
      {rows.length ? (
        <>
          <div
            dir="ltr"
            role="region"
            aria-label={m[view]}
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Enable keyboard scrolling of wide tables.
            tabIndex={0}
            className="max-h-96 overflow-auto rounded-lg focus-visible:ring-2 focus-visible:ring-ring"
          >
            <table
              dir="ltr"
              className="w-max min-w-full border-collapse text-sm whitespace-pre-wrap [&_td]:max-w-64 [&_td]:border [&_td]:p-2 [&_td]:align-top [&_th]:max-w-64 [&_th]:border [&_th]:bg-muted [&_th]:p-2 [&_th]:text-start"
            >
              {names && (
                <thead>
                  <tr>
                    {names.map((name, i) => (
                      <th scope="col" key={i} dir="auto">
                        {name}
                      </th>
                    ))}
                  </tr>
                </thead>
              )}
              <tbody>
                {rows.slice(0, 10).map((row, r) => (
                  <tr key={r}>
                    {row.map((cell, i) => (
                      <td key={i} dir="auto">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {rows.length > 10 && (
            <p className="text-sm text-muted-foreground">{m.preview}</p>
          )}
          {warning && <p className="text-sm">{m.warning}</p>}
        </>
      ) : (
        <p className="rounded-lg bg-muted p-4 text-center text-sm">{m.none}</p>
      )}
      <div className={actions}>
        <Button disabled={!text} onClick={save}>
          <Download />
          {m.download.replace("{format}", tsv ? "TSV" : "CSV")}
        </Button>
        <ToolCopyButton
          key={text}
          value={text}
          size="default"
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </div>
    </section>
  )
}
