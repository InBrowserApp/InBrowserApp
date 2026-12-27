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
import { csv, defaults, example, summarize, type Rose } from "./core/wind"
import { FrequencyTable } from "./table"
import { Plot } from "./chart"
import type english from "./messages/en.json"
export type Messages = typeof english

const card =
  "grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"

export default function WindRoseGenerator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const area = useRef<HTMLTextAreaElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const [text, setText] = useState(example)
  const [unit, setUnit] = useState("m/s")
  const [sectors, setSectors] = useState(8)
  const [limits, setLimits] = useState(defaults)
  const [title, setTitle] = useState("")
  const [zoomed, setZoomed] = useState(false)
  const [status, setStatus] = useState<"loading" | "ready" | "busy" | "failed">(
    "loading"
  )
  useEffect(() => setStatus("ready"), [])
  const result = useMemo(
    () => summarize(text, lang, sectors, limits),
    [text, lang, sectors, limits]
  )
  const invalid = result.kind === "invalid" || result.kind === "limit"
  const order = result.kind === "order"
  const empty = !text.trim()
  const zoomLabel = zoomed ? m.zoomOut : m.zoomIn
  async function save(format: "png" | "svg" | "csv", rose: Rose) {
    try {
      setStatus("busy")
      const source =
        format === "csv" ? csv(rose, unit, m) : chartSvg(svg.current!)
      const blob = format === "png" ? await chartPng(source, 2) : source
      downloadBlob(blob, "wind-rose." + format)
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
              setText(empty ? example : "")
              if (empty) {
                setSectors(8)
                setUnit("m/s")
                setLimits(defaults)
              }
              setStatus("ready")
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
          onChange={(e) => setText(e.target.value)}
          className="field-sizing-fixed min-h-40 font-mono text-base sm:text-sm"
          aria-invalid={invalid}
          aria-describedby={id + "hint" + (invalid ? " " + id + "error" : "")}
        />
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        {result.kind !== "valid" && result.kind !== "order" && (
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
              ? m.invalid.replace("{line}", result.line.toLocaleString(lang))
              : m[result.kind]}
          </p>
        )}
        <div className="grid grid-cols-2 items-end gap-3 [&_label]:grid [&_label]:gap-2 [&_label]:text-sm [&_label]:font-medium [&_select]:h-11 [&_select]:min-w-0 [&_select]:rounded-lg [&_select]:border [&_select]:border-input [&_select]:bg-background [&_select]:px-2 [&_select]:text-base">
          <label>
            {m.sectors}
            <select
              value={sectors}
              onChange={(e) => setSectors(Number(e.target.value))}
            >
              {[8, 16].map((n) => (
                <option key={n} value={n}>
                  {n.toLocaleString(lang)}
                </option>
              ))}
            </select>
          </label>
          <label>
            {m.unit}
            <select
              aria-describedby={id + "unit"}
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
            >
              {["m/s", "km/h", "mph", "kn"].map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          </label>
        </div>
        <p id={id + "unit"} className="text-sm text-muted-foreground">
          {m.unitHint}
        </p>
        <fieldset className="grid grid-cols-3 items-end gap-2">
          <legend className="mb-2 text-sm font-medium">
            {m.bands} <bdi dir="ltr">({unit})</bdi>
          </legend>
          {(["below", "middle", "high"] as const).map((prop, i) => (
            <label className="grid min-w-0 gap-2 text-sm" key={prop}>
              {m[prop]}
              <Input
                className="h-11"
                dir="ltr"
                value={limits[i]}
                inputMode="decimal"
                aria-invalid={order}
                aria-describedby={
                  id + "band" + (order ? " " + id + "order" : "")
                }
                onChange={(e) =>
                  setLimits(
                    limits.map((v, k) => (k === i ? e.target.value : v))
                  )
                }
              />
            </label>
          ))}
        </fieldset>
        {order && (
          <p
            id={id + "order"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m.order}
          </p>
        )}
        <p id={id + "band"} className="text-sm text-muted-foreground">
          {m.bandHint}
        </p>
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
                rose={result}
                lang={lang}
                title={title}
                unit={unit}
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
            <h2 className="font-medium">
              {m.table} <bdi dir="ltr"> · v ({unit})</bdi>
            </h2>
            <p className="text-sm text-muted-foreground">{m.explain}</p>
            <FrequencyTable m={m} lang={lang} result={result} />
          </section>
        </>
      )}
    </fieldset>
  )
}
