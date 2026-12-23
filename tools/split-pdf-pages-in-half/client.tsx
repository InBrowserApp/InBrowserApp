import { useEffect, useMemo, useId, useState } from "react"
import type { PDFDocumentProxy } from "pdfjs-dist"
import { openEditablePdf } from "@workspace/pdf-reader/editing"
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
import { direction, orders, type Order } from "./core/order"
import type { Request } from "./core/split"
import { Preview } from "./preview"
import type english from "./messages/en.json"
export type Messages = typeof english
type Props = { messages: Messages; lang: string }
const button = "h-auto min-h-10 max-w-full whitespace-normal"
const select =
  "h-10 min-w-0 rounded-lg border border-input bg-background px-2 dark:scheme-dark"
export default function SplitPdfPages({ messages: m, lang }: Props) {
  const [file, setFile] = useState<File>()
  const [pdf, setPdf] = useState<PDFDocumentProxy>()
  const [status, setStatus] = useState<"reading" | "large" | "invalid">()
  useEffect(() => {
    if (!file) return
    if (file.size > 50 * 1024 * 1024) {
      setStatus("large")
      return
    }
    const controller = new AbortController()
    const { signal } = controller
    void openEditablePdf(file, signal)
      .then((doc) => {
        if (signal.aborted) return
        if (doc.numPages > 500) {
          controller.abort()
          setStatus("large")
          return
        }
        setPdf(doc)
        setStatus(undefined)
      })
      .catch(() => {
        if (!signal.aborted) setStatus("invalid")
      })
    return () => controller.abort()
  }, [file])
  function pick(input?: File) {
    setStatus(input ? "reading" : undefined)
    setPdf(undefined)
    setFile(input)
  }
  return (
    <div className="grid min-w-0 gap-4 text-sm [overflow-wrap:anywhere]">
      <FileDropPicker
        onFile={pick}
        labels={m}
        compactName
        name={file?.name ?? ""}
        icon={FileText}
        formats={m.limits}
        accept=".pdf,application/pdf"
      />
      {status && (
        <p
          role={status === "reading" ? "status" : "alert"}
          className={
            status === "reading" ? "text-muted-foreground" : "text-destructive"
          }
        >
          {m[status]}
        </p>
      )}
      {pdf && file && <Editor messages={m} lang={lang} file={file} pdf={pdf} />}
      {file && (
        <Button
          variant="outline"
          className={button + " justify-self-start"}
          onClick={() => pick()}
        >
          {m.clear}
        </Button>
      )}
    </div>
  )
}
function Editor({
  messages: m,
  lang,
  file,
  pdf,
}: Props & { file: File; pdf: PDFDocumentProxy }) {
  const id = useId()
  const [index, setIndex] = useState(0)
  const [whole, setWhole] = useState<number[]>([])
  const [percent, setPercent] = useState(50)
  const [order, setOrder] = useState<Order>("left")
  const [status, setStatus] = useState<"working" | "failed">()
  const task = useWorkerTask<Request, Blob | null>(
    () =>
      new Worker(new URL("./split.worker.ts", import.meta.url), {
        type: "module",
      })
  )
  const count = pdf.numPages
  const n = (value: number) => value.toLocaleString(lang)
  const { horizontal } = direction(order)
  const pageOptions = useMemo(() => {
    const label = m.page.replace("{total}", count.toLocaleString(lang))
    return Array.from({ length: count }, (_, i) => (
      <option key={i} value={i}>
        {label.replace("{current}", (i + 1).toLocaleString(lang))}
      </option>
    ))
  }, [count, lang, m.page])
  const percentLabel = (percent / 100).toLocaleString(lang, {
    style: "percent",
    maximumFractionDigits: 1,
  })
  const busy = status === "working"
  function download() {
    setStatus("working")
    function finish(blob: Blob | null) {
      setStatus(blob ? undefined : "failed")
      if (blob) downloadBlob(blob, "split-pages.pdf")
    }
    task.run({ file, count, order, percent, whole }, finish, () => finish(null))
  }
  return (
    <div className="grid min-w-0 items-start gap-4 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
      <section className="grid min-w-0 gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.preview}</h2>
          <div className="flex min-w-0 items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="size-10"
              aria-label={m.previous}
              disabled={!index}
              onClick={() => setIndex(index - 1)}
            >
              <ChevronLeft className="rtl:rotate-180" />
            </Button>
            <select
              className={select}
              aria-label={m.preview}
              value={index}
              onChange={(e) => setIndex(Number(e.target.value))}
            >
              {pageOptions}
            </select>
            <Button
              variant="outline"
              size="icon"
              className="size-10"
              aria-label={m.next}
              disabled={index === count - 1}
              onClick={() => setIndex(index + 1)}
            >
              <ChevronRight className="rtl:rotate-180" />
            </Button>
          </div>
        </div>
        <Preview
          key={index}
          pdf={pdf}
          index={index}
          order={order}
          percent={percent}
          whole={whole}
          lang={lang}
          messages={m}
        />
        <label className="flex min-h-10 items-center gap-2">
          <input
            type="checkbox"
            className="size-4 shrink-0"
            disabled={busy}
            checked={whole.includes(index)}
            onChange={(e) => {
              setStatus(undefined)
              setWhole(
                e.target.checked
                  ? [...whole, index]
                  : whole.filter((i) => i !== index)
              )
            }}
          />
          {m.keep}
        </label>
      </section>
      <fieldset
        disabled={busy}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
        onChange={() => setStatus(undefined)}
      >
        <label className="grid min-w-0 gap-2 font-medium">
          {m.order}
          <select
            className={select + " w-full"}
            value={order}
            onChange={(e) => setOrder(e.target.value as Order)}
          >
            {orders.map((key) => (
              <option key={key} value={key}>
                {m[key]}
              </option>
            ))}
          </select>
        </label>
        <div className="grid gap-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="font-medium" htmlFor={id}>
              {horizontal ? m.fromTop : m.fromLeft}
            </label>
            <bdi className="tabular-nums">{percentLabel}</bdi>
          </div>
          <div className="flex min-w-0 items-center gap-3">
            <input
              id={id}
              type="range"
              aria-valuetext={percentLabel}
              dir="ltr"
              min="10"
              max="90"
              step="0.5"
              className="h-10 min-w-0 flex-1 accent-primary"
              value={percent}
              onChange={(e) => setPercent(Number(e.target.value))}
            />
            <Button
              variant="outline"
              className={button}
              disabled={percent === 50}
              onClick={() => {
                setStatus(undefined)
                setPercent(50)
              }}
            >
              {m.center}
            </Button>
          </div>
          <p className="text-muted-foreground">{m.apply}</p>
        </div>
        <p className="border-t pt-4 font-medium" aria-live="polite">
          {m.count.replace("{count}", n(2 * count - whole.length))}
        </p>
        <p className="text-muted-foreground">{m.notice}</p>
        <Button
          className={button}
          disabled={whole.length === count || busy}
          onClick={download}
        >
          <Download />
          {busy ? m.working : m.download}
        </Button>
        {status === "failed" && (
          <p role="alert" className="text-destructive">
            {m.failed}
          </p>
        )}
      </fieldset>
    </div>
  )
}
