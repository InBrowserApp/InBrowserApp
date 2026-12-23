import { useEffect, useState } from "react"
import type { PDFDocumentProxy } from "pdfjs-dist"
import { renderEditablePage } from "@workspace/pdf-reader/editing"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import {
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
} from "@workspace/ui/icons"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useScan } from "./use-scan"
import { pairs } from "./core/plan"
import type { Request } from "./core/combine"
import type english from "./messages/en.json"
export type Messages = typeof english

function Preview({
  pdf,
  index,
  error,
  rotate,
}: {
  pdf: PDFDocumentProxy
  index: number
  rotate: boolean
  error: string
}) {
  const [src, setSrc] = useState<string>()
  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    void pdf
      .getPage(index + 1)
      .then((page) => renderEditablePage(page, signal, { maxEdge: 680 }))
      .then(({ canvas }) => {
        if (!signal.aborted) setSrc(canvas.toDataURL())
      })
      .catch(() => {
        if (!signal.aborted) setSrc("")
      })
    return () => controller.abort()
  }, [pdf, index])
  if (src === "") return <span>{error}</span>
  return src ? (
    <img
      className="max-h-56 max-w-full shadow-sm sm:max-h-72"
      style={{ rotate: rotate ? "180deg" : undefined }}
      src={src}
      alt=""
    />
  ) : null
}

export default function InterleavePdfPages({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const front = useScan()
  const back = useScan()
  const scans = [front, back]
  const [rotate, setRotate] = useState(false)
  const [row, setRow] = useState(0)
  const [status, setStatus] = useState<"working" | "failed">()
  const task = useWorkerTask<Request, Blob | null>(
    () =>
      new Worker(new URL("./combine.worker.ts", import.meta.url), {
        type: "module",
      })
  )
  function cancelExport() {
    task.cancel()
    setStatus(undefined)
  }
  function download() {
    setStatus("working")
    const source = ({ file, count, reverse }: typeof front) => ({
      file: file!,
      count,
      reverse,
    })
    function finish(blob: Blob | null) {
      setStatus(blob ? undefined : "failed")
      if (blob) downloadBlob(blob, "interleaved.pdf")
    }
    task.run({ front: source(front), back: source(back), rotate }, finish, () =>
      finish(null)
    )
  }
  const n = (value: number) => value.toLocaleString(lang)
  const rows = pairs(front, back)
  const ready = front.pdf && back.pdf
  return (
    <div
      data-tool="interleave-pdf-pages"
      className="grid gap-4 text-sm wrap-anywhere"
    >
      <div className="grid gap-4 md:grid-cols-2">
        {scans.map((scan, i) => (
          <fieldset key={i} className="min-w-0">
            <legend className="mb-2 w-full">
              <span className="font-medium">{i ? m.back : m.front}</span>
              {scan.pdf && (
                <span className="ms-3 text-muted-foreground">
                  {m.count.replace("{count}", n(scan.count))}
                </span>
              )}
            </legend>
            <FileDropPicker
              labels={m}
              name={scan.file?.name ?? ""}
              compactName
              icon={FileText}
              formats={m.limits}
              accept=".pdf,application/pdf"
              onFile={(file) => {
                cancelExport()
                setRow(0)
                scan.select(file)
                if (i) setRotate(false)
              }}
            />
            {scan.status && (
              <p
                className={
                  scan.status === "reading" ? "mt-2" : "mt-2 text-destructive"
                }
                role={scan.status === "reading" ? "status" : "alert"}
              >
                {m[scan.status]}
              </p>
            )}
            {scan.pdf && (
              <div className="mt-2 flex flex-wrap gap-x-4">
                <label className="flex min-h-10 items-center gap-2">
                  <input
                    type="checkbox"
                    className="size-4 shrink-0"
                    checked={scan.reverse}
                    onChange={(e) => {
                      cancelExport()
                      scan.setReverse(e.target.checked)
                    }}
                  />
                  {m.reverse}
                </label>
                {i === 1 && (
                  <label className="flex min-h-10 items-center gap-2">
                    <input
                      type="checkbox"
                      className="size-4 shrink-0"
                      checked={rotate}
                      onChange={(e) => {
                        cancelExport()
                        setRotate(e.target.checked)
                      }}
                    />
                    {m.rotate}
                  </label>
                )}
              </div>
            )}
          </fieldset>
        ))}
      </div>
      {ready && (
        <>
          {front.count !== back.count && (
            <p className="rounded-md bg-muted p-3">{m.uneven}</p>
          )}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-medium">{m.preview}</h2>
            <div className="flex min-w-0 items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                className="size-10"
                aria-label={m.previous}
                disabled={!row}
                onClick={() => setRow(row - 1)}
              >
                <ChevronLeft className="rtl:rotate-180" />
              </Button>
              <select
                aria-label={m.preview}
                className="h-10 min-w-0 rounded-lg border border-input bg-background px-2 dark:scheme-dark"
                value={row}
                onChange={(e) => setRow(Number(e.target.value))}
              >
                {rows.map((_, index) => (
                  <option key={index} value={index}>
                    {m.pair
                      .replace("{current}", n(index + 1))
                      .replace("{total}", n(rows.length))}
                  </option>
                ))}
              </select>
              <Button
                variant="outline"
                size="icon"
                className="size-10"
                aria-label={m.next}
                disabled={row === rows.length - 1}
                onClick={() => setRow(row + 1)}
              >
                <ChevronRight className="rtl:rotate-180" />
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {rows[row]!.map((sheet, i) => (
              <figure
                aria-label={i ? m.back : m.front}
                key={i}
                className="flex min-w-0 flex-col gap-2 text-center text-xs text-muted-foreground"
              >
                <div className="flex h-60 items-center justify-center rounded-lg bg-muted p-2 sm:h-76">
                  {sheet ? (
                    <Preview
                      key={sheet.index}
                      pdf={scans[i]!.pdf!}
                      index={sheet.index}
                      rotate={i === 1 && rotate}
                      error={m.noPreview}
                    />
                  ) : (
                    m.missing
                  )}
                </div>
                {sheet && (
                  <figcaption>
                    {m.page
                      .replace("{source}", n(sheet.index + 1))
                      .replace("{output}", n(sheet.output))}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </>
      )}
      {(front.file || back.file) && (
        <div className="flex flex-wrap items-center justify-end gap-3">
          <Button
            variant="outline"
            onClick={() => {
              cancelExport()
              front.select()
              back.select()
              setRotate(false)
            }}
          >
            {m.clear}
          </Button>
          {ready && (
            <Button disabled={status === "working"} onClick={download}>
              <Download />
              {status === "working" ? m.working : m.download}
            </Button>
          )}
        </div>
      )}
      {status === "failed" && (
        <p role="alert" className="text-destructive">
          {m.failed}
        </p>
      )}
    </div>
  )
}
