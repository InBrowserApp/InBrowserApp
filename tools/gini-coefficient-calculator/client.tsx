import { useEffect, useId, useMemo, useRef, useState } from "react"
import { writeCsv } from "@workspace/record-csv"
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
import {
  analyze,
  examples,
  formatResult,
  units,
  type Mode,
  type Result,
} from "./core/gini"
import { LorenzCurve } from "./chart"
import type english from "./messages/en.json"
export type Messages = typeof english

function curveCsv(result: Result, m: Messages) {
  // Multiply before converting and keep 15 significant digits for spreadsheets.
  function percent(part: bigint, total: bigint) {
    return Number((Number(part * 100n) / Number(total)).toPrecision(15))
  }
  const table = writeCsv(
    [
      m.value,
      m.frequency,
      m.runningCount,
      m.runningTotal,
      m.xAxis + " (%)",
      m.yAxis + " (%)",
    ],
    result.points.map((p) => [
      p.frequency ? units(p.value) : "",
      String(p.frequency),
      String(p.count),
      units(p.total),
      percent(p.count, result.count),
      percent(p.total, result.total),
    ])
  )
  return new Blob(["\uFEFF", table], { type: "text/csv;charset=utf-8" })
}
const card =
  "grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"

export default function GiniCoefficientCalculator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const area = useRef<HTMLTextAreaElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const [mode, setMode] = useState<Mode>("raw")
  const [data, setData] = useState(examples)
  const [zoomed, setZoomed] = useState(false)
  const [status, setStatus] = useState<"loading" | "ready" | "busy" | "failed">(
    "loading"
  )
  useEffect(() => setStatus("ready"), [])
  const text = data[mode]
  const result = useMemo(() => analyze(text, mode, lang), [text, mode, lang])
  const summary = result.kind === "valid" ? formatResult(result, lang) : null
  const invalid = result.kind !== "valid" && result.kind !== "empty"
  const empty = !text.trim()
  const zoomLabel = zoomed ? m.zoomOut : m.zoomIn
  function edit(value: string) {
    setData({ ...data, [mode]: value })
    setStatus("ready")
  }
  async function save(format: "png" | "svg" | "csv", distribution: Result) {
    try {
      setStatus("busy")
      const source =
        format === "csv" ? curveCsv(distribution, m) : chartSvg(svg.current!)
      const blob = format === "png" ? await chartPng(source, 2) : source
      downloadBlob(blob, "lorenz-curve." + format)
      setStatus("ready")
    } catch {
      setStatus("failed")
    }
  }
  return (
    <fieldset
      disabled={status === "loading" || status === "busy"}
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] [&_button]:h-auto [&_button]:min-h-11 [&_button]:max-w-full [&_button]:whitespace-normal"
    >
      <div className={card}>
        <fieldset className="grid min-w-0 gap-1">
          <legend className="mb-2 text-sm font-medium">{m.mode}</legend>
          {(["raw", "grouped"] as const).map((k) => (
            <label key={k} className="flex min-h-9 items-center gap-2 text-sm">
              <input
                type="radio"
                name={id + "mode"}
                checked={mode === k}
                onChange={() => {
                  setMode(k)
                  setStatus("ready")
                }}
                className="size-4 shrink-0 accent-primary"
              />
              {m[k]}
            </label>
          ))}
        </fieldset>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label htmlFor={id}>{m.data}</Label>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              edit(empty ? examples[mode] : "")
              area.current!.focus()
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
          className="field-sizing-fixed min-h-36 font-mono text-base sm:text-sm"
          aria-invalid={invalid}
          aria-describedby={id + "hint" + (invalid ? " " + id + "error" : "")}
        />
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {mode === "raw" ? m.rawHint : m.groupedHint}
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
            {result.kind === "invalid" || result.kind === "pair"
              ? m[result.kind].replace(
                  "{line}",
                  result.line.toLocaleString(lang)
                )
              : m[result.kind]}
          </p>
        )}
        {summary && (
          <dl
            aria-live="polite"
            className="grid grid-cols-2 gap-4 border-t pt-4 tabular-nums [&>div]:flex [&>div]:flex-col"
          >
            {(["coefficient", "index", "count", "bottom", "top"] as const).map(
              (k) => (
                <div key={k} className={k === "count" ? "col-span-2" : ""}>
                  <dt className="flex-1 text-sm text-muted-foreground">
                    {m[k]}
                  </dt>
                  <dd
                    className={
                      "mt-1 font-semibold " +
                      (k === "coefficient" || k === "index"
                        ? "text-xl"
                        : "text-base")
                    }
                  >
                    <bdi dir="ltr">{summary[k]}</bdi>
                  </dd>
                </div>
              )
            )}
          </dl>
        )}
      </div>
      {result.kind === "valid" && summary && (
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
              <LorenzCurve
                svg={svg}
                result={result}
                lang={lang}
                m={m}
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
            <h2 className="font-medium">{m.table}</h2>
            <p className="text-sm text-muted-foreground">{m.explain}</p>
            <table
              className="w-full table-fixed text-end text-xs tabular-nums sm:text-sm"
              aria-label={m.table}
            >
              <thead className="bg-muted">
                <tr>
                  <th scope="col" className="py-2 ps-1 text-start font-medium">
                    {m.range}
                  </th>
                  <th scope="col" className="px-1 py-2 text-end font-medium">
                    {m.share}
                  </th>
                  <th scope="col" className="py-2 pe-1 text-end font-medium">
                    {m.cumulative}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {summary.rows.map((row) => (
                  <tr key={row.range}>
                    <th
                      scope="row"
                      className="py-2 ps-1 text-start font-medium"
                    >
                      <bdi dir="ltr">{row.range}</bdi>
                    </th>
                    <td className="px-1 py-2">
                      <bdi dir="ltr">{row.share}</bdi>
                    </td>
                    <td className="py-2 pe-1">
                      <bdi dir="ltr">{row.cumulative}</bdi>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </>
      )}
    </fieldset>
  )
}
