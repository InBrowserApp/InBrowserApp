import { useEffect, useId, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Download, Eraser } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { CopyImageButton } from "@workspace/ui/components/tool/copy-image-button"
import { Timeline } from "./chart"
import { analyze, label } from "./core/gantt"
import { chartSvg, chartPng } from "@workspace/ui/lib/chart-export"
import type english from "./messages/en.json"
export type Messages = typeof english

export default function GanttChartMaker({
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
  const titleInvalid = Array.from(title).length > 60
  const chart = analyze(text, lang)
  const dataInvalid = chart.kind !== "valid" && chart.kind !== "empty"
  const empty = chart.kind === "empty"
  const busy = status === "saving"
  useEffect(() => setReady(true), [])
  async function save(png: boolean) {
    try {
      setStatus("saving")
      const source = chartSvg(svg.current!)
      const blob = png ? await chartPng(source, 2) : source
      downloadBlob(blob, "gantt-chart" + (png ? ".png" : ".svg"))
      setStatus(null)
    } catch {
      setStatus("failed")
    }
  }
  return (
    <fieldset
      disabled={!ready || busy}
      onChange={() => setStatus(null)}
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] [&_button]:h-auto [&_button]:min-h-11 [&_button]:max-w-full [&_button]:whitespace-normal"
    >
      <div className="grid min-w-0 items-start gap-4 rounded-xl border bg-card p-4 sm:p-5 md:grid-cols-[2fr_3fr]">
        <div className="grid min-w-0 gap-3">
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
              {m.titleError}
            </p>
          )}
          <p id={id + "hint"} className="text-sm text-muted-foreground">
            {m.hint} <bdi dir="ltr">YYYY-MM-DD</bdi>
          </p>
        </div>
        <div className="grid min-w-0 gap-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Label htmlFor={id + "data"}>{m.data}</Label>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setText(empty ? m.sample : "")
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
            dir="ltr"
            value={text}
            placeholder={m.empty}
            className="field-sizing-fixed h-36 font-mono text-base leading-6 whitespace-pre"
            spellCheck={false}
            aria-describedby={dataInvalid ? id + "error" : id + "hint"}
            aria-invalid={dataInvalid}
            onChange={(e) => setText(e.currentTarget.value)}
          />
          {dataInvalid && (
            <p
              id={id + "error"}
              role="alert"
              className="text-sm text-destructive"
            >
              {chart.kind === "invalid" || chart.kind === "reversed"
                ? m[chart.kind].replace("{row}", chart.row.toLocaleString(lang))
                : m[chart.kind]}
            </p>
          )}
        </div>
      </div>
      {!titleInvalid && chart.kind === "valid" && (
        <section className="grid min-w-0 gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div
              role="status"
              className="flex flex-wrap gap-4 text-sm text-muted-foreground"
            >
              <span>
                {m.data} · {chart.tasks.length.toLocaleString(lang)}
              </span>
              <span>
                {m.days} · {chart.days.toLocaleString(lang)}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button onClick={() => save(true)}>
                <Download aria-hidden />
                {m.png}
              </Button>
              <Button variant="outline" onClick={() => save(false)}>
                <Download aria-hidden />
                {m.svg}
              </Button>
              <CopyImageButton
                key={text + "\n" + title}
                messages={m}
                image={() => chartPng(chartSvg(svg.current!), 2)}
              />
            </div>
          </div>
          {status === "failed" && (
            <p role="alert" className="text-sm text-destructive">
              {m.failed}
            </p>
          )}
          <div
            role="region"
            aria-label={m.chart}
            dir="ltr"
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling of wide timelines.
            tabIndex={0}
            className="max-h-[36rem] min-w-0 overflow-auto rounded-xl border bg-white focus-visible:outline-2 focus-visible:outline-ring"
          >
            <Timeline
              chart={chart}
              lang={lang}
              messages={m}
              title={label(title)}
              svg={svg}
            />
          </div>
        </section>
      )}
    </fieldset>
  )
}
