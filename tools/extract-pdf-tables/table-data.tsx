import { useEffect, useRef, useState } from "react"
import { CopyTableButton } from "@workspace/ui/components/tool/copy-table-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, LoaderCircle } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type { Part } from "./pages"
import type { Messages } from "./types"

type Format = "csv" | "xlsx"
const pageSize = 100
export function TableData({
  parts,
  messages,
  fileName,
}: {
  parts: Part[]
  messages: Messages
  fileName: string
}) {
  const pending = useRef<AbortController>(null)
  useEffect(() => () => pending.current?.abort(), [])
  const [saving, setSaving] = useState<Format | null>(null)
  const [exportError, setExportError] = useState(false)
  const [visible, setVisible] = useState(pageSize)
  const first = parts[0]!.page
  const last = parts.at(-1)!.page
  const combined = parts.length > 1
  const rows = parts.flatMap((p) => p.rows)
  const downloads = [
    { format: "xlsx", label: messages.downloadExcel, variant: "default" },
    { format: "csv", label: messages.downloadCsv, variant: "outline" },
  ] as const
  async function download(format: Format) {
    const request = new AbortController()
    pending.current = request
    setSaving(format)
    setExportError(false)
    try {
      const { exportTable } = await import("./core/export")
      const blob = await exportTable(rows, format)
      if (request.signal.aborted) return
      const stem = fileName.replace(/\.pdf$/i, "")
      const name = combined ? "pages-" + first + "-" + last : "page-" + first
      downloadBlob(blob, stem + "-" + name + "-table." + format)
    } catch {
      setExportError(true)
    } finally {
      setSaving(null)
    }
  }
  let remaining = visible
  return (
    <>
      {combined && (
        <p role="status" className="text-sm font-medium">
          {messages.combined
            .replace("{first}", String(first))
            .replace("{last}", String(last))
            .replace("{rows}", String(rows.length))}
        </p>
      )}
      <div
        role="region"
        aria-label={messages.tablePreview}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling in the table preview.
        tabIndex={0}
        dir="ltr"
        className="max-h-[34rem] overflow-auto rounded-lg border focus-visible:outline-2 focus-visible:outline-ring"
      >
        <table className="min-w-full border-separate border-spacing-0 text-sm">
          {parts.map((part) => {
            if (remaining <= 0) return null
            const shown = part.rows.slice(0, remaining)
            remaining -= shown.length
            return (
              <tbody key={part.page}>
                {combined && (
                  <tr>
                    <th
                      scope="rowgroup"
                      className="bg-muted px-3 py-2 text-start"
                      colSpan={rows[0]!.length}
                    >
                      {messages.pageLabel.replace("{page}", String(part.page))}
                    </th>
                  </tr>
                )}
                {shown.map((row, index) => (
                  <tr key={index} className="odd:bg-muted/35">
                    {row.map((cell, column) => (
                      <td
                        key={column}
                        dir="auto"
                        className="min-w-20 border-e border-b px-3 py-2 align-top whitespace-pre-wrap last:border-e-0"
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            )
          })}
        </table>
      </div>
      {rows.length > visible && (
        <Button
          className="h-auto min-h-10 whitespace-normal"
          variant="outline"
          onClick={() => setVisible(visible + pageSize)}
        >
          {messages.showMore}
        </Button>
      )}
      <div className="flex flex-wrap gap-2">
        <CopyTableButton rows={() => rows} messages={messages} />
        {downloads.map(({ format, label, variant }) => (
          <Button
            key={format}
            type="button"
            variant={variant}
            disabled={Boolean(saving)}
            onClick={() => void download(format)}
            className="h-auto min-h-10 whitespace-normal"
          >
            {saving === format ? (
              <LoaderCircle className="animate-spin" aria-hidden="true" />
            ) : (
              <Download data-icon="inline-start" aria-hidden="true" />
            )}
            {label}
          </Button>
        ))}
      </div>
      {exportError && (
        <p role="alert" className="text-sm text-destructive">
          {messages.exportError}
        </p>
      )}
    </>
  )
}
