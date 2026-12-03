import { useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, FileText, X } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { readForm } from "./core/read-form"
import { exportWorkbook, fitsExcel, formColumns } from "./core/workbook"
import { WorkbookPreview } from "./preview"
import type { Entry, Messages, WorkbookRow } from "./types"

export default function PdfFormsToExcel({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [entries, setEntries] = useState<Entry[]>([])
  const [exporting, setExporting] = useState(false)
  const [exportFailed, setExportFailed] = useState(false)
  const nextId = useRef(0)
  const format = new Intl.NumberFormat(lang)
  const filesLabel = m.files.replace("{count}", format.format(entries.length))
  const rows: WorkbookRow[] = entries.filter((entry) => entry.state === "ready")
  const columns = formColumns(rows, m.source)
  const reading = entries.some(({ state }) => state === "read")
  const tooLarge = !fitsExcel(rows, columns)

  async function addFiles(files: File[]) {
    const added = files.map((file) => ({
      id: nextId.current++,
      name: file.name,
      state: "read" as const,
    }))
    setExportFailed(false)
    setEntries((current) => [...current, ...added])
    for (const [index, file] of files.entries()) {
      const result = await readForm(file)
      const { id, name } = added[index]!
      setEntries((current) =>
        current.map((entry) =>
          entry.id === id ? { id, name, ...result } : entry
        )
      )
    }
  }

  async function save() {
    setExportFailed(false)
    setExporting(true)
    try {
      downloadBlob(
        await exportWorkbook(rows, columns),
        "pdf-form-responses.xlsx"
      )
    } catch {
      setExportFailed(true)
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <FileDropPicker
        name={entries.length ? filesLabel : ""}
        accept=".pdf,application/pdf"
        formats="PDF"
        icon={FileText}
        labels={{
          chooseFile: m.choose,
          changeFile: m.add,
          dropHint: m.drop,
          privacy: m.local,
        }}
        onFiles={addFiles}
      />
      {entries.length > 0 && (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-3">
            <ul
              className="max-h-44 divide-y overflow-auto rounded-md border"
              aria-label={filesLabel}
            >
              {entries.map((entry) => (
                <li
                  key={entry.id}
                  className="flex min-w-0 items-center gap-2 px-3 py-2"
                >
                  <FileText
                    className="size-4 shrink-0 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <div className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-3 gap-y-0.5 text-sm">
                    <span className="min-w-0 flex-1 basis-36 font-medium wrap-anywhere">
                      <bdi>{entry.name}</bdi>
                    </span>
                    <span className="basis-36 text-muted-foreground">
                      {m[entry.state]}
                    </span>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="size-11 shrink-0 sm:size-8"
                    disabled={exporting}
                    aria-label={m.remove.replace("{name}", () => entry.name)}
                    onClick={() => {
                      setExportFailed(false)
                      setEntries((current) =>
                        current.filter(({ id }) => id !== entry.id)
                      )
                    }}
                  >
                    <X aria-hidden="true" />
                  </Button>
                </li>
              ))}
            </ul>
            <p className="sr-only" role="status">
              {reading
                ? m.read
                : m.dimensions
                    .replace("{rows}", format.format(rows.length))
                    .replace("{fields}", format.format(columns.fields.length))}
            </p>
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
      {rows.length > 0 && (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <h2 className="text-lg font-semibold">{m.preview}</h2>
                <p className="text-sm text-muted-foreground">
                  {m.dimensions
                    .replace("{rows}", format.format(rows.length))
                    .replace("{fields}", format.format(columns.fields.length))}
                </p>
              </div>
              <Button
                type="button"
                className="min-h-11 sm:min-h-9"
                onClick={save}
                disabled={reading || exporting || tooLarge}
              >
                <Download data-icon="inline-start" aria-hidden="true" />
                {exporting ? m.exporting : m.download}
              </Button>
            </div>
            {(exportFailed || tooLarge) && (
              <p role="alert" className="text-sm text-destructive">
                {tooLarge ? m.excelLimit : m.exportError}
              </p>
            )}
            <WorkbookPreview
              rows={rows}
              columns={columns}
              messages={m}
              format={format}
            />
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
    </div>
  )
}
