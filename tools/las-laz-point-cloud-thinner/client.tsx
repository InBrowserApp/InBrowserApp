import { useEffect, useId, useRef, useState } from "react"
import { parseNumber } from "@workspace/localized-number"
import { terrainLas } from "@workspace/model-mesh/las-example"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Box, Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { LasFileError, readHeader } from "./header"
import type english from "./messages/en.json"
import type { Sampling } from "./thin"
import type { ThinEvent, ThinRequest } from "./worker"

export type Messages = { readonly [Key in keyof typeof english]: string }

type Loaded = { file: File; points: number }
type FileState = Loaded | LasFileError["kind"]

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [name, setName] = useState("")
  const [source, setSource] = useState<FileState>()
  const [mode, setMode] = useState<Sampling["mode"]>("stride")
  const [stride, setStride] = useState("4")
  const [voxel, setVoxel] = useState("1")
  const [job, setJob] = useState<ThinEvent>()
  const worker = useRef<Worker | null>(null)
  const resultHeading = useRef<HTMLHeadingElement>(null)
  const request = useRef(0)
  const inputId = useId()
  const helpId = useId()
  const progressId = useId()
  const loaded = typeof source === "object" ? source : undefined
  const running = job?.type === "progress"
  const result = job?.type === "done" ? job : undefined
  const isStride = mode === "stride"
  const parameter = isStride ? stride : voxel
  const parsed = parseNumber(parameter, lang)
  const value = parsed.kind === "valid" ? parsed.value : 0
  const sampling: Sampling | undefined =
    mode === "stride"
      ? Number.isSafeInteger(value) && value >= 2
        ? { mode, step: value }
        : undefined
      : value > 0
        ? { mode, size: value }
        : undefined
  const count = new Intl.NumberFormat(lang)
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 1,
  })

  useEffect(() => () => worker.current?.terminate(), [])
  useEffect(() => {
    if (result) resultHeading.current?.focus()
  }, [result])

  function abort() {
    worker.current?.terminate()
    worker.current = null
    setJob(undefined)
  }

  async function open(file: File) {
    const current = ++request.current
    abort()
    setName(file.name)
    setSource(undefined)
    try {
      const header = await readHeader(file)
      if (current !== request.current) return
      const extent = Math.max(0, ...header.extent.filter(Number.isFinite))
      const size = Math.max(extent / 50, ...header.scale)
      setVoxel(
        new Intl.NumberFormat(lang, {
          useGrouping: false,
          maximumSignificantDigits: 3,
        }).format(size)
      )
      setSource({ file, points: header.points })
    } catch (cause) {
      if (current === request.current) {
        setSource(cause instanceof LasFileError ? cause.kind : "invalid")
      }
    }
  }

  function start(loaded: Loaded, sampling: Sampling) {
    try {
      const task = new Worker(new URL("./worker.ts", import.meta.url), {
        type: "module",
      })
      worker.current = task
      function receive(event: ThinEvent) {
        if (worker.current !== task) return
        if (event.type !== "progress") {
          task.terminate()
          worker.current = null
        }
        setJob(event)
      }
      task.onmessage = ({ data }: MessageEvent<ThinEvent>) => receive(data)
      const fail = () => receive({ type: "error", message: "failed" })
      task.onerror = fail
      task.onmessageerror = fail
      setJob({ type: "progress", percent: 0 })
      task.postMessage({ file: loaded.file, sampling } satisfies ThinRequest)
    } catch {
      abort()
      setJob({ type: "error", message: "failed" })
    }
  }

  return (
    <section
      data-tool="las-laz-point-cloud-thinner"
      className="grid min-w-0 gap-4"
    >
      <FileDropPicker
        name={name}
        accept=".las,.laz"
        formats=".las, .laz"
        icon={Box}
        labels={m}
        example={{
          label: m.example,
          onClick: () =>
            void open(
              new File([terrainLas()], "terrain.las", {
                type: "application/octet-stream",
              })
            ),
        }}
        onFile={(file) => void open(file)}
      />
      {name && source === undefined && (
        <p
          role="status"
          className="flex items-center gap-2 text-sm text-muted-foreground"
        >
          <Spinner aria-hidden="true" /> {m.reading}
        </p>
      )}
      {typeof source === "string" && (
        <Alert variant="destructive" role="alert">
          <AlertDescription>{m[source]}</AlertDescription>
        </Alert>
      )}
      {loaded && (
        <>
          <div className="grid min-w-0 gap-4 rounded-lg border bg-card p-4">
            <div className="grid items-start gap-3 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm font-medium">
                {m.method}
                <select
                  value={mode}
                  disabled={running}
                  onChange={(event) => {
                    setMode(event.currentTarget.value as Sampling["mode"])
                    setJob(undefined)
                  }}
                  className="min-h-11 w-full min-w-0 rounded-md border border-input bg-background px-2 text-sm disabled:opacity-50 sm:min-h-9"
                >
                  <option value="stride">{m.strideMode}</option>
                  <option value="voxel">{m.voxelMode}</option>
                </select>
              </label>
              <div className="grid min-w-0 gap-1.5">
                <label htmlFor={inputId} className="text-sm font-medium">
                  {isStride ? m.stride : m.voxel}
                </label>
                <div className="flex min-w-0 items-center gap-2">
                  <Input
                    id={inputId}
                    dir="ltr"
                    autoComplete="off"
                    inputMode={isStride ? "numeric" : "decimal"}
                    className="h-11 sm:h-9"
                    disabled={running}
                    aria-describedby={helpId}
                    aria-invalid={!sampling}
                    value={parameter}
                    onChange={(event) => {
                      const update = isStride ? setStride : setVoxel
                      update(event.currentTarget.value)
                      setJob(undefined)
                    }}
                  />
                  {isStride && <span className="text-sm">{m.strideUnit}</span>}
                </div>
                <p id={helpId} className="text-sm text-muted-foreground">
                  {isStride ? m.strideHelp : m.voxelHelp}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <dl className="grid gap-1 text-sm">
                <dt className="text-muted-foreground">{m.inputPoints}</dt>
                <dd className="font-medium tabular-nums">
                  {count.format(loaded.points)}
                </dd>
              </dl>
              {running ? (
                <Button
                  variant="outline"
                  className="min-h-11 w-full sm:min-h-0 sm:w-auto"
                  onClick={abort}
                >
                  {m.cancel}
                </Button>
              ) : (
                <Button
                  className="min-h-11 w-full sm:min-h-0 sm:w-auto"
                  disabled={!sampling}
                  onClick={() => sampling && start(loaded, sampling)}
                >
                  {m.thin}
                </Button>
              )}
            </div>
            {running && (
              <div className="grid gap-1.5 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <p id={progressId} role="status">
                    {m.thinning}
                  </p>
                  <bdi aria-hidden="true" className="tabular-nums">
                    {percent.format(job.percent / 100)}
                  </bdi>
                </div>
                <progress
                  max={100}
                  value={job.percent}
                  aria-labelledby={progressId}
                  className="h-2 w-full accent-primary"
                />
              </div>
            )}
          </div>
          {job?.type === "error" && (
            <Alert variant="destructive" role="alert">
              <AlertDescription>{m[job.message]}</AlertDescription>
            </Alert>
          )}
          {result && (
            <div className="grid min-w-0 gap-3 rounded-lg border bg-card p-4">
              <h2 ref={resultHeading} tabIndex={-1} className="font-semibold">
                {m.result}
              </h2>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <dl
                  className="flex flex-wrap gap-x-6 gap-y-2 text-sm"
                  role="status"
                >
                  <div>
                    <dt className="text-muted-foreground">{m.kept}</dt>
                    <dd className="font-medium tabular-nums">
                      {count.format(result.kept)}{" "}
                      <bdi className="font-normal text-muted-foreground">
                        ({percent.format(result.kept / loaded.points)})
                      </bdi>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">{m.removed}</dt>
                    <dd className="font-medium tabular-nums">
                      {count.format(loaded.points - result.kept)}
                    </dd>
                  </div>
                </dl>
                <Button
                  className="min-h-11 w-full sm:min-h-0 sm:w-auto"
                  onClick={() => {
                    const stem =
                      loaded.file.name.replace(/\.la[sz]$/i, "") ||
                      "point-cloud"
                    downloadBlob(result.file, `${stem}-thinned.las`)
                  }}
                >
                  <Download aria-hidden="true" /> {m.download}
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">{m.exportHelp}</p>
            </div>
          )}
        </>
      )}
    </section>
  )
}
