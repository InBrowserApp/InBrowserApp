import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Badge } from "@workspace/ui/components/ui/badge"
import { Button } from "@workspace/ui/components/ui/button"
import {
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/ui/table"
import { Download, ScanLine, Square } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { resultsCsv } from "./core/results"
import type { Row } from "./core/results"
import type { Messages } from "./messages"

function fill(message: string, values: Record<string, string>) {
  return message.replace(
    /\{(\w+)\}/g,
    (token, key: string) => values[key] ?? token
  )
}

export default function BulkBarcodeScanner({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  const [files, setFiles] = useState<File[]>([])
  const [rows, setRows] = useState<Row[]>([])
  const [current, setCurrent] = useState<number | null>(null)
  const [notice, setNotice] = useState("")
  const [issuesOnly, setIssuesOnly] = useState(false)
  const run = useRef<AbortController | null>(null)
  const number = new Intl.NumberFormat(lang)

  useEffect(() => () => run.current?.abort(), [])

  function selectFiles(next: File[]) {
    setFiles(next)
    setRows([])
    setNotice("")
    setIssuesOnly(false)
  }

  async function scan() {
    const controller = new AbortController()
    run.current = controller
    setCurrent(1)
    setNotice("")
    setRows([])
    setIssuesOnly(false)
    const scanned: Row[] = []
    try {
      const { loadScanner, scanFile } = await import("./scan")
      await loadScanner()
      for (const [index, file] of files.entries()) {
        if (controller.signal.aborted) break
        setCurrent(index + 1)
        await scanFile(file, controller.signal, (sourceRows) => {
          scanned.push(...sourceRows)
        })
      }
      setRows(scanned)
      if (controller.signal.aborted) setNotice(messages.stopped)
    } catch {
      setNotice(messages.startupError)
    } finally {
      run.current = null
      setCurrent(null)
    }
  }

  const busy = current !== null
  const issues = rows.filter((row) => row.status !== "found")
  const visibleRows = issuesOnly ? issues : rows
  const selected = files.length
    ? fill(messages.selected, { count: number.format(files.length) })
    : ""

  return (
    <div className="flex flex-col gap-4">
      <div inert={busy}>
        <FileDropPicker
          name={selected}
          accept="image/*,.pdf,application/pdf"
          formats="PNG, JPG, WebP, PDF"
          icon={ScanLine}
          labels={{
            chooseFile: messages.chooseFiles,
            changeFile: messages.chooseFiles,
            dropHint: messages.dropHint,
          }}
          onFiles={selectFiles}
        />
      </div>
      {files.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p role="status" className="text-sm text-muted-foreground">
            {busy
              ? fill(messages.progress, {
                  current: number.format(current),
                  total: number.format(files.length),
                })
              : notice}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              className="min-h-11 sm:min-h-0"
              onClick={() => (busy ? run.current?.abort() : selectFiles([]))}
            >
              {busy && <Square data-icon="inline-start" aria-hidden="true" />}
              {busy ? messages.cancel : messages.clear}
            </Button>
            <Button
              className="min-h-11 sm:min-h-0"
              type="button"
              onClick={() => void scan()}
              disabled={busy}
            >
              <ScanLine data-icon="inline-start" aria-hidden="true" />
              {messages.scan}
            </Button>
          </div>
        </div>
      )}

      {rows.length > 0 && (
        <ToolPanelCard>
          <CardHeader className="flex flex-wrap items-center justify-between gap-4 border-b">
            <div className="flex flex-col gap-1.5">
              <CardTitle>{messages.results}</CardTitle>
              <CardDescription role="status">
                {fill(messages.summary, {
                  codes: number.format(rows.length - issues.length),
                  issues: number.format(issues.length),
                })}
              </CardDescription>
            </div>
            <Button
              type="button"
              className="min-h-11 sm:min-h-0"
              onClick={() =>
                downloadBlob(
                  new Blob([resultsCsv(rows)], {
                    type: "text/csv;charset=utf-8",
                  }),
                  "barcode-scan-results.csv"
                )
              }
            >
              <Download data-icon="inline-start" aria-hidden="true" />
              {messages.download}
            </Button>
          </CardHeader>
          <ToolPanelCardContent className="gap-3">
            {issues.length > 0 && issues.length < rows.length && (
              <label className="flex min-h-8 w-fit items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  className="size-4 accent-primary"
                  checked={issuesOnly}
                  onChange={(event) =>
                    setIssuesOnly(event.currentTarget.checked)
                  }
                />
                {messages.issuesOnly}
              </label>
            )}
            <Table className="table-fixed whitespace-normal">
              <TableHeader>
                <TableRow>
                  <TableHead className="w-2/5 text-start whitespace-normal">
                    {messages.filename}
                  </TableHead>
                  <TableHead className="text-start whitespace-normal">
                    {messages.value}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {visibleRows.map((row, index) => (
                  <TableRow key={index}>
                    <TableCell className="align-top wrap-anywhere whitespace-normal">
                      <bdi>{row.filename}</bdi>
                      {row.page !== null && (
                        <div className="mt-1 text-xs text-muted-foreground">
                          {messages.page} {number.format(row.page)}
                        </div>
                      )}
                    </TableCell>
                    <TableCell className="align-top wrap-anywhere whitespace-normal">
                      {row.code ? (
                        <>
                          <div className="mb-1 text-xs text-muted-foreground">
                            <span className="sr-only">{messages.format} </span>
                            <bdi>{row.code.format}</bdi>
                          </div>
                          <bdi className="font-mono whitespace-pre-wrap">
                            {row.code.text}
                          </bdi>
                        </>
                      ) : (
                        <Badge
                          variant={
                            row.status === "failed"
                              ? "destructive"
                              : "secondary"
                          }
                          className="h-auto max-w-full whitespace-normal"
                        >
                          {messages[row.status]}
                        </Badge>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
    </div>
  )
}
