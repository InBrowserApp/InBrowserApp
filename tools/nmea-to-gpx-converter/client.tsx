import { useEffect, useId, useRef, useState } from "react"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Folder, Route } from "@workspace/ui/icons"
import { example } from "./example"
import { Results } from "./results"
import type { Reply, Request } from "./conversion.worker"
import type { Messages } from "./messages"

const defaultGap = 30

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const picker = useRef<HTMLInputElement>(null)
  const worker = useRef<Worker>(null)
  const id = useId()
  const [source, setSource] = useState<string | File>("")
  const [gap, setGap] = useState(String(defaultGap))
  const [result, setResult] = useState<Reply | "working">()
  const file = typeof source === "string" ? undefined : source
  const sourceText = typeof source === "string" ? source : ""
  const gapLimit = Number(gap)
  const validGap = Number.isFinite(gapLimit) && gapLimit >= 1

  useEffect(() => () => worker.current?.terminate(), [])

  function stop() {
    worker.current?.terminate()
    worker.current = null
    setResult(undefined)
  }

  function convert(next: string | File, seconds: number) {
    stop()
    setSource(next)
    setResult("working")
    const task = new Worker(
      new URL("./conversion.worker.ts", import.meta.url),
      { type: "module" }
    )
    worker.current = task
    function finish(reply: Reply) {
      if (task !== worker.current) return
      task.terminate()
      worker.current = null
      setResult(reply)
    }
    task.onmessage = ({ data }: MessageEvent<Reply>) => finish(data)
    task.onerror = (event) => {
      event.preventDefault()
      finish("fileError")
    }
    task.postMessage({ source: next, gap: seconds } satisfies Request)
  }

  function open(file: File) {
    if (validGap) {
      convert(file, gapLimit)
    } else {
      stop()
      setSource(file)
    }
  }

  const filename = file
    ? `${file.name.replace(/\.[^.]*$/, "") || "track"}.gpx`
    : "nmea-track.gpx"
  return (
    <div
      data-tool="nmea-to-gpx-converter"
      className="grid items-start gap-5 lg:grid-cols-2"
    >
      <form
        className="min-w-0 space-y-3 rounded-xl border p-4"
        onSubmit={(event) => {
          event.preventDefault()
          convert(source, gapLimit)
        }}
        onDragOver={(event) => {
          if (event.dataTransfer.types.includes("Files")) event.preventDefault()
        }}
        onDrop={(event) => {
          const file = event.dataTransfer.files[0]
          if (!file) return
          event.preventDefault()
          open(file)
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label className="text-sm font-semibold" htmlFor={id}>
            {m.input}
          </label>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => picker.current?.click()}
          >
            <Folder aria-hidden="true" />
            {m.open}
          </Button>
        </div>
        <input
          type="file"
          accept=".txt,.nmea,.log,.gps,text/plain"
          ref={picker}
          hidden
          onChange={(event) => {
            const file = event.currentTarget.files?.[0]
            event.currentTarget.value = ""
            if (file) open(file)
          }}
        />
        <p id={`${id}-help`} className="text-sm text-muted-foreground">
          {m.inputHelp}
        </p>
        {file && (
          <p dir="auto" className="rounded-md bg-muted p-2 text-sm break-all">
            {file.name}
          </p>
        )}
        <Textarea
          id={id}
          aria-describedby={`${id}-help`}
          className="field-sizing-fixed h-32 max-h-64 resize-y overflow-auto font-mono sm:h-40"
          dir="ltr"
          spellCheck={false}
          placeholder="$GNRMC,162001.00,A,…"
          value={sourceText}
          wrap="off"
          onChange={(event) => {
            stop()
            setSource(event.target.value)
          }}
        />
        <label className="flex flex-wrap items-center gap-2 text-sm">
          <span>{m.gapSeconds}</span>
          <Input
            className="w-20"
            dir="ltr"
            type="number"
            min={1}
            step="any"
            required
            value={gap}
            onChange={(event) => {
              stop()
              setGap(event.target.value)
            }}
          />
        </label>
        <div className="flex flex-wrap gap-2">
          <Button
            type="submit"
            disabled={result === "working" || (!file && !sourceText.trim())}
          >
            <Route aria-hidden="true" />
            {m.convert}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              if (!validGap) setGap(String(defaultGap))
              convert(example, validGap ? gapLimit : defaultGap)
            }}
          >
            {m.example}
          </Button>
        </div>
      </form>
      <section className="min-w-0 space-y-3 rounded-xl border p-4">
        <h2 className="text-base font-semibold">{m.result}</h2>
        {result === "fileError" ? (
          <Alert role="alert" variant="destructive">
            <AlertDescription>{m.fileError}</AlertDescription>
          </Alert>
        ) : !result || result === "working" ? (
          <p
            role="status"
            className="flex items-center gap-2 text-sm text-muted-foreground"
          >
            {result === "working" && <Spinner aria-hidden="true" />}
            {result === "working" ? m.working : m.pending}
          </p>
        ) : (
          <Results
            result={result}
            filename={filename}
            lang={lang}
            messages={m}
          />
        )}
      </section>
    </div>
  )
}
