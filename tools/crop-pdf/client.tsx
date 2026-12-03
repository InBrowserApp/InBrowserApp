import { ExpandableWorkspace } from "@workspace/ui/components/tool/expandable-workspace"
import { useEffect, useRef, useState } from "react"
import type { PDFDocumentProxy } from "pdfjs-dist"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { FileText, LoaderCircle } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { cropRectangle } from "./core/geometry"
import { CropOptions, useCropOptions } from "./options"
import type { Preview } from "./pdf"
import { CropPreview } from "./preview"
import { InvalidMargins, type Messages } from "./types"

type Source = { file: File; pdf: PDFDocumentProxy }

type Feedback = { kind: "done" | "error" } | { kind: "margins"; page: number }

export default function CropPdf({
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
  const [progress, setProgress] = useState<{ page: number; total: number }>()
  const [feedback, setFeedback] = useState<Feedback>()
  const pendingReader = useRef<AbortController | null>(null)
  const reader = useRef<AbortController | null>(null)
  const exportJob = useRef<AbortController | null>(null)
  const options = useCropOptions()
  const format = new Intl.NumberFormat(lang, { maximumFractionDigits: 1 })
    .format
  const preview = rendered?.page === page ? rendered.preview : undefined
  const rectangle =
    preview && cropRectangle(preview.view, options.settings, preview.content)
  const pdf = source?.pdf

  useEffect(
    () => () => {
      pendingReader.current?.abort()
      reader.current?.abort()
      exportJob.current?.abort()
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

  function cancelCrop() {
    exportJob.current?.abort()
    exportJob.current = null
    setProgress(undefined)
  }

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
      cancelCrop()
      reader.current?.abort()
      reader.current = request
      setRendered(undefined)
      setFeedback(undefined)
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
    if (!source || !preview || !rectangle) return
    const selected = options.scope === "currentPage" ? page : undefined
    const request = new AbortController()
    exportJob.current = request
    setFeedback(undefined)
    setProgress({ page: 1, total: selected ? 1 : source.pdf.numPages })
    try {
      const { cropPdf } = await import("./pdf")
      const result = await cropPdf(
        source.file,
        source.pdf,
        options.settings,
        selected,
        { pageNumber: page, preview },
        request.signal,
        (page, total) => setProgress({ page, total })
      )
      if (request.signal.aborted) return
      downloadBlob(
        result,
        `${source.file.name.replace(/\.pdf$/i, "")}-cropped.pdf`
      )
      setFeedback({ kind: "done" })
    } catch (error) {
      if (request.signal.aborted) return
      setFeedback(
        error instanceof InvalidMargins
          ? { kind: "margins", page: error.pageNumber }
          : { kind: "error" }
      )
    } finally {
      if (!request.signal.aborted) {
        exportJob.current = null
        setProgress(undefined)
      }
    }
  }

  function changePage(number: number) {
    setRendered(undefined)
    setPage(number)
  }

  const invalid = (page: number) =>
    messages.invalidMargins.replace("{page}", format(page))
  let error: string | undefined
  if (feedback?.kind === "error") error = messages.exportError
  else if (feedback?.kind === "margins") error = invalid(feedback.page)
  else if (preview && !rectangle) error = invalid(page)
  const notice = error && (
    <Alert variant="destructive">
      <AlertDescription>{error}</AlertDescription>
    </Alert>
  )

  return (
    <ExpandableWorkspace
      label={messages.preview}
      messages={messages}
      active={Boolean(pdf)}
    >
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
              <CropOptions
                options={options}
                messages={messages}
                ready={Boolean(rectangle)}
                busy={Boolean(progress)}
                download={() => void download()}
              />
              {progress && (
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p
                    role="status"
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <LoaderCircle
                      className="size-4 animate-spin"
                      aria-hidden="true"
                    />
                    {messages.progress
                      .replace("{page}", format(progress.page))
                      .replace("{total}", format(progress.total))}
                  </p>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={cancelCrop}
                  >
                    {messages.cancel}
                  </Button>
                </div>
              )}
              {feedback?.kind === "done" && (
                <p role="status" className="text-sm text-muted-foreground">
                  {messages.done}
                </p>
              )}
              {notice}
            </div>
            <CropPreview
              preview={preview}
              crop={rectangle || undefined}
              page={page}
              total={pdf.numPages}
              setPage={changePage}
              format={format}
              messages={messages}
            />
          </div>
        )}
      </div>
    </ExpandableWorkspace>
  )
}
