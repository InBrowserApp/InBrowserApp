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
import { analyze, label, sample } from "./core/plot"
import { Plot } from "./chart"
import type english from "./messages/en.json"
export type Messages = typeof english

const card =
  "grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"

export default function BubbleChartMaker({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const area = useRef<HTMLTextAreaElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const example = useMemo(
    () => sample(m.sampleHeader, lang),
    [m.sampleHeader, lang]
  )
  const [text, setText] = useState(example)
  const [names, setNames] = useState(true)
  const [zero, setZero] = useState(false)
  const [radius, setRadius] = useState(34)
  const [title, setTitle] = useState("")
  const [index, setIndex] = useState(-1)
  const [zoomed, setZoomed] = useState(false)
  const [status, setStatus] = useState<"loading" | "ready" | "busy" | "failed">(
    "loading"
  )
  useEffect(() => setStatus("ready"), [])
  const result = useMemo(() => analyze(text, lang, names), [text, lang, names])
  const headers = result.kind === "valid" ? result.headers : []
  const axes = [headers[0] ?? "X", headers[1] ?? "Y", headers[2] ?? m.size]
  const number = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumFractionDigits: 6,
  }).format
  const format = (value: number) => number(value / 10000)
  const invalid = result.kind !== "valid" && result.kind !== "empty"
  const empty = !text.trim()
  const zoomLabel = zoomed ? m.zoomOut : m.zoomIn
  function edit(value: string) {
    setText(value)
    setIndex(-1)
    setStatus("ready")
  }
  async function save(format: "png" | "svg") {
    try {
      setStatus("busy")
      const source = chartSvg(svg.current!)
      const blob = format === "png" ? await chartPng(source, 2) : source
      downloadBlob(blob, "bubble-chart." + format)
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
              edit(empty ? example : "")
              if (empty) {
                setNames(true)
                setTitle("")
                setRadius(34)
                setZero(false)
              }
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
          className="field-sizing-fixed min-h-60 font-mono text-base sm:min-h-52 sm:text-sm"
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
            {result.kind === "empty" ||
            result.kind === "format" ||
            result.kind === "limit" ||
            result.kind === "header"
              ? m[result.kind]
              : m[result.kind].replace("{row}", number(result.row))}
          </p>
        )}
        <div className="grid">
          <label className="flex min-h-11 items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={names}
              className="size-4 shrink-0 accent-primary"
              onChange={(e) => {
                setNames(e.target.checked)
                setIndex(-1)
              }}
            />
            {m.names}
          </label>
          <label className="flex min-h-11 items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={zero}
              className="size-4 shrink-0 accent-primary"
              onChange={(e) => setZero(e.target.checked)}
            />
            {m.zero}
          </label>
        </div>
        <label className="flex flex-wrap items-center justify-between gap-x-3 text-sm font-medium">
          {m.radius}
          <span className="flex min-w-0 flex-auto items-center gap-2" dir="ltr">
            <input
              type="range"
              aria-label={m.radius}
              className="h-11 min-w-0 flex-1 accent-primary"
              min={8}
              max={42}
              value={radius}
              onChange={(e) => setRadius(Number(e.target.value))}
            />
            <span className="tabular-nums">{number(radius)} px</span>
          </span>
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
              {m.inspect}
              <select
                className="h-11 min-w-0 flex-auto rounded-lg border border-input bg-background px-2 text-base sm:text-sm"
                value={index}
                onChange={(e) => setIndex(Number(e.target.value))}
              >
                <option value={-1}>{m.all}</option>
                {result.points.map(({ name, x, y, size }, i) => (
                  <option key={i} value={i}>
                    {(i + 1).toLocaleString(lang)}
                    {name !== String(i + 1) && " · \u2068" + name + "\u2069"}
                    {" · \u2066" +
                      [x, y, size].map(format).join(" / ") +
                      "\u2069"}
                  </option>
                ))}
              </select>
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
                points={result.points}
                selected={result.points[index]}
                axes={axes}
                title={label(title) || m.chart}
                radius={radius}
                zero={zero}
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
            <p className="text-sm text-muted-foreground">{m.explain}</p>
          </section>
          <details className="min-w-0 rounded-xl border bg-card p-4 lg:col-span-2">
            <summary className="cursor-pointer font-medium">
              {m.table} · {number(result.points.length)}
            </summary>
            <table
              aria-label={m.table}
              className="mt-3 w-full table-fixed text-end text-xs tabular-nums sm:text-sm"
            >
              <thead className="bg-muted">
                <tr>
                  {[headers[3] ?? m.name, ...axes].map((name, i) => (
                    <th
                      key={i}
                      scope="col"
                      className="p-1.5 text-end font-medium first:text-start"
                    >
                      <bdi>{name}</bdi>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y">
                {result.points.map((p, i) => (
                  <tr
                    key={i}
                    className={index === i ? "bg-primary/10" : undefined}
                  >
                    <th scope="row" className="p-1.5 text-start font-medium">
                      <bdi>{p.name}</bdi>
                    </th>
                    {[p.x, p.y, p.size].map((v, k) => (
                      <td key={k} className="p-1.5">
                        <bdi dir="ltr">{format(v)}</bdi>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
        </>
      )}
    </fieldset>
  )
}
