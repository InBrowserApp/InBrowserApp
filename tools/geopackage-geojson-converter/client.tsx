import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { OfflineMap } from "@workspace/ui/components/tool/offline-map"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { ArrowLeftRight, Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type english from "./messages/en.json"
import type { Request, Reply } from "./convert.worker"

export type Messages = { readonly [Key in keyof typeof english]: string }
type Input = File | "example"
type Layers = Extract<Reply, { kind: "layers" }>["layers"]
type Outcome = Exclude<Reply, { kind: "layers" }>

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const workerRef = useRef<Worker | null>(null)
  const selection = useRef(0)
  const [request, setRequest] = useState<{ file: Input }>()
  const [layers, setLayers] = useState<Layers>()
  const [index, setIndex] = useState(0)
  const [outcome, setOutcome] = useState<Outcome>()

  function open(file: Input) {
    workerRef.current?.terminate()
    workerRef.current = null
    setLayers(undefined)
    selection.current = 0
    setIndex(0)
    setOutcome(undefined)
    setRequest({ file })
  }

  function select(next: number) {
    selection.current = next
    setIndex(next)
    setOutcome(undefined)
    workerRef.current?.postMessage({
      kind: "layer",
      index: next,
    } satisfies Request)
  }

  useEffect(() => {
    if (!request) return
    const worker = new Worker(new URL("./convert.worker.ts", import.meta.url), {
      type: "module",
    })
    workerRef.current = worker
    worker.onmessage = ({ data }: MessageEvent<Reply>) => {
      if (workerRef.current !== worker) return
      if (data.kind === "layers") {
        setLayers(data.layers)
        select(
          Math.max(
            0,
            data.layers.findIndex(({ type }) => type === "features")
          )
        )
      } else if (data.index === undefined || data.index === selection.current)
        setOutcome(data)
    }
    worker.onerror = (event) => {
      event.preventDefault()
      if (workerRef.current === worker)
        setOutcome({ kind: "error", error: "invalid" })
    }
    worker.postMessage({ kind: "open", file: request.file } satisfies Request)
    return () => {
      if (workerRef.current === worker) workerRef.current = null
      worker.terminate()
    }
  }, [request])

  const result = outcome?.kind === "converted" ? outcome.result : undefined
  const canMap = Boolean(result?.preview.length)
  const filename =
    request?.file === "example"
      ? "bay-example.gpkg"
      : (request?.file.name ?? "")
  const number = new Intl.NumberFormat(lang)
  return (
    <section
      data-tool="geopackage-geojson-converter"
      className="grid min-w-0 gap-4"
    >
      <FileDropPicker
        name={filename}
        accept=".gpkg,.geojson,.json"
        formats=".gpkg, .geojson, .json"
        icon={ArrowLeftRight}
        labels={m}
        example={{ label: m.example, onClick: () => open("example") }}
        onFile={open}
      />
      {layers && layers.length > 1 && (
        <label className="grid min-w-0 gap-1.5 text-sm font-medium sm:max-w-96">
          {m.layer}
          <select
            value={index}
            onChange={(event) => select(Number(event.currentTarget.value))}
            className="min-h-11 w-full min-w-0 rounded-md border border-input bg-background px-2 text-sm sm:min-h-9"
          >
            {layers.map(({ title }, position) => (
              <option key={position} value={position} dir="auto">
                {title}
              </option>
            ))}
          </select>
        </label>
      )}
      {request && !outcome && (
        <p
          role="status"
          className="flex items-center gap-2 text-sm text-muted-foreground"
        >
          <Spinner aria-hidden="true" /> {layers ? m.converting : m.reading}
        </p>
      )}
      {outcome?.kind === "error" && (
        <Alert variant="destructive" role="alert">
          <AlertDescription>{m[outcome.error]}</AlertDescription>
        </Alert>
      )}
      {result && (
        <>
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-3 rounded-lg border bg-card p-4">
            <div className="grid min-w-0 gap-1">
              <p className="font-medium wrap-anywhere">
                <bdi>{result.name}</bdi>
              </p>
              <dl className="flex flex-wrap gap-x-2 text-sm text-muted-foreground">
                <dt>{m.features}</dt>
                <dd className="tabular-nums">{number.format(result.count)}</dd>
              </dl>
            </div>
            <Button
              className="min-h-11 w-full sm:min-h-0 sm:w-auto"
              onClick={() => {
                const stem = result.name.replace(/[\\/:]/g, "_") || "features"
                downloadBlob(result.output, `${stem}.${result.format}`)
              }}
            >
              <Download aria-hidden="true" />
              {result.format === "gpkg"
                ? m.downloadGeopackage
                : m.downloadGeojson}
            </Button>
            {canMap && result.count > result.preview.length && (
              <p className="basis-full text-sm text-muted-foreground">
                {m.preview
                  .replace("{shown}", number.format(result.preview.length))
                  .replace("{total}", number.format(result.count))}
              </p>
            )}
          </div>
          {canMap && <OfflineMap features={result.preview} messages={m} />}
        </>
      )}
    </section>
  )
}
