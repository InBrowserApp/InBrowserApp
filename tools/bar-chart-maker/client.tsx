import { useEffect, useId, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Download, Eraser } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { Bars } from "./chart"
import { analyze, type Order } from "./core/bars"
import { chartSvg, chartPng } from "./export"
import type english from "./messages/en.json"
export type Messages = typeof english

export default function BarChartMaker({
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
  const [order, setOrder] = useState<Order>("original")
  const [status, setStatus] = useState<"saving" | "failed" | null>(null)
  const area = useRef<HTMLTextAreaElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const titleInvalid = Array.from(title).length > 45
  const chart = analyze(text, lang, order)
  const dataInvalid = chart.kind === "invalid" || chart.kind === "limit"
  const empty = chart.kind === "empty"
  const busy = status === "saving"
  useEffect(() => setReady(true), [])
  async function save(png: boolean) {
    try {
      setStatus("saving")
      const source = chartSvg(svg.current!)
      const blob = png ? await chartPng(source) : source
      downloadBlob(blob, "bar-chart" + (png ? ".png" : ".svg"))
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
              setOrder("original")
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
          aria-describedby={dataInvalid ? id + "error" : id + "hint"}
          aria-invalid={dataInvalid}
          onChange={(e) => setText(e.currentTarget.value)}
        />
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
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
              ? m.invalid.replace("{line}", chart.line.toLocaleString(lang))
              : m[chart.kind]}
          </p>
        )}
      </div>
      {!titleInvalid && chart.kind === "valid" && (
        <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-3 sm:p-5">
          <div className="flex flex-wrap rounded-xl bg-muted p-1 [overflow-wrap:normal]">
            {(["original", "descending", "ascending"] as const).map((mode) => (
              <Button
                key={mode}
                className="min-w-min flex-1 px-1"
                variant={order === mode ? "outline" : "ghost"}
                aria-pressed={order === mode}
                onClick={() => {
                  setStatus(null)
                  setOrder(mode)
                }}
              >
                {m[mode]}
              </Button>
            ))}
          </div>
          <Bars svg={svg} chart={chart} title={title.trim()} label={m.chart} />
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
