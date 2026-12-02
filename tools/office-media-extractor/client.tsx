import { useEffect, useRef, useState, type RefObject } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Download, FileImage, Music, Video } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { fileSizeFormatter } from "@workspace/ui/lib/format-file-size"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import type { MediaFile } from "./media"
import type { Reply, Request } from "./worker"
import type English from "./messages/en.json"

type Messages = typeof English
type State = { source: File } & (
  | { kind: "reading" | "error" }
  | { kind: "media"; media: MediaFile[]; zip: "packing" | "error" | null }
)
const icons = { image: FileImage, audio: Music, video: Video }
const previews = new Set([
  "image/png",
  "image/jpeg",
  "image/gif",
  "image/webp",
  "image/avif",
  "image/bmp",
])

function stopWorker(worker: RefObject<Worker | null>) {
  const active = worker.current
  worker.current = null
  active?.terminate()
}

function MediaItem({
  item,
  size,
  messages: m,
}: {
  item: MediaFile
  size: string
  messages: Messages
}) {
  const { file, kind } = item
  const [fallback, setFallback] = useState(false)
  const preview = useObjectUrl(
    !fallback && previews.has(file.type) ? file : null
  )
  const Icon = icons[kind]
  return (
    <li className="flex min-w-0 items-center gap-3 p-3 sm:px-4">
      <div
        className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-md bg-muted text-muted-foreground"
        aria-hidden="true"
      >
        {preview ? (
          <img
            src={preview}
            alt=""
            loading="lazy"
            decoding="async"
            className="size-full object-contain"
            onError={() => setFallback(true)}
          />
        ) : (
          <Icon className="size-5" />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <p
          className="line-clamp-2 text-sm font-medium wrap-anywhere"
          title={file.name}
        >
          <bdi>{file.name}</bdi>
        </p>
        <p className="text-xs text-muted-foreground">
          {m[kind]} <span aria-hidden="true">·</span> <bdi>{size}</bdi>
        </p>
      </div>
      <Button
        type="button"
        variant="outline"
        className="min-h-11 shrink-0 max-[360px]:size-11 max-[360px]:p-0"
        aria-label={m.downloadFile.replace(
          "{name}",
          () => `\u2068${file.name}\u2069`
        )}
        onClick={() => downloadBlob(file, file.name)}
      >
        <Download data-icon="inline-start" aria-hidden="true" />
        <span className="max-[360px]:sr-only">{m.download}</span>
      </Button>
    </li>
  )
}

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const worker = useRef<Worker | null>(null)
  const [state, setState] = useState<State | null>(null)

  useEffect(() => () => stopWorker(worker), [])

  function run(request: Request, receive: (reply: Reply) => void) {
    stopWorker(worker)
    try {
      const active = new Worker(new URL("./worker.ts", import.meta.url), {
        type: "module",
      })
      worker.current = active
      const finish = (reply: Reply) => {
        if (worker.current !== active) return
        stopWorker(worker)
        receive(reply)
      }
      active.onmessage = ({ data }: MessageEvent<Reply>) => finish(data)
      const fail = () => finish({ kind: "error" })
      active.onerror = fail
      active.onmessageerror = fail
      active.postMessage(request)
    } catch {
      stopWorker(worker)
      receive({ kind: "error" })
    }
  }

  function select(file: File) {
    setState({ kind: "reading", source: file })
    run({ kind: "extract", file }, (reply) =>
      setState(
        reply.kind === "media"
          ? { ...reply, source: file, zip: null }
          : { kind: "error", source: file }
      )
    )
  }

  const reading = state?.kind === "reading"
  const listing = state?.kind === "media" ? state : null
  const media = listing?.media
  const packing = listing?.zip === "packing"
  const resultLabel = media?.length
    ? m.results.replace(
        "{count}",
        new Intl.NumberFormat(lang).format(media.length)
      )
    : m.noMedia
  const status = reading
    ? m.reading
    : packing
      ? m.preparingZip
      : media && resultLabel
  const formatSize = fileSizeFormatter(lang)

  function downloadAll() {
    if (!listing?.media.length || worker.current) return
    setState({ ...listing, zip: "packing" })
    run(
      { kind: "zip", files: listing.media.map(({ file }) => file) },
      (reply) => {
        setState({ ...listing, zip: reply.kind === "archive" ? null : "error" })
        if (reply.kind === "archive") {
          const basename = listing.source.name.replace(
            /\.(?:docx|pptx|xlsx)$/i,
            ""
          )
          downloadBlob(reply.archive, `${basename || "office"}-media.zip`)
        }
      }
    )
  }

  return (
    <div className="min-w-0 space-y-4">
      <FileDropPicker
        name={state?.source.name ?? ""}
        compactName
        accept=".docx,.pptx,.xlsx"
        formats="DOCX · PPTX · XLSX"
        icon={FileImage}
        labels={{
          chooseFile: m.chooseFile,
          changeFile: m.changeFile,
          dropHint: m.dropHint,
        }}
        onFile={select}
      />
      <div
        role="status"
        className={
          reading || media?.length === 0
            ? "flex items-center gap-2 text-sm text-muted-foreground"
            : "sr-only"
        }
      >
        {reading && <Spinner aria-hidden="true" />}
        {status}
      </div>
      {state?.kind === "error" && (
        <Alert variant="destructive">
          <AlertDescription>{m.failed}</AlertDescription>
        </Alert>
      )}
      {!!media?.length && (
        <section
          aria-labelledby="office-media-results"
          className="min-w-0 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="office-media-results" className="text-lg font-semibold">
              {resultLabel}
            </h2>
            <Button
              type="button"
              className="min-h-11"
              aria-disabled={packing || undefined}
              onClick={downloadAll}
            >
              {packing ? (
                <Spinner aria-hidden="true" />
              ) : (
                <Download data-icon="inline-start" aria-hidden="true" />
              )}
              {packing ? m.preparingZip : m.downloadAll}
            </Button>
          </div>
          {listing?.zip === "error" && (
            <Alert variant="destructive">
              <AlertDescription>{m.zipFailed}</AlertDescription>
            </Alert>
          )}
          <ul className="divide-y rounded-xl border bg-card" role="list">
            {media.map((item) => (
              <MediaItem
                key={item.file.name}
                item={item}
                size={formatSize(item.file.size)}
                messages={m}
              />
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
