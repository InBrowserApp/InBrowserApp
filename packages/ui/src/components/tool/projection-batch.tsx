import { useEffect, useId, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"
import { Globe, LoaderCircle } from "@workspace/ui/icons"
import {
  ProjectionBatchResults,
  type ProjectionReport,
} from "./projection-batch-results"
type BatchError = "targetError" | "batchError"
type FileError = "invalidFile" | "sourceError" | "conversionError"
type Result = { error: BatchError } | ProjectionReport

export type ProjectionBatchMessages = Readonly<
  Record<
    | "chooseFile"
    | "changeFile"
    | "dropHint"
    | "privacy"
    | "example"
    | "batch"
    | "source"
    | "sourcePlaceholder"
    | "sourceHint"
    | "target"
    | "targetHint"
    | "reproject"
    | "working"
    | "results"
    | "download"
    | "zip"
    | BatchError
    | FileError,
    string
  >
>

function CrsField({
  label,
  hint,
  value,
  placeholder,
  list,
  disabled,
  onChange,
}: Readonly<{
  label: string
  hint: string
  value: string
  placeholder?: string
  list: string
  disabled: boolean
  onChange: (value: string) => void
}>) {
  const id = useId()
  return (
    <div className="grid min-w-0 gap-1.5 text-sm">
      <label htmlFor={id} className="font-medium">
        {label}
      </label>
      <Input
        id={id}
        aria-describedby={`${id}-hint`}
        dir="ltr"
        list={list}
        placeholder={placeholder}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
        spellCheck={false}
        autoComplete="off"
      />
      <p id={`${id}-hint`} className="text-muted-foreground">
        {hint}
      </p>
    </div>
  )
}

export function ProjectionBatch({
  messages,
  lang,
  formats,
  accept,
  mime,
  archiveName,
  defaultTarget,
  presets,
  example,
  createWorker,
}: Readonly<{
  messages: ProjectionBatchMessages
  lang: string
  formats: string
  accept: string
  mime: string
  archiveName: string
  defaultTarget: string
  presets: readonly string[]
  example: () => File[]
  createWorker: () => Worker
}>) {
  const list = useId()
  const activeWorker = useRef<Worker | null>(null)
  const [files, setFiles] = useState<File[]>([])
  const [source, setSource] = useState("")
  const [target, setTarget] = useState(defaultTarget)
  const [status, setStatus] = useState<Result | "working">()
  const working = status === "working"
  const result = working ? undefined : status

  useEffect(() => () => activeWorker.current?.terminate(), [])

  function choose(next: File[]) {
    activeWorker.current?.terminate()
    activeWorker.current = null
    setFiles(next)
    setStatus(undefined)
  }

  function run() {
    if (activeWorker.current) return
    let worker: Worker
    try {
      worker = createWorker()
    } catch {
      setStatus({ error: "batchError" })
      return
    }
    activeWorker.current = worker
    setStatus("working")

    function receive(response: Result) {
      if (activeWorker.current !== worker) return
      worker.terminate()
      activeWorker.current = null
      setStatus(response)
    }

    worker.onmessage = (event: MessageEvent<Result>) => receive(event.data)
    worker.onerror = (event) => {
      event.preventDefault()
      receive({ error: "batchError" })
    }
    worker.postMessage({ files, source, target })
  }

  const loaded = files.length > 0
  const report = result && "items" in result ? result : undefined

  return (
    <div className="grid min-w-0 gap-4">
      <FileDropPicker
        name={
          files.length === 1
            ? files[0]!.name
            : loaded
              ? `${messages.batch} (${files.length.toLocaleString(lang)})`
              : ""
        }
        accept={accept}
        formats={formats}
        icon={Globe}
        labels={messages}
        example={{
          label: messages.example,
          onClick: () => choose(example()),
        }}
        onFiles={choose}
      />
      <p role="status" className="sr-only">
        {working ? messages.working : report ? messages.results : ""}
      </p>
      {loaded && (
        <Card>
          <CardContent className="grid gap-4">
            <form
              className="grid gap-4"
              onSubmit={(event) => {
                event.preventDefault()
                run()
              }}
            >
              <datalist id={list}>
                {presets.map((value) => (
                  <option key={value} value={value} />
                ))}
              </datalist>
              <div className="grid gap-4 md:grid-cols-2">
                <CrsField
                  label={messages.source}
                  hint={messages.sourceHint}
                  placeholder={messages.sourcePlaceholder}
                  list={list}
                  value={source}
                  disabled={working}
                  onChange={(value) => {
                    setSource(value)
                    setStatus(undefined)
                  }}
                />
                <CrsField
                  label={messages.target}
                  hint={messages.targetHint}
                  list={list}
                  value={target}
                  disabled={working}
                  onChange={(value) => {
                    setTarget(value)
                    setStatus(undefined)
                  }}
                />
              </div>
              <Button
                type="submit"
                className="min-h-11 justify-self-start sm:min-h-0"
                disabled={working || !target.trim()}
              >
                {working ? (
                  <LoaderCircle
                    className="animate-spin motion-reduce:animate-none"
                    aria-hidden="true"
                  />
                ) : (
                  <Globe aria-hidden="true" />
                )}
                {working ? messages.working : messages.reproject}
              </Button>
            </form>
            {files.length > 1 && !report && (
              <ul className="grid max-h-24 gap-1 overflow-auto text-sm text-muted-foreground">
                {files.map((file, index) => (
                  <li key={index} className="wrap-anywhere">
                    <bdi>{file.name}</bdi>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      )}
      {result && "error" in result && (
        <p role="status" className="text-sm text-destructive">
          {messages[result.error]}
        </p>
      )}
      {report && (
        <ProjectionBatchResults
          report={report}
          messages={messages}
          archiveName={archiveName}
          mime={mime}
        />
      )}
    </div>
  )
}
