import { useEffect, useId, useRef, useState } from "react"
import {
  systemLabel,
  systems,
  webMercator,
} from "@workspace/geospatial/coordinate-systems"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"
import { Download, Globe, LoaderCircle } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { exampleBatch } from "./example"
import type { Job, Result } from "./batch"
import type english from "./messages/en.json"

export type Messages = { readonly [Key in keyof typeof english]: string }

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

export default function Client({
  messages,
  lang,
}: Readonly<{ messages: Messages; lang: string }>) {
  const list = useId()
  const activeWorker = useRef<Worker | null>(null)
  const [files, setFiles] = useState<File[]>([])
  const [source, setSource] = useState("")
  const [target, setTarget] = useState(systemLabel(webMercator))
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
      worker = new Worker(new URL("./convert.worker.ts", import.meta.url), {
        type: "module",
      })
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
    worker.postMessage({ files, source, target } satisfies Job)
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
        accept=".geojson,.json,application/geo+json"
        formats=".geojson, .json"
        icon={Globe}
        labels={messages}
        example={{
          label: messages.example,
          onClick: () => choose(exampleBatch()),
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
                {systems.map((system) => (
                  <option key={system.code} value={systemLabel(system)} />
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
        <Card>
          <CardHeader className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle>{messages.results}</CardTitle>
            {report.archive && (
              <Button
                type="button"
                variant="outline"
                onClick={() =>
                  downloadBlob(
                    new Blob([report.archive!], { type: "application/zip" }),
                    "reprojected-geojson.zip"
                  )
                }
              >
                <Download aria-hidden="true" />
                {messages.zip}
              </Button>
            )}
          </CardHeader>
          <CardContent>
            <ul className="grid gap-2">
              {report.items.map((item, index) => (
                <li
                  key={index}
                  className="flex min-w-0 flex-wrap items-center justify-between gap-3 rounded-lg border px-3 py-2 text-sm"
                >
                  <div className="min-w-0 flex-1 basis-28 wrap-anywhere">
                    <p className="font-medium">
                      <bdi>{item.input}</bdi>
                    </p>
                    <p
                      className={
                        "error" in item
                          ? "text-destructive"
                          : "text-muted-foreground"
                      }
                    >
                      {"error" in item ? (
                        messages[item.error]
                      ) : (
                        <bdi>{item.name}</bdi>
                      )}
                    </p>
                  </div>
                  {"text" in item && (
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        downloadBlob(
                          new Blob([item.text], {
                            type: "application/geo+json",
                          }),
                          item.name
                        )
                      }
                    >
                      <Download aria-hidden="true" />
                      {messages.download}
                    </Button>
                  )}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
