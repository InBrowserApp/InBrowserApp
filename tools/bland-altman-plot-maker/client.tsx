import { useEffect, useId, useMemo, useRef, useState } from "react"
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
import { csv, Results } from "./results"
import { analyze, example, type Agreement } from "./core/agreement"
import { Plot } from "./chart"
import type english from "./messages/en.json"
export type Messages = typeof english

const directions = ["A − B", "B − A"] as const

const card =
  "grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"

export default function BlandAltmanPlotMaker({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const svg = useRef<SVGSVGElement>(null)
  const [text, setText] = useState(example)
  const [direction, setDirection] = useState<(typeof directions)[number]>(
    directions[0]
  )
  const input = useRef<HTMLTextAreaElement>(null)
  const [title, setTitle] = useState("")
  const [zoomed, setZoomed] = useState(false)
  const [status, setStatus] = useState<"loading" | "ready" | "busy" | "failed">(
    "loading"
  )
  useEffect(() => setStatus("ready"), [])
  const result = useMemo(
    () => analyze(text, lang, direction === directions[1]),
    [text, lang, direction]
  )
  const zoomLabel = zoomed ? m.zoomOut : m.zoomIn
  const empty = result.error === "empty"
  async function save(format: "png" | "svg" | "csv", plot: Agreement) {
    try {
      setStatus("busy")
      const source =
        format === "csv" ? csv(plot, m, direction) : chartSvg(svg.current!)
      const blob = format === "png" ? await chartPng(source, 2) : source
      downloadBlob(blob, "bland-altman-plot." + format)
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
        <div className="flex flex-wrap items-center justify-between gap-1">
          <Label htmlFor={id}>{m.input}</Label>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setText(empty ? example : "")
              setStatus("ready")
              input.current!.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.guide}
        </p>
        <Textarea
          ref={input}
          id={id}
          dir="ltr"
          value={text}
          spellCheck={false}
          onChange={(e) => setText(e.target.value)}
          className="field-sizing-fixed h-52 font-mono text-base [tab-size:10] sm:text-sm"
          aria-invalid={!!result.error && !empty}
          aria-describedby={
            id + "hint" + (result.error ? " " + id + "error" : "")
          }
        />
        {result.error && (
          <p
            id={id + "error"}
            role={empty ? "status" : "alert"}
            className={
              empty
                ? "text-sm text-muted-foreground"
                : "text-sm text-destructive"
            }
          >
            {result.error === "invalid"
              ? m.invalid.replace("{row}", result.row.toLocaleString(lang))
              : m[result.error]}
          </p>
        )}
        <fieldset className="flex flex-wrap gap-x-6">
          <legend className="text-sm font-medium">{m.direction}</legend>
          {directions.map((value) => (
            <label
              key={value}
              className="flex min-h-11 items-center gap-2 text-sm"
            >
              <input
                type="radio"
                className="size-4 shrink-0 accent-primary"
                name={id + "direction"}
                checked={direction === value}
                onChange={() => setDirection(value)}
              />
              <bdi dir="ltr">{value}</bdi>
            </label>
          ))}
        </fieldset>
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
      {!result.error && (
        <>
          <section className={card}>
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
                result={result}
                title={title}
                lang={lang}
                m={m}
                direction={direction}
                zoomed={zoomed}
              />
            </div>
            <div className="grid grid-cols-[repeat(3,minmax(0,1fr))_2.75rem] gap-2 sm:flex sm:flex-wrap">
              {(["png", "svg", "csv"] as const).map((k) => (
                <Button
                  variant={k === "png" ? "default" : "outline"}
                  key={k}
                  className="flex-auto max-sm:px-1"
                  onClick={() => save(k, result)}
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
          </section>
          <Results result={result} direction={direction} m={m} lang={lang} />
        </>
      )}
    </fieldset>
  )
}
