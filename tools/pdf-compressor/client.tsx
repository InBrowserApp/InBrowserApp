import { useEffect, useRef, useState } from "react"

import { DocumentDownload } from "@workspace/ui/components/tool/document-download"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Check, FileText, LoaderCircle } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"

import { CompressionSettings, targetSize } from "./compression-options"
import type { CompressionOptions } from "./compression-options"
import { PdfPreview } from "./preview"
import { formatReduction, formatSize } from "./sizes"
import type { CompressionRequest, CompressionResult } from "./protocol"
import type englishMessages from "./messages/en.json"

export type Messages = typeof englishMessages

type Props = { lang: string; messages: Messages }
type Result = Extract<
  CompressionResult,
  { status: "compressed" | "noSavings" | "signed" | "alreadyFits" }
>
type ErrorMessage = "oneFile" | Exclude<CompressionResult, Result>["status"]
type Activity = "idle" | "compressing" | "cancelled" | Result

export default function PdfCompressor({ lang, messages }: Props) {
  const picker = useRef<HTMLInputElement>(null)
  const worker = useRef<Worker | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const [options, setOptions] = useState<CompressionOptions>({
    level: "balanced",
    limit: "500000",
    customKb: "",
  })
  const [dragging, setDragging] = useState(false)
  const [activity, setActivity] = useState<Activity>("idle")
  const [error, setError] = useState<ErrorMessage | null>(null)
  const busy = activity === "compressing"
  const result = typeof activity === "object" ? activity : null
  const compressed = result?.status === "compressed"
  const download = compressed ? result.blob : result && file
  const target = targetSize(options)
  const invalidTarget = options.level === "target" && target === undefined

  useEffect(
    () => () => {
      worker.current?.terminate()
      worker.current = null
    },
    []
  )

  function selectFile(files: FileList | null) {
    const nextFile = files?.[0]
    if (worker.current || !nextFile) return
    if (files.length > 1) {
      if (activity === "cancelled") setActivity("idle")
      setError("oneFile")
      return
    }
    setFile(nextFile)
    clearAttempt()
  }

  function clearAttempt() {
    setActivity("idle")
    setError(null)
  }

  function stopWorker() {
    worker.current?.terminate()
    worker.current = null
  }

  function finish(response: CompressionResult) {
    stopWorker()
    const { status } = response
    if (
      status === "compressed" ||
      status === "noSavings" ||
      status === "signed" ||
      status === "alreadyFits"
    ) {
      setActivity(response)
    } else {
      setActivity("idle")
      setError(status)
    }
  }

  function compress() {
    if (!file || worker.current || invalidTarget) return
    setError(null)
    setActivity("compressing")
    try {
      const task = new Worker(
        new URL("./compress.worker.ts", import.meta.url),
        {
          type: "module",
        }
      )
      worker.current = task

      const onResult = (response: CompressionResult) => {
        if (worker.current === task) finish(response)
      }
      task.onmessage = ({ data }: MessageEvent<CompressionResult>) =>
        onResult(data)
      task.onerror = task.onmessageerror = () => {
        onResult({ status: "compressionFailed" })
      }
      const request: CompressionRequest =
        options.level === "target"
          ? { file, level: "balanced", targetBytes: target }
          : { file, level: options.level }
      task.postMessage(request)
    } catch {
      finish({ status: "compressionFailed" })
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(22rem,0.8fr)]">
        <div className="flex min-w-0 flex-col gap-3">
          <input
            ref={picker}
            type="file"
            accept="application/pdf,.pdf"
            aria-label={messages.choosePdf}
            hidden
            disabled={busy}
            onChange={(event) => {
              selectFile(event.currentTarget.files)
              event.currentTarget.value = ""
            }}
          />
          <button
            type="button"
            className={cn(
              "flex min-h-64 w-full flex-col items-center justify-center gap-3 rounded-xl border border-dashed bg-muted/35 p-6 text-center transition-colors hover:border-primary/50 hover:bg-muted/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-wait",
              dragging && "border-primary bg-primary/5"
            )}
            disabled={busy}
            onClick={() => picker.current?.click()}
            onDragOver={(event) => {
              event.preventDefault()
              setDragging(!busy)
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(event) => {
              event.preventDefault()
              setDragging(false)
              selectFile(event.dataTransfer.files)
            }}
          >
            <span className="rounded-xl border bg-background p-3 text-primary shadow-xs">
              <FileText className="size-6" aria-hidden="true" />
            </span>
            <span className="max-w-full font-medium wrap-anywhere" dir="auto">
              {file?.name ?? messages.choosePdf}
            </span>
            <span className="text-sm text-muted-foreground">
              {file ? formatSize(file.size, lang) : messages.dropPdf}
            </span>
            {file && (
              <span className="text-sm font-medium underline underline-offset-4">
                {messages.changePdf}
              </span>
            )}
          </button>
          <p className="text-sm text-muted-foreground">{messages.privacy}</p>
        </div>

        <Card>
          <CardContent className="flex flex-col gap-4">
            <CompressionSettings
              options={options}
              busy={busy}
              lang={lang}
              messages={messages}
              onChange={(next) => {
                setOptions(next)
                clearAttempt()
              }}
            />
            <p className="text-sm text-muted-foreground">{messages.keepText}</p>
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                disabled={!file || busy || invalidTarget}
                onClick={compress}
              >
                {busy && (
                  <LoaderCircle
                    className="animate-spin motion-reduce:animate-none"
                    aria-hidden="true"
                  />
                )}
                {busy ? messages.compressing : messages.compress}
              </Button>
              {busy && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    stopWorker()
                    setActivity("cancelled")
                  }}
                >
                  {messages.cancel}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {error && (
        <Alert variant="destructive" role="alert">
          <AlertDescription>{messages[error]}</AlertDescription>
        </Alert>
      )}

      <div aria-live="polite">
        {activity === "cancelled" && (
          <p className="text-sm text-muted-foreground">{messages.cancelled}</p>
        )}
        {busy && <span className="sr-only">{messages.compressing}</span>}
        {file && result && download && (
          <Card>
            <CardContent className="flex flex-col gap-4">
              <h2 className="font-semibold">{messages.sizeComparison}</h2>
              <dl className="grid gap-2 sm:grid-cols-3">
                {[
                  [messages.originalSize, formatSize(file.size, lang)],
                  [messages.outputSize, formatSize(download.size, lang)],
                  [
                    messages.saved,
                    formatReduction(file.size, download.size, lang),
                  ],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-lg border bg-muted/30 p-3"
                  >
                    <dt className="text-sm text-muted-foreground">{label}</dt>
                    <dd className="mt-1 text-xl font-semibold tabular-nums">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
              {!compressed && (
                <p className="text-sm text-muted-foreground">
                  {messages[result.status]}
                </p>
              )}
              {target !== undefined && (
                <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="inline-flex items-center gap-2 font-medium">
                    {download.size <= target && (
                      <Check
                        className="size-4 shrink-0 text-emerald-700 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                    )}
                    {(download.size <= target
                      ? messages.targetMet
                      : messages.targetMissed
                    ).replace("{limit}", formatSize(target, lang, "limit"))}
                  </span>
                  <span className="text-xs text-muted-foreground tabular-nums">
                    ({formatSize(download.size, lang, "bytes")})
                  </span>
                </p>
              )}
              <div>
                <DocumentDownload
                  file={download}
                  filename={downloadName(file, compressed)}
                  label={
                    compressed ? messages.download : messages.downloadOriginal
                  }
                />
              </div>
            </CardContent>
          </Card>
        )}
      </div>
      {download && <PdfPreview file={download} messages={messages.preview} />}
    </div>
  )
}

function downloadName(file: File, compressed: boolean) {
  if (!compressed) return file.name
  return `${file.name.replace(/\.pdf$/i, "")}-compressed.pdf`
}
