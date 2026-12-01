import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { VectorConversionResult } from "@workspace/ui/components/tool/vector-conversion-result"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { ArrowLeftRight } from "@workspace/ui/icons"
import { exampleName } from "./example"
import type english from "./messages/en.json"
import type { Request, Reply } from "./convert.worker"

export type Messages = { readonly [Key in keyof typeof english]: string }
type Input = File | "example"
type Outcome = Exclude<Reply, { kind: "objects" }>

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const workerRef = useRef<Worker | null>(null)
  const selection = useRef<number | null>(null)
  const [request, setRequest] = useState<{ file: Input }>()
  const [objects, setObjects] = useState<string[]>()
  const [index, setIndex] = useState<number | null>(null)
  const [outcome, setOutcome] = useState<Outcome>()

  function open(file: Input) {
    workerRef.current?.terminate()
    workerRef.current = null
    selection.current = null
    setObjects(undefined)
    setIndex(null)
    setOutcome(undefined)
    setRequest({ file })
  }

  function select(next: number | null) {
    selection.current = next
    setIndex(next)
    setOutcome(undefined)
    workerRef.current?.postMessage({
      kind: "select",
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
      if (data.kind === "objects") setObjects(data.names)
      else if (data.index === selection.current) setOutcome(data)
    }
    worker.onerror = (event) => {
      event.preventDefault()
      if (workerRef.current === worker)
        setOutcome({
          kind: "error",
          index: selection.current,
          error: "invalid",
        })
    }
    worker.postMessage({ kind: "open", file: request.file } satisfies Request)
    return () => {
      if (workerRef.current === worker) workerRef.current = null
      worker.terminate()
    }
  }, [request])

  const name =
    request?.file === "example" ? exampleName : (request?.file.name ?? "")
  const result = outcome?.kind === "converted" ? outcome.result : undefined
  return (
    <section
      data-tool="topojson-geojson-converter"
      className="grid min-w-0 gap-4"
    >
      <FileDropPicker
        name={name}
        accept=".topojson,.geojson,.json"
        formats=".topojson, .geojson, .json"
        icon={ArrowLeftRight}
        labels={m}
        example={{ label: m.example, onClick: () => open("example") }}
        onFile={open}
      />
      {objects && objects.length > 1 && (
        <label className="grid min-w-0 gap-1.5 text-sm font-medium sm:max-w-96">
          {m.object}
          <select
            className="min-h-11 w-full min-w-0 rounded-md border border-input bg-background px-2 text-sm sm:min-h-9"
            value={index ?? ""}
            onChange={(event) =>
              select(
                event.currentTarget.value === ""
                  ? null
                  : Number(event.currentTarget.value)
              )
            }
          >
            <option value="">{m.all}</option>
            {objects.map((item, position) => (
              <option dir="auto" key={item} value={position}>
                {item}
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
          <Spinner aria-hidden="true" /> {m.reading}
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
            result.format === "topojson"
              ? m.downloadTopojson
              : m.downloadGeojson
          }
          extension={result.format}
          output={result.output}
        />
      )}
    </section>
  )
}
