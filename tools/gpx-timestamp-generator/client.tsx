import { useId, useState, useEffect, useRef } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { CalendarClock, Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { fitDownloadName } from "@workspace/ui/lib/fit-download-name"
import type { Result, Summary, Timing } from "./worker"

import { example } from "./example"
import { schedule, clock, type Unit, type Mode } from "./core/timing"
import type english from "./messages/en.json"
export type Messages = typeof english
type Props = { messages: Messages; lang: string }
type Source = {
  saving: boolean
  save: (timing: Timing) => void
  track: Summary
}
const button = "h-auto min-h-10 max-w-full whitespace-normal"
const select =
  "h-11 min-w-0 rounded-md border border-input bg-background px-2 text-base dark:scheme-dark"
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"

function Editor({ messages: m, lang, track, saving, save }: Props & Source) {
  const id = useId()
  const [anchor, setAnchor] = useState(() =>
    new Date().toISOString().slice(0, 16)
  )
  const [unit, setUnit] = useState<Unit>("km/h")
  const [mode, setMode] = useState<Mode>("speed")
  const [values, setValues] = useState({ speed: "12", minutes: "30" })
  const timing = schedule(
    track.distance,
    anchor,
    mode,
    values[mode],
    unit,
    lang
  )
  const error = typeof timing === "string" ? timing : null
  const rows = {
    points: track.count.toLocaleString(lang),
    distance: new Intl.NumberFormat(lang, {
      style: "unit",
      unit: "kilometer",
      maximumSignificantDigits: 6,
    }).format(track.distance / 1000),
    duration: typeof timing === "object" ? clock(timing.duration) : "—",
    finish:
      typeof timing === "object"
        ? timing.finish.replace("T", " ").replace(/(\.000)?Z$/, "")
        : "—",
  }

  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <div className={panel}>
        <div className="grid min-w-0 gap-1.5">
          <Label htmlFor={id}>{m.start}</Label>
          <Input
            type="datetime-local"
            step="0.001"
            dir="ltr"
            id={id}
            value={anchor}
            min="0001-01-01T00:00"
            max="9999-12-31T23:59:59.999"
            className="h-11 min-w-0 max-[360px]:px-1 max-[360px]:text-sm md:text-base dark:scheme-dark"
            aria-invalid={error === "badStart"}
            aria-describedby={error === "badStart" ? id + "error" : undefined}
            onChange={(e) => setAnchor(e.target.value)}
          />
        </div>
        <div className="grid min-w-0 gap-1.5">
          <Label htmlFor={id + "mode"}>{m.method}</Label>
          <select
            className={select}
            id={id + "mode"}
            value={mode}
            onChange={(e) => setMode(e.target.value as Mode)}
          >
            <option value="speed">{m.speed}</option>
            <option value="minutes">{m.minutes}</option>
          </select>
        </div>
        <div className="grid min-w-0 gap-1.5">
          <Label htmlFor={id + "amount"}>{m[mode]}</Label>
          <div className="flex min-w-0 gap-2">
            <Input
              id={id + "amount"}
              inputMode="decimal"
              dir="ltr"
              className="h-11 min-w-0 flex-1 md:text-base"
              value={values[mode]}
              onChange={(e) =>
                setValues({
                  ...values,
                  [mode]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                })
              }
              aria-invalid={!!error && error !== "badStart"}
              aria-describedby={
                error && error !== "badStart" ? id + "error" : undefined
              }
            />
            {mode === "speed" && (
              <select
                aria-label={m.unit}
                className={select + " w-24"}
                dir="ltr"
                value={unit}
                onChange={(e) => setUnit(e.target.value as Unit)}
              >
                <option>km/h</option>
                <option>mph</option>
              </select>
            )}
          </div>
        </div>
        {error && (
          <p
            role="alert"
            id={id + "error"}
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
      <section className={panel + " bg-muted/30"}>
        <h2 className="font-medium">{m.preview}</h2>
        <div role="status">
          <dl className="grid gap-2 text-sm tabular-nums">
            {(Object.keys(rows) as (keyof typeof rows)[]).map((k) => (
              <div
                className="flex flex-wrap items-baseline justify-between gap-2 border-t pt-2"
                key={k}
              >
                <dt>{m[k]}</dt>
                <dd className="font-semibold">
                  <bdi dir="ltr">{rows[k]}</bdi>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="text-sm text-muted-foreground">{m.note}</p>
        {track.replace && <p className="text-sm font-medium">{m.replace}</p>}
        <Button
          className={button + " justify-self-start"}
          disabled={!!error || saving}
          aria-busy={saving}
          onClick={typeof timing === "object" ? () => save(timing) : undefined}
        >
          {saving ? <Spinner aria-hidden="true" /> : <Download />}
          {m.download}
        </Button>
      </section>
    </div>
  )
}
export default function Client({ messages, lang }: Props) {
  const [name, setName] = useState("")
  const [result, setResult] = useState<Result | "reading">()
  const [saving, setSaving] = useState(false)
  const active = useRef<Worker | null>(null)
  useEffect(() => () => active.current?.terminate(), [])
  function open(file: File) {
    active.current?.terminate()
    active.current = null
    setSaving(false)
    setName(file.name)
    setResult("reading")
    try {
      const worker = new Worker(new URL("./worker.ts", import.meta.url), {
        type: "module",
      })
      active.current = worker
      function receive(data: Result | Blob) {
        if (active.current !== worker) return
        if (data instanceof Blob) {
          const suffix = "-estimated.gpx"
          setSaving(false)
          downloadBlob(
            data,
            fitDownloadName(file.name.replace(/\.gpx$/i, ""), suffix.length) +
              suffix
          )
          return
        }
        if (typeof data === "string") {
          worker.terminate()
          active.current = null
        }
        setResult(data)
      }
      worker.onmessage = ({ data }: MessageEvent<Result | Blob>) =>
        receive(data)
      worker.onerror = worker.onmessageerror = () => receive("invalid")
      worker.postMessage(file)
    } catch {
      setResult("invalid")
    }
  }
  return (
    <div className="grid min-w-0 gap-4">
      <FileDropPicker
        name={name}
        compactName
        accept=".gpx,application/gpx+xml"
        formats=".gpx · 32 MiB"
        icon={CalendarClock}
        labels={messages}
        example={{
          label: messages.example,
          onClick: () => open(new File([example], "example.gpx")),
        }}
        onFile={open}
      />
      {typeof result === "string" && (
        <p
          role={result === "reading" ? "status" : "alert"}
          className={
            result === "reading" ? "text-sm" : "text-sm text-destructive"
          }
        >
          {messages[result]}
        </p>
      )}
      {typeof result === "object" && (
        <Editor
          saving={saving}
          save={({ start, duration }) => {
            setSaving(true)
            active.current!.postMessage({ start, duration })
          }}
          track={result}
          messages={messages}
          lang={lang}
        />
      )}
    </div>
  )
}
