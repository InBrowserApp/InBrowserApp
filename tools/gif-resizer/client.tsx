import { useEffect, useId, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Preview } from "@workspace/ui/components/tool/animation-maker/preview"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Film, LoaderCircle } from "@workspace/ui/icons"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import { adjust, scaled, target, type Fields } from "./core/size"
import type { Reply, Request } from "./core/resize"
import type english from "./messages/en.json"

export type Messages = typeof english
type Source = Extract<Reply, { kind: "source" }> & { file: File }

export default function GifResizer({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const preview = useRef<HTMLDivElement>(null)
  const worker = useRef<Worker | null>(null)
  const [source, setSource] = useState<Source>()
  const [fields, setFields] = useState<Fields>({ width: "", height: "" })
  const [result, setResult] = useState<Extract<Reply, { kind: "result" }>>()
  const [status, setStatus] = useState<
    "reading" | "working" | "invalid" | "failed" | "limit"
  >()
  const url = useObjectUrl(source?.poster ?? null)
  const busy = status === "reading" || status === "working"
  const size = source && target(source.info, fields)
  function stop() {
    worker.current?.terminate()
    worker.current = null
  }
  useEffect(() => stop, [])
  useEffect(() => {
    if (result) preview.current!.scrollIntoView({ block: "nearest" })
  }, [result])
  function run(request: Request) {
    stop()
    setStatus(request.size ? "working" : "reading")
    try {
      const job = new Worker(new URL("./worker.ts", import.meta.url), {
        type: "module",
      })
      worker.current = job
      function finish(reply: Reply) {
        if (worker.current !== job) return
        stop()
        if (reply.kind === "source") {
          setSource({ ...reply, file: request.file })
          setFields(scaled(reply.info, 0.5))
          setResult(undefined)
        } else if (reply.kind === "result") setResult(reply)
        else {
          setStatus(reply.kind)
          return
        }
        setStatus(undefined)
      }
      job.onmessage = ({ data }: MessageEvent<Reply>) => finish(data)
      job.onerror = job.onmessageerror = () => finish({ kind: "failed" })
      job.postMessage(request)
    } catch {
      stop()
      setStatus("failed")
    }
  }
  function change(next: Fields) {
    setFields(next)
    setResult(undefined)
    setStatus(undefined)
  }
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] [&_button]:h-auto [&_button]:min-h-11 [&_button]:max-w-full [&_button]:whitespace-normal">
      <FileDropPicker
        name={source?.file.name ?? ""}
        compactName
        labels={m}
        icon={Film}
        formats="GIF"
        accept=".gif,image/gif"
        onFile={(file) => run({ file })}
      />
      {busy ? (
        <div className="flex flex-wrap items-center gap-2">
          <span role="status" className="flex items-center gap-2 text-sm">
            <LoaderCircle className="size-4 animate-spin" />
            {m[status]}
          </span>
          <Button
            variant="outline"
            onClick={() => {
              stop()
              setStatus(undefined)
            }}
          >
            {m.cancel}
          </Button>
        </div>
      ) : (
        status && (
          <p role="alert" className="text-sm text-destructive">
            {m[status]}
          </p>
        )
      )}
      {source && (
        <div className="grid min-w-0 gap-4 md:grid-cols-2">
          <section className="grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-semibold">{m.original}</h2>
              <bdi dir="ltr" className="text-sm text-muted-foreground">
                {source.info.width} × {source.info.height} px
              </bdi>
            </div>
            <div className="grid min-h-36 place-items-center overflow-hidden rounded-lg bg-muted/50">
              {url && (
                <img
                  alt={m.original}
                  src={url}
                  className="max-h-64 max-w-full object-contain"
                />
              )}
            </div>
          </section>
          <fieldset
            disabled={busy}
            className="grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4"
          >
            <div className="grid grid-cols-2 gap-3" dir="ltr">
              {(["width", "height"] as const).map((key) => (
                <div key={key} className="grid min-w-0 content-end gap-2">
                  <Label dir="auto" htmlFor={id + key}>
                    {m[key]}
                  </Label>
                  <Input
                    id={id + key}
                    value={fields[key]}
                    inputMode="numeric"
                    aria-describedby={id}
                    aria-invalid={size === "size"}
                    className="h-11 md:text-base"
                    onChange={(e) =>
                      change(adjust(source.info, key, e.target.value, lang))
                    }
                  />
                </div>
              ))}
            </div>
            <div className="grid grid-cols-4 gap-1">
              {[25, 50, 75, 150].map((percent) => {
                const preset = scaled(source.info, percent / 100)
                const selected =
                  fields.width === preset.width &&
                  fields.height === preset.height
                return (
                  <Button
                    key={percent}
                    className="px-1"
                    aria-pressed={selected}
                    variant={selected ? "secondary" : "outline"}
                    onClick={() => {
                      if (!selected) change(preset)
                    }}
                  >
                    {(percent / 100).toLocaleString(lang, { style: "percent" })}
                  </Button>
                )
              })}
            </div>
            <p
              id={id}
              className={
                typeof size === "string"
                  ? "text-sm text-destructive"
                  : "text-sm text-muted-foreground"
              }
            >
              {typeof size === "string" ? m[size] : m.hint}
            </p>
            <Button
              disabled={typeof size !== "object"}
              onClick={() => {
                if (typeof size === "object") run({ file: source.file, size })
              }}
            >
              {m.resize}
            </Button>
          </fieldset>
          {result && typeof size === "object" && (
            <div ref={preview} className="min-w-0 scroll-mb-4 md:col-span-2">
              <Preview
                messages={m}
                language={lang}
                width={size.width}
                height={size.height}
                result={result}
                downloadName={
                  source.file.name.replace(/\.gif$/i, "") + "-resized.gif"
                }
              />
            </div>
          )}
        </div>
      )}
    </div>
  )
}
