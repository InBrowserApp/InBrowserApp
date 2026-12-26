import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useId,
  useRef,
  useState,
} from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Eraser, Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { Diagram } from "./chart"
import { analyze } from "./core/chart"
import { chartSvg, chartPng } from "@workspace/ui/lib/chart-export"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"
const header = "flex min-h-11 flex-wrap items-center justify-between gap-1"

export default function OrgChartMaker({ messages: m }: { messages: Messages }) {
  const id = useId()
  const area = useRef<HTMLTextAreaElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [text, setText] = useState(m.sample)
  const [sizeOverride, setActual] = useState<boolean>()
  const [status, setStatus] = useState<"busy" | "failed">()
  const result = analyze(text)
  const empty = result.kind === "empty"
  const invalid = !empty && result.kind !== "valid"
  const chart = result.kind === "valid" ? result.chart : null
  // Very wide trees shrink to a thin line on mobile.
  const actual = sizeOverride ?? (chart?.width ?? 0) > 2400
  const rootX = chart?.rootX
  const centerRoot = useCallback(() => {
    const view = svg.current?.parentElement
    if (view && actual && rootX !== undefined)
      view.scrollLeft = rootX - view.clientWidth / 2
  }, [actual, rootX])
  useLayoutEffect(centerRoot, [centerRoot])
  function edit(value: string) {
    setText(value)
    setStatus(undefined)
  }
  async function save(scale: number) {
    try {
      setStatus("busy")
      const source = chartSvg(svg.current!)
      const blob = scale ? await chartPng(source, scale) : source
      downloadBlob(blob, scale ? "org-chart.png" : "org-chart.svg")
      setStatus(undefined)
    } catch {
      setStatus("failed")
    }
  }
  return (
    <fieldset
      disabled={!ready || status === "busy"}
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] [&_button]:h-auto [&_button]:min-h-11 [&_button]:max-w-full [&_button]:whitespace-normal"
    >
      <div className={panel}>
        <div className={header}>
          <Label htmlFor={id} className="text-base">
            {m.data}
          </Label>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              edit(empty ? m.sample : "")
              setActual(undefined)
              area.current!.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <Textarea
          id={id}
          ref={area}
          dir="ltr"
          spellCheck={false}
          autoCapitalize="none"
          value={text}
          placeholder={m.sample}
          className="field-sizing-fixed h-52 resize-y font-mono leading-relaxed [tab-size:4] md:text-base lg:h-72"
          onPaste={({ currentTarget }) => {
            const { selectionStart, selectionEnd, value } = currentTarget
            if (selectionEnd - selectionStart !== value.length) return
            setActual(undefined)
            centerRoot()
            const view = svg.current?.parentElement
            if (view) view.scrollTop = 0
          }}
          onChange={(e) => edit(e.target.value)}
          aria-invalid={invalid}
          aria-describedby={invalid ? id + "error" : id + "hint"}
        />
        {invalid && (
          <p
            id={id + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {"name" in result
              ? m[result.kind].replace(
                  "{name}",
                  () => "\u2068" + result.name + "\u2069"
                )
              : m[result.kind]}
          </p>
        )}
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
      </div>
      {chart && (
        <section className={panel}>
          <div className={header}>
            <h2 className="font-medium">{m.chart}</h2>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setActual(!actual)}
            >
              {actual ? m.fit : m.size}
            </Button>
          </div>
          <div
            dir="ltr"
            role="region"
            aria-label={m.chart}
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling of large diagrams.
            tabIndex={0}
            className="max-h-[60vh] min-w-0 overflow-auto rounded-lg border bg-white focus-visible:outline-2 focus-visible:outline-ring"
          >
            <Diagram chart={chart} label={m.chart} actual={actual} svg={svg} />
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              className="grow"
              disabled={!chart.scale}
              onClick={() => save(chart.scale)}
            >
              <Download />
              {m.png}
            </Button>
            <Button className="grow" variant="outline" onClick={() => save(0)}>
              <Download />
              {m.svg}
            </Button>
          </div>
          {!chart.scale && (
            <p className="text-sm text-muted-foreground">{m.large}</p>
          )}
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
