import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Alert, AlertTitle } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Download, FileArchive } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type {
  ZipResult,
  ZipSourceFormat,
} from "@workspace/archive/convert-to-zip"
import { ArchiveError, type ArchiveErrorCode } from "@workspace/archive/types"

export type ArchiveToZipMessages = {
  chooseFile: string
  changeFile: string
  dropHint: string
  privacy: string
  convert: string
  converting: string
  cancel: string
  ready: string
  files: string
  download: string
  unsupported: string
  unreadable: string
  unsafePath: string
  failed: string
  skipped: string
}

const archiveMime = {
  rar: "application/vnd.rar",
  "7z": "application/x-7z-compressed",
}
const errorMessages: Partial<
  Record<ArchiveErrorCode, keyof ArchiveToZipMessages>
> = {
  "unsupported-format": "unsupported",
  "archive-read-failed": "unreadable",
  "unsafe-path": "unsafePath",
}

export function ArchiveToZip({
  format,
  messages: m,
  lang,
}: {
  format: ZipSourceFormat
  messages: ArchiveToZipMessages
  lang: string
}) {
  const [file, setFile] = useState<File | null>(null)
  const [progress, setProgress] = useState<number | null>(null)
  const [result, setResult] = useState<ZipResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const active = useRef<AbortController | null>(null)
  const convertButton = useRef<HTMLButtonElement>(null)
  const focusDownload = useRef(false)
  const busy = progress !== null

  useEffect(() => () => active.current?.abort(), [])

  function stop() {
    active.current?.abort()
    active.current = null
    setProgress(null)
  }

  function selectFile(next: File) {
    stop()
    setFile(next)
    setResult(null)
    setError(null)
  }

  async function convert() {
    if (!file || active.current) return
    const job = new AbortController()
    active.current = job
    setProgress(0)
    setError(null)
    try {
      const { convertArchive } =
        await import("@workspace/archive/convert-to-zip")
      const zip = await convertArchive(file, format, job.signal, (value) => {
        if (!job.signal.aborted) setProgress(value)
      })
      if (!job.signal.aborted) {
        focusDownload.current = convertButton.current === document.activeElement
        setResult(zip)
      }
    } catch (reason) {
      if (!job.signal.aborted) {
        const key =
          reason instanceof ArchiveError
            ? errorMessages[reason.code]
            : undefined
        setError(key ? m[key] : m.failed)
      }
    } finally {
      if (active.current === job) {
        active.current = null
        setProgress(null)
      }
    }
  }

  return (
    <div className="space-y-4">
      <FileDropPicker
        name={file?.name ?? ""}
        accept={`.${format},${archiveMime[format]}`}
        formats={`.${format}`}
        icon={FileArchive}
        labels={m}
        onFile={selectFile}
      />
      {error && (
        <Alert variant="destructive">
          <AlertTitle>{error}</AlertTitle>
        </Alert>
      )}
      {file && !result && (
        <div className="flex flex-wrap items-center gap-3">
          <Button
            ref={convertButton}
            aria-disabled={busy}
            onClick={convert}
            className="min-h-11 sm:min-h-8"
          >
            {busy ? (
              <Spinner aria-hidden="true" />
            ) : (
              <FileArchive aria-hidden="true" />
            )}
            {busy ? m.converting : m.convert}
          </Button>
          {busy && (
            <>
              {progress > 0 && (
                <span
                  role="progressbar"
                  aria-label={m.converting}
                  aria-valuenow={Math.round(progress * 100)}
                  className="text-sm text-muted-foreground tabular-nums"
                >
                  <bdi>
                    {new Intl.NumberFormat(lang, { style: "percent" }).format(
                      progress
                    )}
                  </bdi>
                </span>
              )}
              <Button
                variant="outline"
                className="min-h-11 sm:min-h-8"
                onClick={() => {
                  stop()
                  convertButton.current?.focus()
                }}
              >
                {m.cancel}
              </Button>
            </>
          )}
        </div>
      )}
      <p role="status" className="sr-only">
        {busy ? m.converting : result && m.ready}
      </p>
      {result && (
        <Card>
          <CardHeader className="gap-3 sm:flex sm:items-start sm:justify-between">
            <div className="min-w-0 space-y-1">
              <CardTitle role="heading" aria-level={2}>
                {m.ready}
              </CardTitle>
              <p className="font-medium wrap-anywhere">
                <bdi>{result.name}</bdi>
              </p>
              <dl className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                <dt>{m.files}</dt>
                <dd>{new Intl.NumberFormat(lang).format(result.files)}</dd>
              </dl>
            </div>
            <Button
              ref={(button) => {
                if (button && focusDownload.current) {
                  focusDownload.current = false
                  button.focus()
                }
              }}
              className="min-h-11 sm:min-h-8"
              onClick={() => downloadBlob(result.file, result.name)}
            >
              <Download aria-hidden="true" />
              {m.download}
            </Button>
          </CardHeader>
          {result.skipped && (
            <CardContent>
              <p className="text-sm text-muted-foreground">{m.skipped}</p>
            </CardContent>
          )}
        </Card>
      )}
    </div>
  )
}
