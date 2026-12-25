import { useEffect, useId, useMemo, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Eraser,
  FileText,
  QrCode,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { parseBatch, type Format } from "./core/batch"
import { buildArchive, draw } from "./core/render"
import type english from "./messages/en.json"

export type Messages = typeof english
const example =
  "Desk 7\thttps://example.org/7\nDesk 8\thttps://example.org/8\nINV-0009"
const panel = "flex min-w-0 flex-col gap-3 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-10 max-w-full whitespace-normal"

export default function BulkQrCodeGenerator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const input = useRef<HTMLTextAreaElement>(null)
  const active = useRef<AbortController>(null)
  const [ready, setReady] = useState(false)
  const [source, setSource] = useState("")
  const [format, setFormat] = useState<Format>("png")
  const [index, setIndex] = useState(0)
  const [done, setDone] = useState<number | null>(null)
  const [failed, setFailed] = useState(false)
  const batch = useMemo(() => parseBatch(source), [source])
  const number = (n: number) => n.toLocaleString(lang)
  const validationError = Array.isArray(batch)
    ? null
    : m[batch.error].replace("{line}", number(batch.line))
  const entries = Array.isArray(batch) ? batch : []
  const entry = entries[index]
  const busy = done !== null
  const Action = source ? Eraser : FileText
  useEffect(() => {
    setReady(true)
    return () => active.current?.abort()
  }, [])
  function edit(text: string) {
    setSource(text)
    setIndex(0)
    setFailed(false)
  }
  async function download() {
    const job = new AbortController()
    active.current = job
    setDone(0)
    setFailed(false)
    try {
      const blob = await buildArchive(entries, format, job.signal, setDone)
      downloadBlob(blob, "qr-codes.zip")
    } catch {
      if (!job.signal.aborted) setFailed(true)
    } finally {
      setDone(null)
    }
  }
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-[minmax(0,3fr)_minmax(18rem,2fr)]">
      <section className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor={id} className="font-medium">
            {m.input}
          </label>
          <Button
            disabled={!ready || busy}
            variant="ghost"
            size="sm"
            className={button}
            onClick={() => {
              edit(source ? "" : example)
              input.current?.focus()
            }}
          >
            <Action />
            {source ? m.clear : m.example}
          </Button>
        </div>
        <p id={id + "-hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        <Textarea
          id={id}
          ref={input}
          disabled={!ready || busy}
          dir="auto"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          placeholder={m.placeholder}
          className="field-sizing-fixed min-h-36 flex-1 resize-y font-mono md:min-h-56 md:text-base"
          value={source}
          onChange={(e) => edit(e.target.value)}
          aria-invalid={!!validationError}
          aria-describedby={validationError ? id + "-error" : id + "-hint"}
        />
        {validationError && (
          <p
            role="alert"
            id={id + "-error"}
            className="text-sm text-destructive"
          >
            {validationError}
          </p>
        )}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="flex max-w-full flex-wrap items-center gap-2 text-sm font-medium">
            {m.format}
            <select
              disabled={!ready || busy}
              value={format}
              className="h-11 rounded-md border border-input bg-background px-3 text-base font-normal dark:scheme-dark"
              onChange={(e) => setFormat(e.target.value as Format)}
            >
              <option value="png">PNG</option>
              <option value="svg">SVG</option>
            </select>
          </label>
          {busy ? (
            <Button
              className={button}
              variant="outline"
              onClick={() => active.current?.abort()}
            >
              {m.cancel}
            </Button>
          ) : (
            <Button
              className={button}
              disabled={!entry}
              onClick={() => void download()}
            >
              <Download />
              {m.download}
            </Button>
          )}
        </div>
        {busy && (
          <p role="status" className="text-sm">
            {done === entries.length
              ? m.packing
              : m.working +
                " · " +
                number(done) +
                " / " +
                number(entries.length)}
          </p>
        )}
        {failed && (
          <p role="alert" className="text-sm text-destructive">
            {m.failed}
          </p>
        )}
      </section>
      <section className={panel} aria-label={m.preview}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.preview}</h2>
          {entries.length > 1 && (
            <div className="flex items-center gap-2" dir="ltr">
              <Button
                size="icon"
                variant="outline"
                aria-label={m.previous}
                disabled={!index}
                onClick={() => setIndex(index - 1)}
              >
                <ChevronLeft />
              </Button>
              <span className="text-sm tabular-nums">
                {number(index + 1)} / {number(entries.length)}
              </span>
              <Button
                size="icon"
                variant="outline"
                aria-label={m.next}
                disabled={index + 1 === entries.length}
                onClick={() => setIndex(index + 1)}
              >
                <ChevronRight />
              </Button>
            </div>
          )}
        </div>
        {entry ? (
          <figure className="grid min-w-0 flex-1 content-center justify-items-center gap-3">
            <Preview key={entry.value} value={entry.value} messages={m} />
            <figcaption
              className="grid max-w-full min-w-0 gap-1 text-center text-sm"
              aria-live="polite"
            >
              <bdi dir="ltr" className="font-medium">
                {entry.name}.{format}
              </bdi>
              <bdi className="max-h-20 overflow-auto whitespace-pre-wrap text-muted-foreground">
                {entry.value}
              </bdi>
            </figcaption>
          </figure>
        ) : (
          <div className="grid min-h-40 flex-1 place-content-center justify-items-center gap-3 rounded-lg border border-dashed bg-muted/30 p-5 text-center text-sm text-muted-foreground">
            <QrCode className="size-10" />
            {!validationError && m.empty}
          </div>
        )}
      </section>
    </div>
  )
}

// Keyed by payload so a failed render cannot leave the previous code visible.
function Preview({
  value,
  messages: m,
}: {
  value: string
  messages: Messages
}) {
  const preview = useRef<HTMLCanvasElement>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    void draw(preview.current!, value).catch(() => setFailed(true))
  }, [value])
  if (failed)
    return (
      <p role="alert" className="text-sm text-destructive">
        {m.failed}
      </p>
    )
  return (
    <canvas
      ref={preview}
      role="img"
      aria-label={m.preview}
      className="aspect-square h-auto! w-full! max-w-60 rounded-lg border bg-white"
    />
  )
}
