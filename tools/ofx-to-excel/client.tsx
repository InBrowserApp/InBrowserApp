import { useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { Download, Landmark } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { csvBlob, excelBlob } from "./export"
import { parseStatement, type Statement } from "./core/statement"
import { example } from "./example"
import type { Messages } from "./types"

const previewLimit = 12
type Source = { name: string; statement: Statement }

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const revision = useRef(0)
  const [source, setSource] = useState<Source>()
  const [status, setStatus] = useState<"reading" | "invalid">()
  const [exporting, setExporting] = useState(false)
  const [exportError, setExportError] = useState(false)
  const number = new Intl.NumberFormat(lang)
  const rows = source?.statement.transactions ?? []
  const incomplete = source?.statement.incomplete ?? 0

  function show(next: Source) {
    setSource(next)
    setStatus(undefined)
    setExportError(false)
  }

  async function open(file: File) {
    const request = ++revision.current
    setStatus("reading")
    setExportError(false)
    try {
      const { readStatement } = await import("./read")
      const statement = await readStatement(file)
      if (request === revision.current) show({ name: file.name, statement })
    } catch {
      if (request === revision.current) setStatus("invalid")
    }
  }

  function loadExample() {
    revision.current++
    show({
      name: "sample-bank-statement.ofx",
      statement: parseStatement(example),
    })
  }

  async function saveExcel() {
    const request = revision.current
    const filename = outputName(".xlsx")
    setExporting(true)
    setExportError(false)
    try {
      const blob = await excelBlob(rows, m)
      if (request === revision.current) downloadBlob(blob, filename)
    } catch {
      if (request === revision.current) setExportError(true)
    } finally {
      setExporting(false)
    }
  }

  function outputName(extension: string) {
    return (
      (source?.name.replace(/\.(ofx|qfx)$/i, "") || "bank-statement") +
      extension
    )
  }

  const reading = status === "reading"

  return (
    <div className="grid min-w-0 gap-4">
      <FileDropPicker
        name={source?.name ?? ""}
        accept=".ofx,.qfx"
        formats=".ofx, .qfx"
        icon={Landmark}
        labels={m}
        example={{ label: m.example, onClick: loadExample }}
        onFile={(file) => void open(file)}
      />
      {status && (
        <p
          role="status"
          className={
            reading
              ? "text-sm text-muted-foreground"
              : "text-sm text-destructive"
          }
        >
          {m[status]}
        </p>
      )}
      {source && (
        <Card className="min-w-0">
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <CardTitle role="status">
                {m.transactions}{" "}
                <span className="ms-1 text-muted-foreground tabular-nums">
                  {number.format(rows.length)}
                </span>
              </CardTitle>
              {rows.length > 0 && (
                <div className="flex w-full flex-wrap gap-2 sm:w-auto">
                  <Button
                    className="min-h-11 flex-1 sm:min-h-0 sm:flex-none"
                    disabled={reading || exporting}
                    onClick={() => void saveExcel()}
                    aria-busy={exporting}
                  >
                    <Download aria-hidden="true" />
                    {m.downloadExcel}
                  </Button>
                  <Button
                    variant="outline"
                    className="min-h-11 flex-1 sm:min-h-0 sm:flex-none"
                    disabled={reading}
                    onClick={() =>
                      downloadBlob(csvBlob(rows, m), outputName(".csv"))
                    }
                  >
                    {m.downloadCsv}
                  </Button>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent className="grid min-w-0 gap-3">
            {exportError && (
              <p role="alert" className="text-sm text-destructive">
                {m.exportError}
              </p>
            )}
            {incomplete > 0 && (
              <p className="text-sm text-muted-foreground">
                {m.incomplete.replace("{count}", number.format(incomplete))}
              </p>
            )}
            {rows.length > 0 ? (
              <div className="overflow-hidden rounded-md border">
                <table className="w-full table-fixed text-sm">
                  <thead className="bg-muted/50">
                    <tr>
                      <th
                        scope="col"
                        className="w-24 px-2 py-2 text-start font-medium wrap-anywhere sm:w-32 sm:px-3"
                      >
                        {m.date}
                      </th>
                      <th
                        scope="col"
                        className="px-2 py-2 text-start font-medium wrap-anywhere sm:px-3"
                      >
                        {m.description}
                      </th>
                      <th
                        scope="col"
                        className="w-[23%] px-2 py-2 text-end font-medium wrap-anywhere sm:w-36 sm:px-3"
                      >
                        {m.amount}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.slice(0, previewLimit).map((row, index) => (
                      <tr className="border-t align-top" key={index}>
                        <td className="px-2 py-2 wrap-anywhere sm:px-3">
                          <bdi>{row.date || "—"}</bdi>
                        </td>
                        <td className="px-2 py-2 wrap-anywhere sm:px-3">
                          <bdi>{row.description || "—"}</bdi>
                          {row.memo && row.memo !== row.description && (
                            <div className="text-xs text-muted-foreground">
                              <bdi>{row.memo}</bdi>
                            </div>
                          )}
                          {(row.account || row.reference) && (
                            <div className="flex flex-wrap gap-x-3 text-xs text-muted-foreground">
                              {row.account && (
                                <span>
                                  {m.account} <bdi>{row.account}</bdi>
                                </span>
                              )}
                              {row.reference && (
                                <span>
                                  {m.reference} <bdi>{row.reference}</bdi>
                                </span>
                              )}
                            </div>
                          )}
                        </td>
                        <td className="px-2 py-2 text-end wrap-anywhere tabular-nums sm:px-3">
                          <bdi>{row.amount || "—"}</bdi>
                          {row.currency && (
                            <div className="text-xs text-muted-foreground">
                              <bdi>{row.currency}</bdi>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                {m.noTransactions}
              </p>
            )}
            {rows.length > previewLimit && (
              <p className="text-xs text-muted-foreground">
                {m.preview.replace("{count}", number.format(previewLimit))}
              </p>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
