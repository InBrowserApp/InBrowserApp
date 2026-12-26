import { useEffect, useId, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Label } from "@workspace/ui/components/ui/label"
import {
  BookOpen,
  Download,
  Eraser,
  ZoomIn,
  ZoomOut,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { Funnel } from "./chart"
import { analyze } from "./core/funnel"
import { chartSvg, chartPng } from "@workspace/ui/lib/chart-export"
import type english from "./messages/en.json"
export type Messages = typeof english

export default function FunnelChartMaker({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  const [text, setText] = useState(m.sample)
  const [customTitle, setTitle] = useState<string>()
  const title = customTitle ?? (text === m.sample ? m.sampleTitle : "")
  const [status, setStatus] = useState<"saving" | "failed" | null>(null)
  const area = useRef<HTMLTextAreaElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const chart = analyze(text, title, lang)
  const [zoomed, setZoom] = useState(false)
  const zoomLabel = zoomed ? m.zoomOut : m.zoomIn
  const empty = !text.trim()
  const titleError = chart.kind === "limit" && chart.field === "title"
  const dataError =
    !titleError && chart.kind !== "empty" && chart.kind !== "valid"
  const busy = status === "saving"
  useEffect(() => setReady(true), [])
  async function save(format: "png" | "svg") {
    try {
      setStatus("saving")
      const source = chartSvg(svg.current!)
      const blob = format === "png" ? await chartPng(source, 2) : source
      downloadBlob(blob, `funnel-chart.${format}`)
      setStatus(null)
    } catch {
      setStatus("failed")
    }
  }
  return (
    <fieldset
      disabled={!ready || busy}
      onChange={() => setStatus(null)}
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] [&_button]:h-auto [&_button]:min-h-11 [&_button]:max-w-full [&_button]:whitespace-normal"
    >
      <div className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <Label htmlFor={id}>{m.title}</Label>
        <Input
          id={id}
          value={title}
          aria-invalid={titleError}
          aria-describedby={titleError ? id + "error" : undefined}
          dir="auto"
          className="h-11"
          onChange={(e) => setTitle(e.currentTarget.value)}
        />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label htmlFor={id + "data"}>{m.data}</Label>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setText(empty ? m.sample : "")
              setTitle(undefined)
              setZoom(false)
              setStatus(null)
              area.current!.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <Textarea
          id={id + "data"}
          ref={area}
          dir="auto"
          value={text}
          placeholder={m.sample}
          className="max-h-80 min-h-32 leading-relaxed md:text-base"
          spellCheck={false}
          aria-describedby={dataError ? id + "error" : id + "hint"}
          aria-invalid={dataError}
          onChange={(e) => setText(e.currentTarget.value)}
        />
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        {chart.kind === "valid" && (
          <dl aria-live="polite" className="grid gap-2 border-t pt-3 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 font-medium">
              <dt>{m.overall}</dt>
              <dd className="text-xl font-semibold">
                <bdi>{chart.overall}</bdi>
              </dd>
            </div>
            {(["byCount", "byRate"] as const).map((key) => {
              const losses = chart.rows.filter((row) => row[key])
              return (
                losses.length > 0 && (
                  <div key={key}>
                    <dt className="text-muted-foreground">{m[key]}</dt>
                    {losses.map((row, i) => (
                      <dd
                        key={i}
                        className="flex justify-between gap-2 font-medium"
                      >
                        <bdi>{row.name}</bdi>
                        <bdi className="shrink-0">
                          {key === "byCount" ? row.lost : row.rate}
                        </bdi>
                      </dd>
                    ))}
                  </div>
                )
              )
            })}
          </dl>
        )}
        {chart.kind === "empty" ? (
          <p role="status" className="text-sm">
            {m.empty}
          </p>
        ) : (
          chart.kind !== "valid" && (
            <p
              id={id + "error"}
              role="alert"
              className="text-sm text-red-700 dark:text-red-400"
            >
              {chart.kind === "limit"
                ? m.limit
                : m[chart.kind].replace(
                    "{line}",
                    chart.line.toLocaleString(lang)
                  )}
            </p>
          )
        )}
      </div>
      {chart.kind === "valid" && (
        <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-3 sm:p-5">
          <div
            className="overflow-x-auto"
            dir="ltr"
            role="region"
            aria-label={m.chart}
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Scroll the chart with the keyboard.
            tabIndex={0}
          >
            <Funnel
              svg={svg}
              chart={chart}
              zoomed={zoomed}
              title={title.trim()}
              messages={m}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {(["png", "svg"] as const).map((format) => (
              <Button
                key={format}
                variant={format === "png" ? "default" : "outline"}
                className="flex-1"
                aria-label={m[format]}
                title={m[format]}
                onClick={() => save(format)}
              >
                <Download />
                <span className="sm:hidden">{format.toUpperCase()}</span>
                <span className="hidden sm:inline">{m[format]}</span>
              </Button>
            ))}
            <Button
              variant="outline"
              size="icon"
              className="size-11"
              aria-label={zoomLabel}
              title={zoomLabel}
              onClick={() => setZoom(!zoomed)}
            >
              {zoomed ? <ZoomOut /> : <ZoomIn />}
            </Button>
          </div>
          {status === "failed" && (
            <p role="alert" className="text-sm text-red-700 dark:text-red-400">
              {m.failed}
            </p>
          )}
          <div
            className="overflow-x-auto"
            role="region"
            aria-label={m.rate}
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Scroll the stage table with the keyboard.
            tabIndex={0}
          >
            <table className="w-full text-end text-sm tabular-nums max-sm:block [&_td]:px-1 [&_td]:max-sm:flex [&_td]:max-sm:justify-between [&_td]:max-sm:gap-2 [&_td]:max-sm:py-1 [&_td_bdi]:whitespace-nowrap">
              <thead className="[overflow-wrap:normal] max-sm:sr-only">
                <tr className="border-b text-muted-foreground">
                  <th scope="col" className="min-w-24 py-2 text-start">
                    {m.stage}
                  </th>
                  {[m.previous, m.lost, m.rate].map((label) => (
                    <th key={label} scope="col" className="px-1 py-2 text-end">
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="max-sm:block">
                {chart.rows.map((row, i) => (
                  <tr
                    key={i}
                    className="border-b last:border-0 max-sm:block max-sm:pb-2"
                  >
                    <th
                      scope="row"
                      className="py-2 text-start font-medium max-sm:flex max-sm:flex-wrap max-sm:items-baseline max-sm:justify-between max-sm:gap-x-2 max-sm:px-1"
                    >
                      <bdi>{row.name}</bdi>
                      <div className="text-xs font-normal text-muted-foreground">
                        <bdi>{row.count}</bdi> · <bdi>{row.first}</bdi>
                      </div>
                    </th>
                    {(["previous", "lost", "rate"] as const).map((key) => (
                      <td
                        key={key}
                        className={
                          (key === "lost" && row.byCount) ||
                          (key === "rate" && row.byRate)
                            ? highlight
                            : undefined
                        }
                      >
                        <span
                          aria-hidden="true"
                          className="text-start sm:hidden"
                        >
                          {m[key]}
                        </span>
                        <bdi>{row[key]}</bdi>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </fieldset>
  )
}
const highlight =
  "bg-amber-100 font-semibold text-amber-950 dark:bg-amber-950 dark:text-amber-100"
