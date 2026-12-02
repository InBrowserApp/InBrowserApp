import { useEffect, useMemo, useRef, useState } from "react"
import type { PDFDocumentProxy } from "pdfjs-dist"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { FileText, LoaderCircle } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { planPrinting } from "./core/layout"
import { PrintOptions, usePrintOptions } from "./options"
import type { SidePreview } from "./pdf"
import { PrintPreview, type Side } from "./preview"
import type { Messages } from "./types"

type Source = { file: File; pdf: PDFDocumentProxy }

export default function BookletPdf({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  const [source, setSource] = useState<Source>()
  const [opening, setOpening] = useState(false)
  const [openError, setOpenError] = useState(false)
  const [selectedSheet, setSheet] = useState(1)
  const [selectedSide, setSide] = useState<Side>("front")
  const [rendered, setRendered] = useState<{
    key: string
    preview: SidePreview | null
  }>()
  const [save, setSave] = useState<"saving" | "done" | "error">()
  const reader = useRef<AbortController | null>(null)
  const pendingReader = useRef<AbortController | null>(null)
  const saveJob = useRef<AbortController | null>(null)
  const options = usePrintOptions()
  const format = new Intl.NumberFormat(lang).format
  const pdf = source?.pdf
  const plan = useMemo(
    () => pdf && planPrinting(pdf.numPages, options.settings),
    [pdf, options.settings]
  )
  const sheetNumber = Math.min(selectedSheet, plan?.sheets.length ?? 1)
  const sheet = plan?.sheets[sheetNumber - 1]
  const side = sheet?.back ? selectedSide : "front"
  const pages = sheet?.[side]
  // Paper size and margin changes keep the same rendered source pages.
  const pageKey = pages?.join(",")
  const preview =
    rendered && rendered.key === pageKey ? rendered.preview : undefined

  useEffect(
    () => () => {
      pendingReader.current?.abort()
      reader.current?.abort()
      saveJob.current?.abort()
    },
    []
  )

  useEffect(() => {
    if (!pdf || pageKey === undefined) return
    const request = new AbortController()
    const pageNumbers = pageKey
      .split(",")
      .map((value) => Number(value) || undefined)
    void import("./pdf")
      .then(({ previewPages }) =>
        previewPages(pdf, pageNumbers, request.signal)
      )
      .catch(() => null)
      .then((preview) => {
        if (!request.signal.aborted) setRendered({ key: pageKey, preview })
      })
    return () => request.abort()
  }, [pdf, pageKey])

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
      setSheet(1)
      setSide("front")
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
    if (!source || !plan) return
    const request = new AbortController()
    saveJob.current = request
    setSave("saving")
    try {
      const { makePrintPdf } = await import("./pdf")
      const result = await makePrintPdf(
        source.file,
        source.pdf,
        plan,
        request.signal
      )
      if (request.signal.aborted) return
      const stem = source.file.name.replace(/\.pdf$/i, "")
      const suffix = options.mode === "booklet" ? "booklet" : "pages-per-sheet"
      downloadBlob(result, `${stem}-${suffix}.pdf`)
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
        <div className="grid min-w-0 items-start gap-3 lg:grid-cols-[minmax(17rem,1fr)_minmax(0,1.7fr)]">
          <div className="flex min-w-0 flex-col gap-3">
            <PrintOptions
              options={options}
              messages={messages}
              valid={Boolean(plan)}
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
          {plan && pages && (
            <PrintPreview
              plan={plan}
              sheetNumber={sheetNumber}
              side={side}
              setSheet={setSheet}
              setSide={setSide}
              pages={pages}
              preview={preview}
              format={format}
              messages={messages}
            />
          )}
        </div>
      )}
    </div>
  )
}
