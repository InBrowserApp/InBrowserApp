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
import { Waterfall } from "./chart"
import { analyze } from "./core/waterfall"
import { chartSvg, chartPng } from "@workspace/ui/lib/chart-export"
import type english from "./messages/en.json"
export type Messages = typeof english

export default function WaterfallChartMaker({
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
  const chart = analyze(text, title, lang, m.total)
  const [zoom, setZoom] = useState<boolean>()
  const zoomed = zoom ?? (chart.kind === "valid" && chart.rows.length > 8)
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
      downloadBlob(blob, `waterfall-chart.${format}`)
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
              setZoom(undefined)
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
          className="max-h-80 min-h-36 leading-relaxed md:text-base"
          spellCheck={false}
          aria-describedby={dataError ? id + "error" : id + "hint"}
          aria-invalid={dataError}
          onChange={(e) => setText(e.currentTarget.value)}
        />
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        {chart.kind === "valid" ? (
          <p
            aria-live="polite"
            className="flex flex-wrap justify-between gap-2 border-t pt-3 text-sm font-medium"
          >
            {m.final}
            <bdi>{chart.total}</bdi>
          </p>
        ) : chart.kind === "empty" ? (
          <p role="status" className="text-sm">
            {m.empty}
          </p>
        ) : (
          <p
            id={id + "error"}
            role="alert"
            className="text-sm text-red-700 dark:text-red-400"
          >
            {chart.kind === "invalid"
              ? m.invalid.replace("{line}", chart.line.toLocaleString(lang))
              : m[chart.kind]}
          </p>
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
            <Waterfall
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
            aria-label={m.balance}
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Scroll wide balances with the keyboard.
            tabIndex={0}
          >
            <table className="w-full text-sm tabular-nums [&_td]:ps-2 [&_td]:whitespace-nowrap">
              <thead className="[overflow-wrap:normal]">
                <tr className="border-b text-muted-foreground">
                  <th scope="col" className="w-2/5 min-w-24 py-2 text-start">
                    {m.category}
                  </th>
                  <th scope="col" className="py-2 ps-2 text-end">
                    {m.change}
                  </th>
                  <th scope="col" className="py-2 ps-2 text-end">
                    {m.balance}
                  </th>
                </tr>
              </thead>
              <tbody>
                {chart.rows.map((row, i) => (
                  <tr
                    key={i}
                    className={
                      row.change === undefined
                        ? "bg-muted font-semibold"
                        : "border-b last:border-0"
                    }
                  >
                    <th scope="row" className="py-2 text-start font-normal">
                      <bdi>{row.label}</bdi>
                    </th>
                    <td className="py-2 text-end">
                      <bdi>{row.change ?? "—"}</bdi>
                    </td>
                    <td className="py-2 text-end">
                      <bdi>{row.balance}</bdi>
                    </td>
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
