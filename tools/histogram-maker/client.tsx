import { useMemo, useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Download, Eraser } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { parseSample, histogram, example } from "./core/histogram"
import { Chart } from "./chart"
import type english from "./messages/en.json"

export type Messages = typeof english
export default function HistogramMaker({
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
  const [manual, setManual] = useState<number | null>(null)
  const sample = useMemo(() => parseSample(text, lang), [text, lang])
  const chart = sample.kind === "valid" ? histogram(sample, lang, manual) : null
  const error =
    sample.kind === "invalid"
      ? m.invalid.replace("{position}", String(sample.position))
      : sample.kind === "limit"
        ? m.limit
        : null
  function download() {
    const copy = svg.current!.cloneNode(true) as SVGSVGElement
    copy.removeAttribute("class")
    const xml = new XMLSerializer().serializeToString(copy)
    downloadBlob(
      new Blob([xml], { type: "image/svg+xml;charset=utf-8" }),
      "histogram.svg"
    )
  }
  function results() {
    if (!chart) return null
    const { rows, constant, total, all } = chart
    const headings = [m.interval, m.frequency, m.share]
    const summary = [
      headings,
      ...rows.map((r) => [r.interval, r.frequency, r.share]),
      [m.total, total, all],
    ]
      .map((row) => row.join("\t"))
      .join("\n")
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
          <Chart
            summary={summary}
            chart={chart}
            label={m.plot}
            lang={lang}
            svg={svg}
          />
        </div>
        <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5 md:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-medium">{m.table}</h2>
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
          {!constant && (
            <p className="text-sm text-muted-foreground">{m.rule}</p>
          )}
          <table
            aria-label={m.table}
            className="w-full table-fixed text-start text-sm tabular-nums"
          >
            <thead>
              <tr>
                {headings.map((heading, i) => (
                  <th
                    key={heading}
                    scope="col"
                    className={
                      i
                        ? "ps-2 pb-2 text-end font-medium"
                        : "w-[44%] pb-2 text-start font-medium"
                    }
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(({ interval, frequency, share }) => (
                <tr key={interval} className="border-t">
                  <th scope="row" className="py-2 text-start font-normal">
                    <bdi dir="ltr">{interval}</bdi>
                  </th>
                  <td className="text-end">{frequency}</td>
                  <td className="text-end">{share}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t font-medium">
                <th scope="row" className="pt-2 text-start font-medium">
                  {m.total}
                </th>
                <td className="pt-2 text-end">{total}</td>
                <td className="pt-2 text-end">{all}</td>
              </tr>
            </tfoot>
          </table>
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
              setManual(null)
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
        {chart &&
          (chart.constant ? (
            <p role="status" className="text-sm">
              {m.constant}
            </p>
          ) : (
            <div className="grid gap-1 border-t pt-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Label htmlFor={id + "bins"}>
                  {m.bins} · {chart.rows.length.toLocaleString(lang)}
                </Label>
                <Button
                  size="sm"
                  variant={manual === null ? "secondary" : "outline"}
                  aria-pressed={manual === null}
                  disabled={!ready}
                  onClick={() => setManual(null)}
                  className="min-h-10"
                >
                  {m.auto}
                </Button>
              </div>
              <input
                id={id + "bins"}
                type="range"
                min="1"
                max="50"
                value={chart.rows.length}
                disabled={!ready}
                onChange={(e) => setManual(e.currentTarget.valueAsNumber)}
                className="h-9 w-full min-w-0 cursor-pointer accent-primary"
              />
            </div>
          ))}
        {error ? (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        ) : (
          sample.kind === "empty" && (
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
