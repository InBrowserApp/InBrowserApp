import { useEffect, useRef, useState } from "react"
import { DocumentWorkspace } from "@workspace/ui/components/tool/document-workspace"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/ui/table"
import { Table2, Upload } from "@workspace/ui/icons"
import type { Request, Response } from "./read.worker"
import type English from "./messages/en.json"

type Messages = typeof English
type ArrayResponse = Extract<Response, { type: "array" }>

export default function NumpyViewer({
  messages: m,
  language,
}: {
  messages: Messages
  language: string
}) {
  const [input, setInput] = useState<{ file: File; id: number } | null>(null)
  const [exampleError, setExampleError] = useState(false)
  const sequence = useRef(0)

  function open(file: File | null) {
    const id = ++sequence.current
    setExampleError(false)
    setInput(file ? { file, id } : null)
  }

  async function openExample() {
    const id = ++sequence.current
    setExampleError(false)
    try {
      const { default: url } = await import("./assets/weather-sample.npz?url")
      const response = await fetch(url)
      if (!response.ok) throw new Error("Could not open example")
      const blob = await response.blob()
      if (sequence.current === id) open(new File([blob], "weather-sample.npz"))
    } catch {
      if (sequence.current === id) setExampleError(true)
    }
  }

  return (
    <DocumentWorkspace
      tool="numpy-viewer"
      file={input?.file ?? null}
      onFile={open}
      accept=".npy,.npz"
      active={Boolean(input)}
      fitContent
      lang={language}
      messages={m}
      renderEmpty={(chooseFile) => (
        <div className="flex flex-col items-center gap-3 px-4 py-10 text-center">
          <Table2 className="size-8 text-muted-foreground" aria-hidden="true" />
          <p className="text-sm text-muted-foreground">{m.dropHint}</p>
          <div className="mt-1 flex flex-wrap justify-center gap-2">
            <Button data-file-open className="min-h-11" onClick={chooseFile}>
              <Upload data-icon="inline-start" aria-hidden="true" />
              {m.open}
            </Button>
            <Button
              variant="outline"
              className="min-h-11"
              onClick={() => void openExample()}
            >
              {m.example}
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">{m.privacy}</p>
        </div>
      )}
    >
      {exampleError && (
        <p role="alert" className="p-4 text-sm text-destructive">
          {m.invalid}
        </p>
      )}
      {input && (
        <ArrayReader
          key={input.id}
          file={input.file}
          messages={m}
          language={language}
        />
      )}
    </DocumentWorkspace>
  )
}

function ArrayReader({
  file,
  messages: m,
  language,
}: {
  file: File
  messages: Messages
  language: string
}) {
  const [names, setNames] = useState<string[] | null>(null)
  const [index, setIndex] = useState(0)
  const [result, setResult] = useState<Exclude<
    Response,
    { type: "archive" }
  > | null>(null)
  const worker = useRef<Worker>(null)
  const selected = useRef(0)

  function select(next: number) {
    selected.current = next
    setIndex(next)
    setResult(null)
    worker.current?.postMessage({
      type: "select",
      index: next,
    } satisfies Request)
  }

  useEffect(() => {
    const input = new Worker(new URL("./read.worker.ts", import.meta.url), {
      type: "module",
    })
    worker.current = input
    input.onmessage = ({ data }: MessageEvent<Response>) => {
      if (data.type === "archive") {
        setNames(data.names)
      } else if (!("index" in data) || data.index === selected.current) {
        setResult(data)
      }
    }
    input.onerror = (event) => {
      event.preventDefault()
      setResult({ type: "invalid" })
    }
    input.postMessage({ type: "open", file } satisfies Request)
    return () => {
      input.terminate()
      worker.current = null
    }
  }, [file])

  const message =
    result?.type === "invalid" || result?.type === "invalidArray"
      ? m[result.type]
      : null

  return (
    <div className="min-h-0 overflow-y-auto">
      {names && names.length > 0 && (
        <label className="grid gap-1.5 border-b p-4 text-sm font-medium">
          {m.archiveArray}
          <select
            className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-ring sm:max-w-md"
            dir="auto"
            value={index}
            onChange={(event) => select(Number(event.currentTarget.value))}
          >
            {names.map((name, position) => (
              <option key={position} value={position}>
                {name}
              </option>
            ))}
          </select>
        </label>
      )}
      {message ? (
        <p role="alert" className="p-4 text-sm text-destructive">
          {message}
        </p>
      ) : names?.length === 0 ? (
        <p role="status" className="p-4 text-sm text-muted-foreground">
          {m.noArrays}
        </p>
      ) : result?.type === "array" ? (
        <ArrayDetails data={result.data} messages={m} language={language} />
      ) : (
        <p
          role="status"
          className="flex items-center gap-2 p-4 text-sm text-muted-foreground"
        >
          <Spinner aria-hidden="true" />
          {m.loading}
        </p>
      )}
    </div>
  )
}

function ArrayDetails({
  data,
  messages: m,
  language,
}: {
  data: ArrayResponse["data"]
  messages: Messages
  language: string
}) {
  const { dtype, structured, shape, elements, fortran, samples } = data
  const number = new Intl.NumberFormat(language)
  const fields = [
    [
      m.shape,
      shape.length ? <bdi dir="ltr">[{shape.join(", ")}]</bdi> : m.scalar,
    ],
    [
      m.dataType,
      structured ? (
        <details>
          <summary className="cursor-pointer">{m.structured}</summary>
          <bdi dir="ltr" className="font-mono text-xs">
            {dtype.length > 2048 ? `${dtype.slice(0, 2048)}…` : dtype}
          </bdi>
        </details>
      ) : (
        <bdi dir="ltr">{dtype}</bdi>
      ),
    ],
    [m.elements, number.format(elements)],
    [m.order, fortran ? m.fortranOrder : m.cOrder],
  ] as const
  return (
    <>
      <dl className="grid grid-cols-2 gap-4 border-b p-4 text-sm sm:grid-cols-4">
        {fields.map(([label, value]) => (
          <div className="min-w-0" key={label}>
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="mt-1 font-medium wrap-anywhere">{value}</dd>
          </div>
        ))}
      </dl>
      <section className="grid gap-3 p-4">
        <h2 className="text-sm font-semibold">{m.preview}</h2>
        <p className="text-sm text-muted-foreground">
          {samples.length > 0
            ? m.previewRange
                .replace("{shown}", number.format(samples.length))
                .replace("{total}", number.format(elements))
            : elements === 0n
              ? m.empty
              : m.unsupported}
        </p>
        {samples.length > 0 && (
          <div className="max-h-[min(24rem,56vh)] overflow-auto rounded-md border">
            <Table className="table-fixed" aria-label={m.preview}>
              <TableHeader className="bg-muted/50">
                <TableRow>
                  <TableHead scope="col" className="w-2/5">
                    {m.index}
                  </TableHead>
                  <TableHead scope="col">{m.value}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {samples.map(({ index, value }) => (
                  <TableRow key={index.join(",")}>
                    <TableCell className="font-mono text-xs wrap-anywhere whitespace-normal">
                      <bdi dir="ltr">[{index.join(", ")}]</bdi>
                    </TableCell>
                    <TableCell className="font-mono text-xs wrap-anywhere whitespace-pre-wrap">
                      <bdi dir="auto">{value || '""'}</bdi>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </section>
    </>
  )
}
