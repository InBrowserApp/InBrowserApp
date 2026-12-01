import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { VectorConversionResult } from "@workspace/ui/components/tool/vector-conversion-result"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { ArrowLeftRight } from "@workspace/ui/icons"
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
  const filename =
    request?.file === "example"
      ? "bay-example.gpkg"
      : (request?.file.name ?? "")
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
        <VectorConversionResult
          name={result.name}
          preview={result.preview}
          count={result.count}
          messages={m}
          lang={lang}
          downloadLabel={
            result.format === "gpkg" ? m.downloadGeopackage : m.downloadGeojson
          }
          extension={result.format}
          output={result.output}
        />
      )}
    </section>
  )
}
