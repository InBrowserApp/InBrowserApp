import { useEffect, useRef, useState } from "react"
import type { PDFDocumentProxy } from "pdfjs-dist"

import { openEditablePdf } from "@workspace/pdf-reader/editing"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { ImageIcon, LoaderCircle } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { ConvertControls, DownloadResult } from "./controls"
import { parseRange } from "./page-range"
import { GrayscalePreview } from "./preview"
import sampleUrl from "./sample-colors.pdf?url"
import type { Messages } from "./types"

type Source =
  | { status: "opening"; name: string }
  | { status: "failed"; name: string; error: "openError" | "protected" }
  | { status: "ready"; file: File; pdf: PDFDocumentProxy; sample: boolean }

type Job =
  | { status: "working" }
  | { status: "failed"; error: "protected" | "convertError" }
  | {
      status: "ready"
      blob: Blob
      pdf?: PDFDocumentProxy
      pages: number[]
      remainingColor: boolean
      signed: boolean
    }

export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [source, setSource] = useState<Source>()
  const [job, setJob] = useState<Job>()
  const [page, setPage] = useState(1)
  const [range, setRange] = useState("")
  const [invalidRange, setInvalidRange] = useState(false)
  const reading = useRef<AbortController>(null)
  const conversion = useRef<AbortController>(null)
  const startButton = useRef<HTMLButtonElement>(null)
  const busy = job?.status === "working"
  const ready = source?.status === "ready" ? source : undefined

  useEffect(
    () => () => {
      reading.current?.abort()
      conversion.current?.abort()
    },
    []
  )

  useEffect(() => {
    if (ready?.sample && document.activeElement === document.body) {
      startButton.current?.focus()
    }
  }, [ready])

  function clearConversion() {
    conversion.current?.abort()
    conversion.current = null
    setJob(undefined)
  }

  async function open(file?: File) {
    reading.current?.abort()
    const reader = new AbortController()
    reading.current = reader
    const { signal } = reader
    const sample = !file
    const name = file?.name ?? "sample-colors.pdf"
    clearConversion()
    setSource({ status: "opening", name })
    setPage(1)
    setRange("")
    setInvalidRange(false)
    try {
      if (!file) {
        const response = await fetch(sampleUrl, { signal })
        if (!response.ok) throw new Error("Sample unavailable")
        file = new File([await response.blob()], name, {
          type: "application/pdf",
        })
      }
      const pdf = await openEditablePdf(file, signal)
      if (!signal.aborted) setSource({ status: "ready", file, pdf, sample })
    } catch (error) {
      if (signal.aborted) return
      setSource({
        status: "failed",
        name,
        error:
          error instanceof Error && error.name === "PasswordException"
            ? "protected"
            : "openError",
      })
    }
  }

  async function start() {
    if (!ready || busy) return
    const pages = parseRange(range, ready.pdf.numPages, lang)
    setInvalidRange(!pages)
    if (!pages) return
    conversion.current?.abort()
    const run = new AbortController()
    conversion.current = run
    const { signal } = run
    startButton.current?.focus()
    setJob({ status: "working" })
    try {
      const { convertPdf } = await import("./engine/run")
      const result = await convertPdf(ready.file, pages, signal)
      if (signal.aborted) return
      if (result.status !== "ready") {
        setJob({ status: "failed", error: result.status })
        return
      }

      const blob = new Blob([result.bytes], { type: "application/pdf" })
      const file = new File([blob], "grayscale.pdf", {
        type: "application/pdf",
      })
      const pdf = await openEditablePdf(file, signal).catch(() => undefined)
      if (signal.aborted) return
      if (pages.length) {
        setPage((current) => (pages.includes(current) ? current : pages[0]!))
      }
      setJob({
        status: "ready",
        blob,
        pdf,
        pages,
        remainingColor: result.remainingColor,
        signed: result.signed,
      })
    } catch {
      if (!signal.aborted) setJob({ status: "failed", error: "convertError" })
    }
  }

  const rangeError =
    invalidRange && ready
      ? m.rangeError.replace(
          "{total}",
          new Intl.NumberFormat(lang).format(ready.pdf.numPages)
        )
      : undefined
  const converted = job?.status === "ready" ? job : undefined
  const outputLabel = converted
    ? converted.pages.length && !converted.pages.includes(page)
      ? m.unchanged
      : m.grayscale
    : undefined

  return (
    <div className="grid min-w-0 gap-4">
      <FileDropPicker
        name={
          source?.status === "ready" ? source.file.name : (source?.name ?? "")
        }
        compactName
        icon={ImageIcon}
        accept=".pdf,application/pdf"
        formats="PDF"
        labels={{
          chooseFile: m.open,
          changeFile: m.change,
          dropHint: m.drop,
          privacy: m.privacy,
        }}
        example={{ label: m.sample, onClick: () => void open() }}
        onFile={(file) => void open(file)}
      />
      {source?.status === "opening" && (
        <p
          role="status"
          className="flex items-center gap-2 text-sm text-muted-foreground"
        >
          <LoaderCircle
            className="size-4 shrink-0 animate-spin"
            aria-hidden="true"
          />
          {m.opening}
        </p>
      )}
      {source?.status === "failed" && (
        <Alert variant="destructive" className="text-start">
          <AlertDescription>{m[source.error]}</AlertDescription>
        </Alert>
      )}
      {ready && (
        <>
          <ConvertControls
            range={range}
            setRange={(value) => {
              setRange(value)
              setInvalidRange(false)
              clearConversion()
            }}
            rangeError={rangeError}
            busy={busy}
            hasResult={Boolean(converted)}
            start={() => void start()}
            cancel={() => {
              clearConversion()
              startButton.current?.focus()
            }}
            startButton={startButton}
            messages={m}
          />
          {job?.status === "failed" && (
            <Alert variant="destructive" className="text-start">
              <AlertDescription>{m[job.error]}</AlertDescription>
            </Alert>
          )}
          {converted && (
            <DownloadResult
              download={() =>
                downloadBlob(
                  converted.blob,
                  `${ready.file.name.replace(/\.pdf$/i, "")}-grayscale.pdf`
                )
              }
              remainingColor={converted.remainingColor}
              signed={converted.signed}
              messages={m}
            />
          )}
          <GrayscalePreview
            source={ready.pdf}
            output={converted?.pdf}
            outputLabel={outputLabel}
            page={page}
            setPage={setPage}
            lang={lang}
            messages={m}
          />
        </>
      )}
    </div>
  )
}
