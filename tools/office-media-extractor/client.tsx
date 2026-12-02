import { useEffect, useRef, useState, type RefObject } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Download, FileImage, Music, Video } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import type { MediaFile } from "./media"
import type { Reply, Request } from "./worker"
import type English from "./messages/en.json"

type Messages = typeof English
type Listing =
  | { kind: "reading" | "error" }
  | { kind: "media"; media: MediaFile[] }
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

function sizeLabel(bytes: number, lang: string) {
  const [unit, divisor]: [string, number] =
    bytes >= 1024 ** 2
      ? ["megabyte", 1024 ** 2]
      : bytes >= 1024
        ? ["kilobyte", 1024]
        : ["byte", 1]
  return new Intl.NumberFormat(lang, {
    style: "unit",
    unit,
    unitDisplay: "short",
    maximumFractionDigits: 1,
  }).format(bytes / divisor)
}

function MediaItem({
  item,
  lang,
  messages: m,
}: {
  item: MediaFile
  lang: string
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
          {m[kind]} <span aria-hidden="true">·</span>{" "}
          <bdi>{sizeLabel(file.size, lang)}</bdi>
        </p>
      </div>
      <Button
        type="button"
        variant="outline"
        className="min-h-11 shrink-0"
        aria-label={m.downloadFile.replace(
          "{name}",
          () => `\u2068${file.name}\u2069`
        )}
        onClick={() => downloadBlob(file, file.name)}
      >
        <Download data-icon="inline-start" aria-hidden="true" />
        {m.download}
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
  const [source, setSource] = useState<File | null>(null)
  const [listing, setListing] = useState<Listing | null>(null)
  const [zip, setZip] = useState<"packing" | "error" | null>(null)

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
    setSource(file)
    setListing({ kind: "reading" })
    setZip(null)
    run({ kind: "extract", file }, (reply) =>
      setListing(reply.kind === "media" ? reply : { kind: "error" })
    )
  }

  const media = listing?.kind === "media" ? listing.media : undefined
  const resultLabel = media?.length
    ? m.results.replace(
        "{count}",
        new Intl.NumberFormat(lang).format(media.length)
      )
    : m.noMedia

  function downloadAll() {
    if (!source || !media?.length || worker.current) return
    const basename = source.name.replace(/\.(?:docx|pptx|xlsx)$/i, "")
    setZip("packing")
    run({ kind: "zip", files: media.map(({ file }) => file) }, (reply) => {
      if (reply.kind === "archive") {
        setZip(null)
        downloadBlob(reply.archive, `${basename || "office"}-media.zip`)
      } else setZip("error")
    })
  }

  return (
    <div className="min-w-0 space-y-4">
      <FileDropPicker
        name={source?.name ?? ""}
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
          listing?.kind === "reading" || media?.length === 0
            ? "flex items-center gap-2 text-sm text-muted-foreground"
            : "sr-only"
        }
      >
        {listing?.kind === "reading" && (
          <>
            <Spinner aria-hidden="true" />
            {m.reading}
          </>
        )}
        {media && resultLabel}
        {zip === "packing" && <span className="sr-only">{m.preparingZip}</span>}
      </div>
      {listing?.kind === "error" && (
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
              aria-disabled={zip === "packing" || undefined}
              onClick={downloadAll}
            >
              {zip === "packing" ? (
                <Spinner aria-hidden="true" />
              ) : (
                <Download data-icon="inline-start" aria-hidden="true" />
              )}
              {zip === "packing" ? m.preparingZip : m.downloadAll}
            </Button>
          </div>
          {zip === "error" && (
            <Alert variant="destructive">
              <AlertDescription>{m.zipFailed}</AlertDescription>
            </Alert>
          )}
          <ul className="divide-y rounded-xl border bg-card" role="list">
            {media.map((item) => (
              <MediaItem
                key={item.file.name}
                item={item}
                lang={lang}
                messages={m}
              />
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
