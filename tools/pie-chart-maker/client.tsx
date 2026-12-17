import { useEffect, useId, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Download, Eraser } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { Pie } from "./chart"
import { analyze } from "./core/pie"
import { chartSvg, chartPng } from "@workspace/ui/lib/chart-export"
import type english from "./messages/en.json"
export type Messages = typeof english

export default function PieChartMaker({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  const [text, setText] = useState(m.sample)
  const [title, setTitle] = useState(m.sampleTitle)
  const [donut, setDonut] = useState(false)
  const [status, setStatus] = useState<"saving" | "failed" | null>(null)
  const area = useRef<HTMLTextAreaElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const chart = analyze(text, title, lang)
  const empty = !text.trim()
  const chartName = donut ? m.donut : m.pie
  const busy = status === "saving"
  useEffect(() => setReady(true), [])
  async function save(png: boolean) {
    try {
      setStatus("saving")
      const source = chartSvg(svg.current!)
      const blob = png ? await chartPng(source) : source
      downloadBlob(
        blob,
        (donut ? "doughnut-chart" : "pie-chart") + (png ? ".png" : ".svg")
      )
      setStatus(null)
    } catch {
      setStatus("failed")
    }
  }
  return (
    <fieldset
      disabled={!ready || busy}
      onChange={() => setStatus(null)}
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] [&_button]:h-auto [&_button]:min-h-11 [&_button]:max-w-full [&_button]:whitespace-normal"
    >
      <div className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <Label htmlFor={id}>{m.title}</Label>
        <Input
          id={id}
          value={title}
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
              setTitle(empty ? m.sampleTitle : "")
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
          aria-describedby={id + "hint"}
          aria-invalid={chart.kind === "invalid" || chart.kind === "zero"}
          onChange={(e) => setText(e.currentTarget.value)}
        />
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        {chart.kind === "valid" ? (
          <p className="flex flex-wrap justify-between gap-2 border-t pt-3 text-sm font-medium">
            {m.total}
            <bdi>{chart.total}</bdi>
          </p>
        ) : chart.kind === "empty" ? (
          <p role="status" className="text-sm">
            {m.empty}
          </p>
        ) : (
          <p role="alert" className="text-sm text-destructive">
            {chart.kind === "invalid"
              ? m.invalid.replace("{line}", chart.line.toLocaleString(lang))
              : m[chart.kind]}
          </p>
        )}
      </div>
      {chart.kind === "valid" && (
        <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-3 sm:p-5">
          <div className="grid grid-cols-2 rounded-xl bg-muted p-1">
            {[false, true].map((mode) => (
              <Button
                key={String(mode)}
                className="px-1"
                variant={donut === mode ? "outline" : "ghost"}
                aria-pressed={donut === mode}
                onClick={() => {
                  setStatus(null)
                  setDonut(mode)
                }}
              >
                {mode ? m.donut : m.pie}
              </Button>
            ))}
          </div>
          <Pie
            svg={svg}
            chart={chart}
            title={title.trim()}
            label={chartName}
            donut={donut}
          />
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
