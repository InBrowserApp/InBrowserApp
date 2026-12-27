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
import { compare, example, parse, type Comparison } from "./core/quantiles"
import { csv, Pairs } from "./table"
import { Plot } from "./chart"
import type english from "./messages/en.json"
export type Messages = typeof english

const card =
  "grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"

export default function QQPlotMaker({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const svg = useRef<SVGSVGElement>(null)
  const [text, setText] = useState(example)
  const [two, setTwo] = useState(false)
  const [page, setPage] = useState(0)
  const [title, setTitle] = useState("")
  const [zoomed, setZoomed] = useState(false)
  const [status, setStatus] = useState<"loading" | "ready" | "busy" | "failed">(
    "loading"
  )
  useEffect(() => setStatus("ready"), [])
  const { a, b, result } = useMemo(() => {
    const a = parse(text.a, lang)
    const b = two ? parse(text.b, lang) : null
    const result =
      a.kind === "valid" && (!b || b.kind === "valid")
        ? compare(a.sorted, b?.sorted)
        : null
    return { a, b, result }
  }, [text, lang, two])
  const zoomLabel = zoomed ? m.zoomOut : m.zoomIn
  const chart = two ? m.comparison : m.chart
  function edit(key: "a" | "b", value: string) {
    setText({ ...text, [key]: value })
    setPage(0)
    setStatus("ready")
  }
  async function save(format: "png" | "svg" | "csv", plot: Comparison) {
    try {
      setStatus("busy")
      const source =
        format === "csv" ? csv(plot, m, two) : chartSvg(svg.current!)
      const blob = format === "png" ? await chartPng(source, 2) : source
      downloadBlob(
        blob,
        (two ? "two-sample-qq-plot." : "normal-qq-plot.") + format
      )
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
        <fieldset className="grid gap-1">
          <legend className="text-sm font-medium">{m.mode}</legend>
          {(["normal", "two"] as const).map((mode) => (
            <label
              key={mode}
              className="flex min-h-10 items-center gap-2 text-sm"
            >
              <input
                type="radio"
                className="size-4 shrink-0 accent-primary"
                name={id + "mode"}
                checked={two === (mode === "two")}
                onChange={() => {
                  setTwo(mode === "two")
                  setPage(0)
                }}
              />
              {m[mode]}
            </label>
          ))}
        </fieldset>
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        {(["a", "b"] as const).map((key) => {
          const dataset = key === "a" ? a : b
          if (!dataset) return null
          const empty = !text[key].trim()
          const error = dataset.kind !== "valid"
          return (
            <div key={key} className="grid min-w-0 gap-2">
              <div className="flex flex-wrap items-center justify-between gap-1">
                <Label htmlFor={id + key}>
                  {m[key]}
                  {dataset.kind === "valid" && (
                    <bdi className="text-muted-foreground">
                      {" "}
                      (n = {dataset.sorted.length.toLocaleString(lang)})
                    </bdi>
                  )}
                </Label>
                <Button
                  variant="ghost"
                  size="sm"
                  aria-label={
                    two
                      ? (empty ? m.example : m.clear) + " · " + m[key]
                      : undefined
                  }
                  onClick={() => {
                    edit(key, empty ? example[key] : "")
                    document.getElementById(id + key)!.focus()
                  }}
                >
                  {empty ? <BookOpen /> : <Eraser />}
                  {empty ? m.example : m.clear}
                </Button>
              </div>
              <Textarea
                id={id + key}
                value={text[key]}
                dir="ltr"
                spellCheck={false}
                onChange={(e) => edit(key, e.target.value)}
                className="field-sizing-fixed min-h-24 font-mono text-base sm:text-sm"
                aria-invalid={error && !empty}
                aria-describedby={
                  id + "hint" + (error ? " " + id + key + "error" : "")
                }
              />
              {error && (
                <p
                  id={id + key + "error"}
                  role={empty ? "status" : "alert"}
                  className={
                    empty
                      ? "text-sm text-muted-foreground"
                      : "text-sm text-destructive"
                  }
                >
                  {dataset.kind === "invalid"
                    ? m.invalid.replace(
                        "{index}",
                        dataset.index.toLocaleString(lang)
                      )
                    : m[dataset.kind]}
                </p>
              )}
            </div>
          )
        })}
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
      {result && (
        <>
          <section className={card}>
            <div
              className="overflow-x-auto"
              dir="ltr"
              role="region"
              aria-label={chart}
              // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling when zoomed.
              tabIndex={0}
            >
              <Plot
                svg={svg}
                result={result}
                title={title}
                lang={lang}
                m={m}
                two={two}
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
          <section className={card + " lg:col-span-2"}>
            <Pairs
              result={result}
              lang={lang}
              two={two}
              m={m}
              page={page}
              go={setPage}
            />
          </section>
        </>
      )}
    </fieldset>
  )
}
