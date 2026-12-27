import { useEffect, useId, useMemo, useRef, useState } from "react"
import { flushSync } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import {
  BookOpen,
  Download,
  Eraser,
  ZoomIn,
  ZoomOut,
} from "@workspace/ui/icons"
import { chartPng, chartSvg } from "@workspace/ui/lib/chart-export"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { Input } from "@workspace/ui/components/ui/input"
import {
  analyze,
  label,
  sampleRows,
  delimiters,
  modes,
  type Mode,
  type Options,
} from "./core/grid"
import { Plot } from "./chart"
import { Values } from "./table"
import type english from "./messages/en.json"
export type Messages = typeof english

const defaultOptions: Options = { columns: true, rows: true, delimiter: "auto" }
const card =
  "grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"

export default function HeatmapMaker({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const area = useRef<HTMLTextAreaElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const example = m.sampleHeader + "\n" + sampleRows
  const [text, setText] = useState(example)
  const [options, setOptions] = useState(defaultOptions)
  const [mode, setMode] = useState<Mode>("global")
  const [show, setShow] = useState(true)
  const [title, setTitle] = useState("")
  const [zoomed, setZoomed] = useState(false)
  const [status, setStatus] = useState<"loading" | "ready" | "busy" | "failed">(
    "loading"
  )
  useEffect(() => setStatus("ready"), [])
  const result = useMemo(
    () => analyze(text, lang, options),
    [text, lang, options]
  )
  const number = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumFractionDigits: 4,
  }).format
  const format = (value: number) => number(value / 10000)
  const invalid = result.kind !== "valid" && result.kind !== "empty"
  const empty = !text.trim()
  const zoomLabel = zoomed ? m.zoomOut : m.zoomIn
  function edit(value: string) {
    setText(value)
    setStatus("ready")
  }
  async function save(format: "png" | "svg") {
    try {
      setStatus("busy")
      const source = chartSvg(svg.current!)
      const blob = format === "png" ? await chartPng(source, 2) : source
      downloadBlob(blob, "heatmap." + format)
      setStatus("ready")
    } catch {
      setStatus("failed")
    }
  }
  return (
    <fieldset
      onChange={() => {
        if (status === "failed") setStatus("ready")
      }}
      disabled={status === "loading" || status === "busy"}
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] [&_button]:h-auto [&_button]:min-h-11 [&_button]:max-w-full [&_button]:whitespace-normal"
    >
      <div className={card}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label htmlFor={id}>{m.data}</Label>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              flushSync(() => {
                edit(empty ? example : "")
                if (empty) {
                  setOptions(defaultOptions)
                  setTitle("")
                  setMode("global")
                  setShow(true)
                  setZoomed(false)
                }
              })
              area.current!.focus()
              if (empty) area.current!.select()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <Textarea
          ref={area}
          id={id}
          value={text}
          dir="ltr"
          spellCheck={false}
          onChange={(e) => edit(e.target.value)}
          className="field-sizing-fixed min-h-44 font-mono text-base sm:min-h-40 sm:text-sm"
          aria-invalid={invalid}
          aria-describedby={id + "hint" + (invalid ? " " + id + "error" : "")}
        />
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        {result.kind !== "valid" && (
          <p
            id={id + "error"}
            role={invalid ? "alert" : "status"}
            className={
              invalid
                ? "text-sm text-destructive"
                : "text-sm text-muted-foreground"
            }
          >
            {result.kind === "invalid"
              ? m.invalid
                  .replace("{row}", number(result.row))
                  .replace("{column}", number(result.column))
              : m[result.kind]}
          </p>
        )}
        <div className="grid">
          {(["columns", "rows"] as const).map((k) => (
            <label key={k} className="flex min-h-11 items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={options[k]}
                className="size-4 shrink-0 accent-primary"
                onChange={(e) =>
                  setOptions({ ...options, [k]: e.target.checked })
                }
              />
              {m[k]}
            </label>
          ))}
        </div>
        <label className="flex min-w-0 flex-wrap items-center gap-2 text-sm font-medium">
          {m.delimiter}
          <select
            value={options.delimiter}
            onChange={(e) =>
              setOptions({
                ...options,
                delimiter: e.target.value as Options["delimiter"],
              })
            }
            className="h-11 min-w-0 flex-auto rounded-lg border border-input bg-background px-2 text-base sm:text-sm dark:scheme-dark"
          >
            {(Object.keys(delimiters) as Options["delimiter"][]).map((k) => (
              <option key={k} value={k}>
                {m[k]}
              </option>
            ))}
          </select>
        </label>
        <Label htmlFor={id + "title"}>{m.title}</Label>
        <Input
          id={id + "title"}
          className="h-11"
          dir="auto"
          value={title}
          maxLength={48}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      {result.kind === "valid" && (
        <>
          <section className={card}>
            <label className="flex min-w-0 flex-wrap items-center gap-2 text-sm font-medium">
              {m.scale}
              <select
                className="h-11 min-w-0 flex-auto rounded-lg border border-input bg-background px-2 text-base sm:text-sm dark:scheme-dark"
                value={mode}
                onChange={(e) => setMode(e.target.value as Mode)}
              >
                {modes.map((k) => (
                  <option key={k} value={k}>
                    {m[k]}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex min-h-11 items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={show}
                className="size-4 shrink-0 accent-primary"
                onChange={(e) => setShow(e.target.checked)}
              />
              {m.show}
            </label>
            <div
              className="overflow-x-auto"
              dir="ltr"
              role="region"
              aria-label={m.chart}
              // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling when zoomed.
              tabIndex={0}
            >
              <Plot
                svg={svg}
                data={result}
                mode={mode}
                show={show}
                m={m}
                title={label(title) || m.chart}
                format={format}
                zoomed={zoomed}
              />
            </div>
            <div className="grid grid-cols-[repeat(2,minmax(0,1fr))_2.75rem] gap-2 sm:flex sm:flex-wrap">
              {(["png", "svg"] as const).map((k) => (
                <Button
                  variant={k === "png" ? "default" : "outline"}
                  key={k}
                  className="flex-auto max-sm:px-1"
                  onClick={() => save(k)}
                  aria-label={m[k]}
                  title={m[k]}
                >
                  <Download className="hidden sm:block" />
                  <span className="sm:hidden">{k.toUpperCase()}</span>
                  <span className="hidden sm:inline">{m[k]}</span>
                </Button>
              ))}
              <Button
                size="icon"
                className="size-11"
                variant="outline"
                aria-label={zoomLabel}
                title={zoomLabel}
                onClick={() => setZoomed(!zoomed)}
              >
                {zoomed ? <ZoomOut /> : <ZoomIn />}
              </Button>
            </div>
            {status === "failed" && (
              <p role="alert" className="text-sm text-destructive">
                {m.failed}
              </p>
            )}
            <p className="text-sm text-muted-foreground">
              {m.note} {(mode === "row" || mode === "column") && m.relative}
            </p>
          </section>
          <Values result={result} m={m} number={number} format={format} />
        </>
      )}
    </fieldset>
  )
}
