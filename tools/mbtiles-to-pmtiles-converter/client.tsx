import { useEffect, useRef, useState } from "react"
import { DocumentWorkspace } from "@workspace/ui/components/tool/document-workspace"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@workspace/ui/components/ui/empty"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Download, Folder, Layers } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type { Reply } from "./convert.worker"
import type English from "./messages/en.json"

export type Messages = typeof English

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [source, setSource] = useState<File | "example" | null>(null)
  const [reply, setReply] = useState<Reply>()
  const worker = useRef<Worker>(null)
  const converted = reply && typeof reply !== "string" ? reply : undefined
  const file = source === "example" ? (converted?.file ?? null) : source

  useEffect(
    () => () => {
      worker.current?.terminate()
      worker.current = null
    },
    []
  )

  function open(next: File | "example" | null) {
    worker.current?.terminate()
    worker.current = null
    setSource(next)
    setReply(undefined)
    if (!next) return
    const task = new Worker(new URL("./convert.worker.ts", import.meta.url), {
      type: "module",
    })
    worker.current = task
    function finish(result: Reply) {
      if (worker.current !== task) return
      task.terminate()
      worker.current = null
      setReply(result)
    }
    task.onmessage = ({ data }: MessageEvent<Reply>) => finish(data)
    task.onerror = (event) => {
      event.preventDefault()
      finish("invalid")
    }
    task.postMessage(next)
  }

  return (
    <DocumentWorkspace
      tool="mbtiles-to-pmtiles-converter"
      file={file}
      onFile={open}
      accept=".mbtiles,application/x-sqlite3"
      active={Boolean(converted)}
      fitContent
      lang={lang}
      messages={m}
      renderEmpty={(chooseFile) => (
        <Empty className="min-h-72">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Layers aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>{m.drop}</EmptyTitle>
            <EmptyDescription>
              {m.formats} {m.privacy}
            </EmptyDescription>
          </EmptyHeader>
          <div className="flex flex-wrap justify-center gap-2">
            <Button data-file-open onClick={chooseFile}>
              <Folder aria-hidden="true" />
              {m.open}
            </Button>
            <Button
              variant="outline"
              disabled={source === "example" && !reply}
              onClick={() => open("example")}
            >
              {m.example}
            </Button>
          </div>
        </Empty>
      )}
    >
      {source && !reply && (
        <p
          role="status"
          className="flex items-center gap-2 p-4 text-sm text-muted-foreground"
        >
          <Spinner aria-hidden="true" />
          {m.converting}
        </p>
      )}
      {typeof reply === "string" && (
        <Alert role="alert" variant="destructive" className="m-3 w-auto">
          <AlertDescription>{m[reply]}</AlertDescription>
        </Alert>
      )}
      {converted && <Result converted={converted} messages={m} lang={lang} />}
    </DocumentWorkspace>
  )
}

function Result({
  converted,
  messages: m,
  lang,
}: {
  converted: Exclude<Reply, string>
  messages: Messages
  lang: string
}) {
  const { file, result } = converted
  const name = `${file.name.replace(/\.[^.]+$/, "") || "map"}.pmtiles`
  const number = new Intl.NumberFormat(lang)
  const bytes = result.output.byteLength
  const [unit, divisor] =
    bytes >= 1024 * 1024
      ? ["megabyte", 1024 * 1024]
      : bytes >= 1024
        ? ["kilobyte", 1024]
        : ["byte", 1]
  const size = new Intl.NumberFormat(lang, {
    style: "unit",
    unit,
    maximumFractionDigits: 1,
  }).format(bytes / divisor)
  const zooms =
    result.minZoom === result.maxZoom
      ? number.format(result.minZoom)
      : `${number.format(result.minZoom)}–${number.format(result.maxZoom)}`
  const fields = [
    [m.format, result.format],
    [m.zooms, zooms],
    [m.tiles, number.format(result.tiles)],
    [m.size, size],
  ]
  return (
    <div data-suppress-language-suggestion className="space-y-4 p-4 sm:p-6">
      <div className="space-y-1">
        <h2 className="font-semibold" aria-live="polite">
          {m.converted}
        </h2>
        <p className="text-sm wrap-anywhere text-muted-foreground">
          <bdi>{name}</bdi>
        </p>
      </div>
      <dl className="grid grid-cols-2 gap-4 rounded-lg bg-muted/60 p-4 text-sm sm:grid-cols-4">
        {fields.map(([label, value]) => (
          <div key={label} className="min-w-0 space-y-1">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="font-medium tabular-nums">
              <bdi dir={label === m.zooms ? "ltr" : undefined}>{value}</bdi>
            </dd>
          </div>
        ))}
      </dl>
      <Button
        className="w-full sm:w-auto"
        onClick={() =>
          downloadBlob(
            new Blob([result.output], { type: "application/octet-stream" }),
            name
          )
        }
      >
        <Download aria-hidden="true" data-icon="inline-start" />
        {m.download}
      </Button>
    </div>
  )
}
