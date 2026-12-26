import { useEffect, useId, useMemo, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Download, Eraser } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { Scatter } from "./chart"
import { analyze } from "./core/scatter"
import { chartSvg, chartPng } from "@workspace/ui/lib/chart-export"
import type english from "./messages/en.json"
export type Messages = typeof english

export default function ScatterPlotMaker({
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
  const [names, setNames] = useState(true)
  const [zero, setZero] = useState(false)
  const [status, setStatus] = useState<"saving" | "failed" | null>(null)
  const area = useRef<HTMLTextAreaElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const titleInvalid = Array.from(title).length > 45
  const chart = useMemo(
    () => analyze(text, lang, names, zero),
    [text, lang, names, zero]
  )
  const dataInvalid = chart.kind !== "valid" && chart.kind !== "empty"
  const empty = chart.kind === "empty"
  const busy = status === "saving"
  useEffect(() => setReady(true), [])
  async function save(png: boolean) {
    try {
      setStatus("saving")
      const source = chartSvg(svg.current!)
      const blob = png ? await chartPng(source) : source
      downloadBlob(blob, "scatter-plot" + (png ? ".png" : ".svg"))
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
          aria-invalid={titleInvalid}
          aria-describedby={titleInvalid ? id + "title-error" : undefined}
          dir="auto"
          className="h-11"
          onChange={(e) => setTitle(e.currentTarget.value)}
        />
        {titleInvalid && (
          <p
            role="alert"
            id={id + "title-error"}
            className="text-sm text-destructive"
          >
            {m.limit}
          </p>
        )}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label htmlFor={id + "data"}>{m.data}</Label>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setText(empty ? m.sample : "")
              setZero(false)
              setNames(true)
              setTitle(undefined)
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
          className="field-sizing-fixed h-52 leading-relaxed md:text-base lg:h-72"
          spellCheck={false}
          aria-describedby={dataInvalid ? id + "error" : id + "hint"}
          aria-invalid={dataInvalid}
          onChange={(e) => setText(e.currentTarget.value)}
        />
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        <label className="flex min-h-10 items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            className="size-4 shrink-0"
            checked={names}
            onChange={(e) => setNames(e.target.checked)}
          />
          {m.names}
        </label>
        {empty && (
          <p role="status" className="text-sm">
            {m.empty}
          </p>
        )}
        {dataInvalid && (
          <p
            id={id + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {chart.kind === "invalid"
              ? m.invalid.replace("{row}", chart.row.toLocaleString(lang))
              : m[chart.kind]}
          </p>
        )}
      </div>
      {!titleInvalid && chart.kind === "valid" && (
        <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-3 sm:p-5">
          <Scatter
            svg={svg}
            chart={chart}
            title={title.trim()}
            label={m.chart}
          />
          <div className="flex flex-wrap items-center justify-between gap-x-2">
            <label className="flex min-h-10 items-center gap-2 text-sm font-medium">
              <input
                type="checkbox"
                className="size-4 shrink-0"
                checked={zero}
                onChange={(e) => setZero(e.target.checked)}
              />
              {m.zero}
            </label>
            <span role="status" className="text-sm text-muted-foreground">
              {m.count.replace(
                "{count}",
                chart.points.length.toLocaleString(lang)
              )}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button className="grow" onClick={() => save(true)}>
              <Download />
              {m.png}
            </Button>
            <Button
              variant="outline"
              className="grow"
              onClick={() => save(false)}
            >
              <Download />
              {m.svg}
            </Button>
          </div>
          {status === "failed" && (
            <p role="alert" className="text-sm text-destructive">
              {m.failed}
            </p>
          )}
        </section>
      )}
    </fieldset>
  )
}
