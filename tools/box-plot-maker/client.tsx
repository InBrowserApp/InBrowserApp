import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Download, Eraser } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { analyze, example } from "./core/plot"
import type english from "./messages/en.json"

export type Messages = typeof english
export default function BoxPlotMaker({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [text, setText] = useState(example)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const source = useRef<HTMLTextAreaElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const hasText = text.trim().length > 0
  const chart = analyze(text, lang)
  const error =
    chart.kind === "invalid"
      ? m.invalid.replace("{position}", String(chart.position))
      : chart.kind === "limit"
        ? m.limit
        : null
  function download() {
    const copy = svg.current!.cloneNode(true) as SVGSVGElement
    copy.removeAttribute("class")
    const xml = new XMLSerializer().serializeToString(copy)
    downloadBlob(
      new Blob([xml], { type: "image/svg+xml;charset=utf-8" }),
      "box-plot.svg"
    )
  }
  function results() {
    if (chart.kind !== "valid") return null
    const { low, high, q1, q3, median, stats, ticks } = chart
    const rows = (Object.keys(stats) as (keyof typeof stats)[]).map((key) => ({
      key,
      label: m[key],
      value: stats[key],
    }))
    const summary = rows.map((row) => row.label + " — " + row.value).join("\n")
    const long = ticks.some((t) => t.text.length > 11)
    return (
      <>
        <div className="grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-medium">{m.plot}</h2>
            <Button
              variant="outline"
              size="sm"
              className="min-h-10"
              disabled={!ready}
              onClick={download}
            >
              <Download />
              {m.download}
            </Button>
          </div>
          <svg
            ref={svg}
            width="600"
            height="192"
            viewBox="0 0 600 192"
            direction="ltr"
            role="img"
            aria-label={m.plot}
            className="h-auto w-full rounded-lg border"
          >
            <desc>{summary}</desc>
            <rect width="600" height="192" fill="#ffffff" />
            <g stroke="#334155" strokeWidth="3">
              <path
                d={`M${low} 44V96 M${low} 70H${q1} M${q3} 70H${high} M${high} 44V96`}
              />
              <rect x={q1} y="28" width={q3 - q1} height="84" fill="#bfdbfe" />
              <path d={`M${median} 26V114`} stroke="#1d4ed8" strokeWidth="6" />
            </g>
            {chart.markers.map((x) => (
              <circle
                key={x}
                cx={x}
                cy="70"
                r="6"
                stroke="#b45309"
                strokeWidth="3"
                fill="white"
              />
            ))}
            <path d="M24 134H576" stroke="#64748b" strokeWidth="2" />
            {ticks.map(({ x, text }) => {
              const middle = x === 300
              if (middle && long && ticks.length > 1) return null
              return (
                <g key={x}>
                  <path d={`M${x} 134v9`} stroke="#64748b" strokeWidth="2" />
                  <text
                    x={x}
                    y="174"
                    fontFamily="sans-serif"
                    fontSize={long ? 19 : 24}
                    textAnchor={middle ? "middle" : x < 300 ? "start" : "end"}
                    fill="#0f172a"
                  >
                    {text}
                  </text>
                </g>
              )
            })}
          </svg>
          <p className="text-sm text-muted-foreground">{m.legend}</p>
        </div>
        <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5 md:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-medium">{m.summary}</h2>
            <ToolCopyButton
              key={summary}
              value={summary}
              disabled={!ready}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
              className="min-h-10"
            />
          </div>
          <dl className="grid min-w-0 gap-x-8 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-5">
            {rows.map(({ key, label, value }) => (
              <div
                key={key}
                className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-2 border-t py-2 text-sm"
              >
                <dt className="text-muted-foreground">{label}</dt>
                <dd dir="ltr" className="font-medium tabular-nums">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
      <div className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label className="text-base" htmlFor={id}>
            {m.data}
          </Label>
          <Button
            variant="ghost"
            size="sm"
            className="min-h-10"
            disabled={!ready}
            onClick={() => {
              setText(hasText ? "" : example)
              source.current!.focus()
            }}
          >
            {hasText ? <Eraser /> : <BookOpen />}
            {hasText ? m.clear : m.example}
          </Button>
        </div>
        <Textarea
          id={id}
          ref={source}
          disabled={!ready}
          dir="ltr"
          spellCheck={false}
          aria-invalid={!!error}
          aria-describedby={id + "hint"}
          value={text}
          className="max-h-72 min-h-32 font-mono md:text-base"
          onChange={(e) => setText(e.currentTarget.value)}
        />
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        {error ? (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        ) : (
          chart.kind === "empty" && (
            <p role="status" className="text-sm">
              {m.empty}
            </p>
          )
        )}
      </div>
      {results()}
    </div>
  )
}
