import { CopyTableButton } from "@workspace/ui/components/tool/copy-table-button"
import { useState } from "react"

import { outputName } from "@workspace/spreadsheet-conversion"
import { Button } from "@workspace/ui/components/ui/button"
import { CardHeader, CardTitle } from "@workspace/ui/components/ui/card"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Download, LoaderCircle, Plus } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import type { Messages } from "./types"

function columnLabel(index: number) {
  let name = ""
  for (let n = index + 1; n > 0; n = Math.floor((n - 1) / 26)) {
    name = String.fromCharCode(65 + ((n - 1) % 26)) + name
  }
  return name
}

export function EditableTable({
  imageName,
  rows,
  messages: m,
  onRows,
  busy,
}: {
  imageName: string
  rows: string[][]
  messages: Messages
  onRows: (rows: string[][]) => void
  busy: boolean
}) {
  const [exportStatus, setExportStatus] = useState<"saving" | "failed">()
  const columns = rows[0]!.map((_, index) => columnLabel(index))

  async function save() {
    setExportStatus("saving")
    try {
      const { makeWorkbook } = await import("./core/workbook")
      downloadBlob(
        makeWorkbook(rows),
        outputName(imageName, "(?:png|jpe?g|webp)")
      )
      setExportStatus(undefined)
    } catch {
      setExportStatus("failed")
    }
  }

  return (
    <ToolPanelCard className="min-w-0">
      <CardHeader className="flex flex-wrap items-center justify-between gap-3">
        <CardTitle>{m.result}</CardTitle>
        <Button
          type="button"
          className="max-sm:min-h-10"
          onClick={() => void save()}
          disabled={busy || exportStatus === "saving"}
        >
          {exportStatus === "saving" ? (
            <LoaderCircle className="animate-spin" aria-hidden="true" />
          ) : (
            <Download data-icon="inline-start" aria-hidden="true" />
          )}
          {m.download}
        </Button>
        <CopyTableButton rows={() => rows} messages={m} disabled={busy} />
      </CardHeader>
      <ToolPanelCardContent className="gap-3">
        <p className="text-sm text-muted-foreground">{m.editHint}</p>
        <div
          className="max-h-[28rem] overflow-auto rounded-lg border"
          dir="ltr"
        >
          <table
            className="w-full border-separate border-spacing-0 text-sm"
            aria-label={m.result}
          >
            <thead className="sticky top-0 z-10 bg-muted text-muted-foreground">
              <tr>
                <td className="border-e border-b" />
                {columns.map((column) => (
                  <th
                    key={column}
                    scope="col"
                    className="border-e border-b px-2 py-1.5 font-medium last:border-e-0"
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) => (
                <tr key={rowIndex} className="odd:bg-muted/25">
                  <th
                    scope="row"
                    className="w-9 border-e border-b bg-muted px-2 text-center font-medium text-muted-foreground"
                  >
                    {rowIndex + 1}
                  </th>
                  {row.map((value, columnIndex) => (
                    <td
                      key={columnIndex}
                      className="border-e border-b p-0 last:border-e-0"
                    >
                      <textarea
                        rows={value.split("\n").length}
                        dir="auto"
                        value={value}
                        readOnly={busy}
                        aria-label={m.cell.replace(
                          "{address}",
                          `${columns[columnIndex]}${rowIndex + 1}`
                        )}
                        className="block field-sizing-content max-h-32 min-h-10 w-full min-w-15 resize-none bg-transparent px-1.5 py-2 text-base outline-none focus-visible:bg-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset sm:min-w-20 sm:px-2 sm:text-sm"
                        onChange={(event) => {
                          const next = rows.slice()
                          next[rowIndex] = row.slice()
                          next[rowIndex]![columnIndex] =
                            event.currentTarget.value
                          onRows(next)
                        }}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={busy}
            onClick={() => onRows([...rows, columns.map(() => "")])}
          >
            <Plus data-icon="inline-start" aria-hidden="true" />
            {m.addRow}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={busy}
            onClick={() => onRows(rows.map((row) => [...row, ""]))}
          >
            <Plus data-icon="inline-start" aria-hidden="true" />
            {m.addColumn}
          </Button>
        </div>
        {exportStatus === "failed" && (
          <p role="alert" className="text-sm text-destructive">
            {m.downloadFailed}
          </p>
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
