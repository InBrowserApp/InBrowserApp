import { useEffect, useRef, useState } from "react"
import type { PDFDocumentProxy } from "pdfjs-dist"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { FileText, LoaderCircle } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { readGrid } from "./core/grid"
import { buildTable, suggestColumns, tokensInArea } from "./core/table"
import { openPdf, readPage, type TablePage } from "./pdf"
import { Preview } from "./preview"
import { TablePanel, type Format } from "./table-panel"
import type { Area, Grid, Messages, TextBox } from "./types"

type Session = { key: number; file: File; pdf: PDFDocumentProxy }
type Selection = {
  area: Area
  boxes: TextBox[]
  grid: Grid
  suggested: number[]
}

export default function ExtractPdfTables({ messages }: { messages: Messages }) {
  const pending = useRef<AbortController | null>(null)
  const active = useRef<AbortController | null>(null)
  const [session, setSession] = useState<Session>()
  const [opening, setOpening] = useState(false)
  const [error, setError] = useState(false)
  useEffect(
    () => () => {
      pending.current?.abort()
      active.current?.abort()
    },
    []
  )

  async function choose(file: File) {
    pending.current?.abort()
    const request = new AbortController()
    pending.current = request
    setOpening(true)
    setError(false)
    try {
      const pdf = await openPdf(file, request.signal)
      if (request.signal.aborted) return
      active.current?.abort()
      active.current = request
      setSession((old) => ({ key: (old?.key ?? 0) + 1, pdf, file }))
    } catch {
      if (!request.signal.aborted) setError(true)
    } finally {
      if (pending.current === request) {
        pending.current = null
        setOpening(false)
      }
    }
  }

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <FileDropPicker
        name={session?.file.name ?? ""}
        accept="application/pdf,.pdf"
        formats="PDF"
        icon={FileText}
        onFile={(file) => void choose(file)}
        labels={{
          chooseFile: messages.choosePdf,
          changeFile: messages.changePdf,
          dropHint: messages.dropPdf,
          privacy: session ? undefined : messages.localOnly,
        }}
      />
      {opening && (
        <p
          role="status"
          className="flex items-center gap-2 text-sm text-muted-foreground"
        >
          <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
          {messages.opening}
        </p>
      )}
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{messages.openError}</AlertDescription>
        </Alert>
      )}
      {session && (
        <Editor key={session.key} session={session} messages={messages} />
      )}
    </div>
  )
}

function Editor({
  session: { pdf, file },
  messages,
}: {
  session: Session
  messages: Messages
}) {
  const [page, setPage] = useState(1)
  const [result, setResult] = useState<{
    page: number
    value: TablePage | null
  }>()
  const [selection, setSelection] = useState<Selection>()
  const [custom, setCustom] = useState<number[]>()
  const [saving, setSaving] = useState<Format | null>(null)
  const [exportError, setExportError] = useState(false)
  const current = result?.page === page ? result.value : undefined
  const columns = custom ?? selection?.suggested ?? []
  const rows = selection
    ? buildTable(selection.boxes, columns, selection.grid)
    : []

  useEffect(() => {
    const request = new AbortController()
    void readPage(pdf, page, request.signal)
      .catch(() => null)
      .then((value) => {
        if (!request.signal.aborted) setResult({ page, value })
      })
    return () => request.abort()
  }, [pdf, page])

  function navigate(number: number) {
    if (number === page) return
    setPage(number)
    setSelection(undefined)
    setCustom(undefined)
    setExportError(false)
  }

  function select(area: Area) {
    if (!current) return
    const { canvas } = current
    const boxes = tokensInArea(current.boxes, area)
    const grid = boxes.length
      ? readGrid(
          canvas
            .getContext("2d")!
            .getImageData(0, 0, canvas.width, canvas.height),
          area
        )
      : { rows: [], columns: [] }
    setSelection({
      area,
      boxes,
      grid,
      suggested: suggestColumns(boxes, area, grid),
    })
    setCustom(undefined)
    setExportError(false)
  }

  async function download(format: Format) {
    setSaving(format)
    setExportError(false)
    try {
      const { exportTable } = await import("./core/export")
      const blob = await exportTable(rows, format)
      const stem = file.name.replace(/\.pdf$/i, "")
      downloadBlob(blob, `${stem}-page-${page}-table.${format}`)
    } catch {
      setExportError(true)
    } finally {
      setSaving(null)
    }
  }

  return (
    <div className="grid min-w-0 items-start gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)]">
      <Preview
        page={page}
        total={pdf.numPages}
        current={current}
        selection={selection?.area}
        columns={columns}
        messages={messages}
        onPage={navigate}
        onSelect={select}
      />
      <TablePanel
        rows={rows}
        area={selection?.area}
        columns={columns}
        noText={current?.boxes.length === 0}
        saving={saving}
        exportError={exportError}
        messages={messages}
        onColumns={setCustom}
        onExport={(format) => void download(format)}
      />
    </div>
  )
}
