import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { FolderInput, ImageUp, ScanLine } from "@workspace/ui/icons"

import { format, Results, type Messages, type Result } from "./results"
import type { ScanMessage } from "./scan.worker"

const formats = "JPEG, PNG, WebP, AVIF"
const accept =
  "image/jpeg,image/png,image/webp,image/avif,.jpg,.jpeg,.png,.webp,.avif"

type Scan =
  | { kind: "idle" }
  | { kind: "running"; current: number }
  | { kind: "done"; result: Result }
  | { kind: "failed" }

function isPhoto(file: File) {
  return (
    /\.(?:jpe?g|png|webp|avif)$/i.test(file.name) ||
    /^image\/(?:jpeg|png|webp|avif)$/.test(file.type)
  )
}

export default function SimilarPhotoFinder({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [files, setFiles] = useState<File[]>([])
  const [scan, setScan] = useState<Scan>({ kind: "idle" })
  const [unsupported, setUnsupported] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const worker = useRef<Worker | null>(null)
  const number = new Intl.NumberFormat(lang).format

  useEffect(() => () => worker.current?.terminate(), [])

  function addPhotos(incoming: File[]) {
    if (!incoming.length) return
    const photos = incoming.filter(isPhoto)
    setUnsupported(photos.length === 0)
    if (!photos.length) return
    setFiles((list) => [...list, ...photos])
    setScan({ kind: "idle" })
  }

  function finish(state: Scan) {
    worker.current?.terminate()
    worker.current = null
    setScan(state)
  }

  function start() {
    setUnsupported(false)
    setScan({ kind: "running", current: 0 })
    try {
      const job = new Worker(new URL("./scan.worker.ts", import.meta.url), {
        type: "module",
      })
      worker.current = job
      job.onmessage = ({ data }: MessageEvent<ScanMessage>) => {
        if (worker.current !== job) return
        if (data.kind === "progress") {
          setScan({ kind: "running", current: data.current })
        } else {
          finish(
            data.kind === "done"
              ? { kind: "done", result: data }
              : { kind: "failed" }
          )
        }
      }
      job.onerror = () => {
        if (worker.current === job) finish({ kind: "failed" })
      }
      job.postMessage(files)
    } catch {
      finish({ kind: "failed" })
    }
  }

  const busy = scan.kind === "running"
  const progress = busy ? scan.current : 0
  const label = format(m.selected, { count: number(files.length) })
  const scanLabel =
    progress === files.length
      ? m.matching
      : format(m.scanning, {
          current: number(progress),
          total: number(files.length),
        })

  return (
    <div className="grid min-w-0 gap-4">
      <div inert={busy}>
        <FileDropPicker
          name={files.length ? label : ""}
          accept={accept}
          formats={formats}
          icon={ImageUp}
          labels={m}
          onFiles={addPhotos}
        />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <input
          ref={input}
          type="file"
          multiple
          {...{ webkitdirectory: "" }}
          className="hidden"
          onChange={(event) => {
            addPhotos(Array.from(event.currentTarget.files ?? []))
            event.currentTarget.value = ""
          }}
        />
        <Button
          type="button"
          variant="outline"
          className="min-h-10 sm:min-h-8"
          disabled={busy}
          onClick={() => input.current?.click()}
        >
          <FolderInput data-icon="inline-start" aria-hidden="true" />
          {m.chooseFolder}
        </Button>
        {busy ? (
          <Button
            type="button"
            variant="outline"
            onClick={() => finish({ kind: "idle" })}
          >
            {m.cancel}
          </Button>
        ) : (
          <Button
            type="button"
            className="min-h-10 sm:min-h-8"
            disabled={files.length < 2}
            onClick={start}
          >
            <ScanLine data-icon="inline-start" aria-hidden="true" />
            {m.scan}
          </Button>
        )}
        {files.length > 0 && (
          <Button
            type="button"
            variant="ghost"
            disabled={busy}
            onClick={() => {
              setFiles([])
              setScan({ kind: "idle" })
              setUnsupported(false)
            }}
          >
            {m.clear}
          </Button>
        )}
      </div>
      {busy && (
        <p role="status" className="text-sm text-muted-foreground">
          {scanLabel}
        </p>
      )}
      {!busy && files.length === 1 && (
        <p role="status" className="text-sm text-muted-foreground">
          {m.minimum}
        </p>
      )}
      {unsupported && (
        <p role="status" className="text-sm text-muted-foreground">
          {m.unsupported}
        </p>
      )}
      {scan.kind === "failed" && (
        <p role="status" className="text-sm text-destructive">
          {m.failed}
        </p>
      )}
      {scan.kind === "done" && (
        <Results result={scan.result} files={files} lang={lang} messages={m} />
      )}
    </div>
  )
}
