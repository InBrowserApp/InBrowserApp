import { Chart } from "./chart"
import { useMemo, useRef, useState, useId } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Download, Eraser } from "@workspace/ui/icons"
import { chartPng, chartSvg } from "@workspace/ui/lib/chart-export"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { plot, sample } from "./core/plot"
import type en from "./messages/en.json"
export type Messages = typeof en

const action = "h-auto min-h-10 min-w-0 max-w-full whitespace-normal"
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"

export default function DotPlotMaker({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const source = useRef<HTMLTextAreaElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const [mode, setMode] = useState<keyof typeof sample>("list")
  const [data, setData] = useState<Partial<typeof sample>>()
  const [axis, setAxis] = useState("")
  const [mark, setMark] = useState<"dots" | "crosses">("dots")
  const [counts, setCounts] = useState(true)
  const [failed, setFailed] = useState(false)
  const text = data ? (data[mode] ?? "") : sample[mode]
  const update = (value: string) => setData({ ...data, [mode]: value })
  const result = useMemo(() => plot(text, mode, lang), [text, mode, lang])
  const error = typeof result === "string" && result !== "empty"
  function output() {
    if (typeof result === "string") return null
    const { rows, total } = result
    const format = new Intl.NumberFormat(lang).format
    const body = rows
      .filter((r) => r.count)
      .map((r) => [r.label, format(r.count)])
    const summary = [[m.value, m.frequency], ...body, [m.total, format(total)]]
      .map((r) => r.join("\t"))
      .join("\n")
    async function save(ext: "svg" | "png") {
      setFailed(false)
      try {
        const node = svg.current!
        const vector = chartSvg(node)
        const width = Number(node.getAttribute("width"))
        const height = Number(node.getAttribute("height"))
        const scale = Math.min(3, 3600 / Math.max(width, height))
        downloadBlob(
          ext === "svg" ? vector : await chartPng(vector, scale),
          "dot-plot." + ext
        )
      } catch {
        setFailed(true)
      }
    }
    return (
      <div className="grid min-w-0 gap-4">
        <section className={panel}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-medium">{m.plot}</h2>
            <div className="flex gap-2">
              {(["png", "svg"] as const).map((ext) => (
                <Button
                  key={ext}
                  variant="outline"
                  className={action}
                  aria-label={m.download + " " + ext.toUpperCase()}
                  onClick={() => save(ext)}
                >
                  <Download />
                  {ext.toUpperCase()}
                </Button>
              ))}
            </div>
          </div>
          {failed && (
            <p role="alert" className="text-sm text-destructive">
              {m.saveError}
            </p>
          )}
          <Chart
            svg={svg}
            plot={result}
            summary={summary}
            title={m.plot}
            counts={counts}
            axis={axis}
            mark={mark}
            format={format}
          />
        </section>
        <section className={panel}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-medium">{m.table}</h2>
            <ToolCopyButton
              key={summary}
              value={summary
                .replace(/\p{Bidi_Control}/gu, "")
                .replaceAll("−", "-")}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
              className={action}
            />
          </div>
          <div className="max-h-80 overflow-auto">
            <table
              aria-label={m.table}
              className="w-full table-fixed text-start text-sm tabular-nums [&_td]:py-1.5 [&_th]:py-2"
            >
              <thead>
                <tr>
                  <th className="text-start">{m.value}</th>
                  <th className="text-end">{m.frequency}</th>
                </tr>
              </thead>
              <tbody>
                {body.map(([label, n]) => (
                  <tr key={label} className="border-t">
                    <td>
                      <bdi dir="ltr">{label}</bdi>
                    </td>
                    <td className="text-end">{n}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t">
                  <th className="text-start">{m.total}</th>
                  <th className="text-end">{format(total)}</th>
                </tr>
              </tfoot>
            </table>
          </div>
        </section>
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[2fr_3fr]">
      <section className={panel}>
        <div className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1">
          {(["list", "pairs"] as const).map((k) => (
            <Button
              key={k}
              variant={k === mode ? "default" : "ghost"}
              aria-pressed={k === mode}
              className={action}
              onClick={() => setMode(k)}
            >
              {m[k]}
            </Button>
          ))}
        </div>
        <div className="grid gap-1.5">
          <label htmlFor={id} className="text-sm font-medium">
            {m.input}
          </label>
          <Textarea
            ref={source}
            dir="ltr"
            id={id}
            spellCheck={false}
            value={text}
            aria-invalid={error}
            aria-describedby={id + "hint"}
            className="field-sizing-fixed h-36 font-mono md:text-base"
            onChange={(e) => update(e.target.value)}
          />
          <div
            className="grid gap-1 text-sm text-muted-foreground"
            id={id + "hint"}
          >
            {typeof result === "string" && (
              <p
                role="status"
                className={error ? "text-destructive" : undefined}
              >
                {m[result]}
              </p>
            )}
            <p>{mode === "list" ? m.hint : m.pairHint}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            className={action}
            variant="outline"
            onClick={() => {
              update(sample[mode])
              queueMicrotask(() => source.current?.select())
            }}
          >
            <BookOpen />
            {m.example}
          </Button>
          <Button
            className={action}
            variant="ghost"
            onClick={() => {
              update("")
              source.current?.focus()
            }}
          >
            <Eraser />
            {m.clear}
          </Button>
        </div>
        <label className="grid gap-1.5 text-sm font-medium">
          {m.axis}
          <Input
            value={axis}
            maxLength={36}
            dir="auto"
            className="h-11 md:text-base"
            onChange={(e) => setAxis(e.target.value)}
          />
        </label>
        <div className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1">
          {(["dots", "crosses"] as const).map((k) => (
            <Button
              key={k}
              variant={k === mark ? "default" : "ghost"}
              aria-pressed={k === mark}
              className={action}
              onClick={() => setMark(k)}
            >
              {m[k]}
            </Button>
          ))}
        </div>
        <label className="flex min-h-10 items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            checked={counts}
            onChange={(e) => setCounts(e.target.checked)}
            className="size-4 shrink-0"
          />
          {m.counts}
        </label>
      </section>
      {output()}
    </div>
  )
}
