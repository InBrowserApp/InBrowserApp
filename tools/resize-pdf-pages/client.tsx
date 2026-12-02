import { useEffect, useRef, useState } from "react"
import type { PDFDocumentProxy } from "pdfjs-dist"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { FileText, LoaderCircle } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { paperSize } from "./core/layout"
import { ResizeOptions, useResizeOptions } from "./options"
import type { Preview } from "./pdf"
import { ResizePreview } from "./preview"
import type { Messages } from "./types"

type Source = { file: File; pdf: PDFDocumentProxy }

export default function ResizePdf({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  const [source, setSource] = useState<Source>()
  const [opening, setOpening] = useState(false)
  const [openError, setOpenError] = useState(false)
  const [page, setPage] = useState(1)
  const [rendered, setRendered] = useState<{
    page: number
    preview: Preview | null
  }>()
  const [save, setSave] = useState<"saving" | "done" | "error">()
  const reader = useRef<AbortController | null>(null)
  const pendingReader = useRef<AbortController | null>(null)
  const saveJob = useRef<AbortController | null>(null)
  const options = useResizeOptions()
  const format = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 })
    .format
  const preview = rendered?.page === page ? rendered.preview : undefined
  const target = preview ? paperSize(preview.view, options.settings) : undefined
  const pdf = source?.pdf

  useEffect(
    () => () => {
      pendingReader.current?.abort()
      reader.current?.abort()
      saveJob.current?.abort()
    },
    []
  )

  useEffect(() => {
    if (!pdf) return
    const request = new AbortController()
    void import("./pdf")
      .then(({ previewPage }) => previewPage(pdf, page, request.signal))
      .catch(() => null)
      .then((preview) => {
        if (!request.signal.aborted) setRendered({ page, preview })
      })
    return () => request.abort()
  }, [pdf, page])

  async function open(file: File) {
    pendingReader.current?.abort()
    const request = new AbortController()
    pendingReader.current = request
    setOpening(true)
    setOpenError(false)
    try {
      const { openDocument } = await import("./pdf")
      const pdf = await openDocument(file, request.signal)
      if (request.signal.aborted) return
      reader.current?.abort()
      reader.current = request
      saveJob.current?.abort()
      saveJob.current = null
      setSave(undefined)
      setRendered(undefined)
      setPage(1)
      setSource({ file, pdf })
    } catch {
      if (!request.signal.aborted) setOpenError(true)
    } finally {
      if (pendingReader.current === request) {
        pendingReader.current = null
        setOpening(false)
      }
    }
  }

  async function download() {
    if (!source || !target) return
    const request = new AbortController()
    saveJob.current = request
    setSave("saving")
    try {
      const { resizePdf } = await import("./pdf")
      const result = await resizePdf(
        source.file,
        options.settings,
        options.scope === "currentPage" ? page : undefined,
        request.signal
      )
      if (request.signal.aborted) return
      downloadBlob(
        result,
        `${source.file.name.replace(/\.pdf$/i, "")}-resized.pdf`
      )
      setSave("done")
    } catch {
      if (!request.signal.aborted) setSave("error")
    } finally {
      if (!request.signal.aborted) saveJob.current = null
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <FileDropPicker
        name={source?.file.name ?? ""}
        compactName
        accept="application/pdf,.pdf"
        formats="PDF"
        icon={FileText}
        onFile={(file) => void open(file)}
        labels={{
          chooseFile: messages.choosePdf,
          changeFile: messages.changePdf,
          dropHint: messages.dropPdf,
        }}
      />
      <p
        role={opening ? "status" : undefined}
        className="text-sm text-muted-foreground"
      >
        {opening ? messages.opening : messages.localOnly}
      </p>
      {openError && (
        <Alert variant="destructive">
          <AlertDescription>{messages.openError}</AlertDescription>
        </Alert>
      )}
      {pdf && (
        <div className="grid min-w-0 items-start gap-3 lg:grid-cols-[minmax(17rem,1fr)_minmax(0,1.55fr)]">
          <div className="flex min-w-0 flex-col gap-3">
            <ResizeOptions
              options={options}
              messages={messages}
              original={preview?.view}
              target={target}
              format={format}
              busy={save === "saving"}
              download={() => void download()}
            />
            {save === "error" && (
              <Alert variant="destructive">
                <AlertDescription>{messages.saveError}</AlertDescription>
              </Alert>
            )}
            {(save === "saving" || save === "done") && (
              <p
                role="status"
                className="flex items-center gap-2 text-sm text-muted-foreground"
              >
                {save === "saving" && (
                  <LoaderCircle
                    className="size-4 animate-spin"
                    aria-hidden="true"
                  />
                )}
                {save === "saving" ? messages.saving : messages.done}
              </p>
            )}
          </div>
          <ResizePreview
            preview={preview}
            target={target}
            page={page}
            total={pdf.numPages}
            setPage={(next) => {
              setRendered(undefined)
              setPage(next)
            }}
            format={format}
            messages={messages}
          />
        </div>
      )}
    </div>
  )
}
