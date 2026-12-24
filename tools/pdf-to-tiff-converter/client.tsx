import { useEffect, useMemo, useRef, useState, useId } from "react"
import type { PDFDocumentProxy } from "pdfjs-dist"
import { parseRange } from "@tool/pdf-to-grayscale/page-range"
import { PreviewPage } from "@tool/pdf-to-grayscale/preview"
import { openEditablePdf } from "@workspace/pdf-reader/editing"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { FileImage } from "@workspace/ui/icons"
import { DocumentDownload } from "@workspace/ui/components/tool/document-download"
import { convert } from "./convert"
import type english from "./messages/en.json"
export type Messages = typeof english
type Source = { name: string; pdf?: PDFDocumentProxy | "error" }

export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [source, setSource] = useState<Source>()
  const reader = useRef<AbortController>(null)
  useEffect(() => () => reader.current?.abort(), [])
  async function open(file: File) {
    reader.current?.abort()
    const request = new AbortController()
    reader.current = request
    const { name } = file
    setSource({ name })
    if (!file.size || file.size > 64 * 1024 * 1024) {
      setSource({ name, pdf: "error" })
      return
    }
    const pdf = await openEditablePdf(file, request.signal).catch(
      () => "error" as const
    )
    if (!request.signal.aborted) setSource({ name, pdf })
  }
  return (
    <div
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
      data-suppress-language-suggestion={source ? true : undefined}
    >
      <FileDropPicker
        name={source?.name ?? ""}
        labels={m}
        formats="PDF"
        accept=".pdf,application/pdf"
        icon={FileImage}
        onFile={open}
      />
      <p className="text-center text-sm text-muted-foreground">{m.limits}</p>
      {source &&
        (!source.pdf ? (
          <p role="status">{m.opening}</p>
        ) : source.pdf === "error" ? (
          <p role="alert" className="text-destructive">
            {m.openError}
          </p>
        ) : (
          <Editor pdf={source.pdf} name={source.name} m={m} lang={lang} />
        ))}
    </div>
  )
}

function Editor({
  pdf,
  name,
  m,
  lang,
}: {
  pdf: PDFDocumentProxy
  name: string
  m: Messages
  lang: string
}) {
  const id = useId()
  const [range, setRange] = useState("")
  const [dpi, setDpi] = useState(200)
  const [job, setJob] = useState<number | Blob | "limit" | "failed">()
  const request = useRef<AbortController>(null)
  useEffect(() => () => request.current?.abort(), [])
  const selection = useMemo(
    () =>
      range.length > 4096 ? null : parseRange(range, pdf.numPages, lang, 100),
    [range, pdf.numPages, lang]
  )
  const pages = selection === "tooMany" ? null : selection
  const count = pages?.length || pdf.numPages
  const total = pdf.numPages.toLocaleString(lang)
  const error =
    selection === null
      ? m.rangeError.replace("{total}", total)
      : selection === "tooMany" || count > 100
        ? m.tooMany
        : null
  const busy = typeof job === "number"
  async function start() {
    if (!pages || error || busy) return
    const controller = new AbortController()
    request.current = controller
    const numbers = pages.length
      ? pages
      : Array.from({ length: count }, (_, i) => i + 1)
    try {
      const result = await convert(pdf, numbers, dpi, controller.signal, setJob)
      if (!controller.signal.aborted) setJob(result ?? "limit")
    } catch {
      if (!controller.signal.aborted) setJob("failed")
    }
  }
  const first = pages?.[0] ?? 1
  return (
    <div className="grid min-w-0 items-start gap-4 md:grid-cols-2">
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="grid gap-2">
          <Label htmlFor={id}>{m.range}</Label>
          <Input
            id={id}
            placeholder={m.all}
            dir="ltr"
            className="h-11"
            disabled={busy}
            value={range}
            aria-invalid={!!error}
            aria-describedby={id + "-hint"}
            onChange={(e) => {
              setRange(e.target.value.replace(/\p{Bidi_Control}/gu, ""))
              setJob(undefined)
            }}
          />
          <div id={id + "-hint"} className="text-sm text-muted-foreground">
            <p>{m.hint}</p>
            {error ? (
              <p role="alert" className="text-destructive">
                {error}
              </p>
            ) : (
              <p role="status">
                {m.selected
                  .replace("{count}", count.toLocaleString(lang))
                  .replace("{total}", total)}
              </p>
            )}
          </div>
        </div>
        <label className="grid min-w-0 gap-2 text-sm font-medium">
          {m.dpi}
          <select
            dir="ltr"
            className="h-11 rounded-lg border border-input bg-background px-3 text-base dark:scheme-dark"
            disabled={busy}
            value={dpi}
            onChange={(e) => {
              setDpi(Number(e.target.value))
              setJob(undefined)
            }}
          >
            {[100, 150, 200, 300].map((n) => (
              <option key={n} value={n}>
                {n} DPI
              </option>
            ))}
          </select>
        </label>
        <p className="text-sm text-muted-foreground">{m.note}</p>
        {busy ? (
          <>
            <p role="status">
              {m.progress
                .replace("{page}", job.toLocaleString(lang))
                .replace("{total}", count.toLocaleString(lang))}
            </p>
            <Button
              variant="outline"
              onClick={() => {
                request.current?.abort()
                setJob(undefined)
              }}
            >
              {m.cancel}
            </Button>
          </>
        ) : job instanceof Blob ? (
          <>
            <p role="status">{m.ready}</p>
            <div className="grid min-w-0 [&_a]:h-auto [&_a]:min-h-11 [&_a]:whitespace-normal">
              <DocumentDownload
                file={job}
                filename={name.replace(/\.pdf$/i, "") + ".tiff"}
                label={m.download}
                focusOnReady
              />
            </div>
          </>
        ) : (
          <>
            {job && (
              <p role="alert" className="text-sm text-destructive">
                {m[job]}
              </p>
            )}
            <Button
              disabled={!!error}
              className="h-auto min-h-11 whitespace-normal"
              onClick={start}
            >
              {m.convert}
            </Button>
          </>
        )}
      </div>
      {pages && (
        <div className="rounded-xl border bg-muted/40 p-3">
          <PreviewPage
            pdf={pdf}
            page={first}
            label={m.preview.replace("{page}", first.toLocaleString(lang))}
            m={m}
          />
        </div>
      )}
    </div>
  )
}
