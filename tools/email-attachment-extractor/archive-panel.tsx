import { useEffect, useState } from "react"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Download, FileArchive } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type { ArchiveReply } from "./archive-worker"
import type { Messages } from "./types"

export function ArchivePanel({
  file,
  lang,
  messages: m,
  cancel,
}: {
  file: File
  lang: string
  messages: Messages
  cancel: () => void
}) {
  const [state, setState] = useState<{ file: File; reply: ArchiveReply }>()
  const reply = state?.file === file ? state.reply : undefined
  const busy = !reply || reply.kind === "progress"
  const busyFile = busy ? file : undefined

  useEffect(() => {
    if (!busyFile) return
    const source = busyFile
    setState(undefined)
    const worker = new Worker(new URL("./archive-worker.ts", import.meta.url), {
      type: "module",
    })
    worker.onmessage = ({ data }: MessageEvent<ArchiveReply>) =>
      setState({ file: source, reply: data })
    worker.onerror = () =>
      setState({
        file: source,
        reply: { kind: "error", reason: "archiveFailed" },
      })
    worker.postMessage(source)
    return () => {
      worker.onmessage = null
      worker.onerror = null
      worker.terminate()
    }
  }, [busyFile])

  const number = new Intl.NumberFormat(lang)
  const progress =
    reply?.kind === "progress"
      ? m.archiveProgress
          .replace("{done}", number.format(reply.done))
          .replace("{total}", number.format(reply.total))
      : ""
  const result = reply?.kind === "ready" ? reply : null
  const zip = result?.zip
  const readyLabel = zip ? m.zipReady : m.archiveEmpty
  const skipped = result?.skipped
    ? `${m.archiveSkipped} ${number.format(result.skipped)}`
    : ""
  const status = result
    ? [
        readyLabel,
        zip && `${m.archiveCount} ${number.format(result.count)}`,
        skipped,
      ]
        .filter(Boolean)
        .join(" ")
    : busy
      ? m.archiveReading
      : ""

  return (
    <section className="grid gap-3 p-4">
      <p role="status" className="sr-only">
        {status}
      </p>
      {reply?.kind === "error" ? (
        <Alert variant="destructive">
          <AlertDescription>{m[reply.reason]}</AlertDescription>
        </Alert>
      ) : result ? (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p
              className="flex items-center gap-2 font-medium"
              aria-hidden="true"
            >
              <FileArchive className="size-5 shrink-0" />
              {readyLabel}
            </p>
            {zip && (
              <Button
                className="min-h-11 w-full sm:w-auto"
                onClick={() =>
                  downloadBlob(
                    zip,
                    `${file.name.replace(/\.mbox$/i, "") || "mailbox"}-attachments.zip`
                  )
                }
              >
                <Download data-icon="inline-start" aria-hidden="true" />
                {m.zipDownload}
              </Button>
            )}
          </div>
          <dl className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-baseline gap-2">
              <dt className="text-muted-foreground">{m.archiveCount}</dt>
              <dd className="font-medium">{number.format(result.count)}</dd>
            </div>
            {result.skipped > 0 && (
              <div className="flex items-baseline gap-2">
                <dt className="text-muted-foreground">{m.archiveSkipped}</dt>
                <dd className="font-medium">{number.format(result.skipped)}</dd>
              </div>
            )}
          </dl>
        </>
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="flex items-center gap-2 text-sm" aria-hidden="true">
              <Spinner aria-hidden="true" />
              {m.archiveReading}
            </p>
            <Button variant="outline" onClick={cancel}>
              {m.cancel}
            </Button>
          </div>
          {reply?.kind === "progress" && (
            <>
              <progress
                className="h-2 w-full accent-primary"
                aria-label={m.archiveReading}
                aria-valuetext={progress}
                max={reply.total}
                value={reply.done}
              />
              <p className="text-sm text-muted-foreground" aria-hidden="true">
                {progress}
              </p>
            </>
          )}
        </>
      )}
    </section>
  )
}
