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
import { ChartSpline, Folder } from "@workspace/ui/icons"
import { ProfileChart } from "./chart"
import { exampleLine, TerrainPreview } from "./terrain-preview"
import type English from "./messages/en.json"
import type { ProfileSample, Transect } from "./profile"
import type { Reply, Request } from "./profile.worker"

export type Messages = typeof English
type Terrain = Extract<Reply, { type: "ready" }>
type Result = ProfileSample[] | "sampleError" | "sampling"

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const worker = useRef<Worker>(null)
  const sequence = useRef(0)
  const [source, setSource] = useState<File | "example" | null>(null)
  const [terrain, setTerrain] = useState<Terrain>()
  const [error, setError] = useState<"invalid" | "unsupported">()
  const [line, setLine] = useState<Transect>()
  const [result, setResult] = useState<Result>()

  useEffect(() => () => worker.current?.terminate(), [])

  function plot(line: Transect) {
    setLine(line)
    setResult("sampling")
    worker.current!.postMessage({
      type: "sample",
      line,
      id: ++sequence.current,
    } satisfies Request)
  }

  function open(next: File | "example" | null) {
    worker.current?.terminate()
    worker.current = null
    setTerrain(undefined)
    setLine(undefined)
    setResult(undefined)
    setError(undefined)
    setSource(next)
    if (!next) return
    const task = new Worker(new URL("./profile.worker.ts", import.meta.url), {
      type: "module",
    })
    worker.current = task
    task.onmessage = ({ data }: MessageEvent<Reply>) => {
      if (worker.current !== task) return
      switch (data.type) {
        case "ready":
          setTerrain(data)
          if (next === "example") {
            plot(
              exampleLine(
                data.preview.details.width,
                data.preview.details.height
              )
            )
          }
          break
        case "invalid":
        case "unsupported":
          setError(data.type)
          break
        case "profile":
        case "sampleError":
          if (data.id === sequence.current) {
            setResult(data.type === "profile" ? data.samples : data.type)
          }
          break
      }
    }
    task.onerror = (event) => {
      event.preventDefault()
      if (worker.current !== task) return
      task.terminate()
      worker.current = null
      setTerrain(undefined)
      setError("invalid")
    }
    task.postMessage({ type: "open", file: next } satisfies Request)
  }

  const file = source === "example" ? terrain?.file : source
  const busy = Boolean(source && !terrain && !error)
  return (
    <DocumentWorkspace
      tool="dem-elevation-profile"
      file={file ?? null}
      onFile={open}
      accept=".tif,.tiff,image/tiff"
      active={Boolean(terrain)}
      fitContent
      lang={lang}
      messages={m}
      renderEmpty={(chooseFile) => (
        <Empty className="min-h-72">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <ChartSpline aria-hidden="true" />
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
              disabled={busy}
              onClick={() => open("example")}
            >
              {m.example}
            </Button>
          </div>
        </Empty>
      )}
    >
      {busy && (
        <p
          role="status"
          className="flex items-center gap-2 p-4 text-sm text-muted-foreground"
        >
          <Spinner aria-hidden="true" />
          {m.reading}
        </p>
      )}
      {error && (
        <Alert role="alert" variant="destructive" className="m-3 w-auto">
          <AlertDescription>{m[error]}</AlertDescription>
        </Alert>
      )}
      {terrain && (
        <div className="grid gap-6 p-4 lg:grid-cols-2 lg:p-5">
          <TerrainPreview
            preview={terrain.preview}
            line={line}
            messages={m}
            onLine={plot}
          />
          <section className="min-w-0 space-y-3">
            <h2 className="text-base font-semibold">{m.profile}</h2>
            <div className="space-y-3 rounded-lg border p-3">
              {Array.isArray(result) &&
              result.some(({ elevation }) => elevation !== null) ? (
                <ProfileChart
                  samples={result}
                  lang={lang}
                  messages={m}
                  filename={terrain.file.name.replace(/\.[^.]+$/, "")}
                />
              ) : (
                <p
                  role="status"
                  className="flex min-h-32 items-center justify-center gap-2 text-center text-sm text-muted-foreground"
                >
                  {result === "sampling" && <Spinner aria-hidden="true" />}
                  {result === undefined
                    ? m.pending
                    : Array.isArray(result)
                      ? m.empty
                      : m[result]}
                </p>
              )}
            </div>
          </section>
        </div>
      )}
    </DocumentWorkspace>
  )
}
