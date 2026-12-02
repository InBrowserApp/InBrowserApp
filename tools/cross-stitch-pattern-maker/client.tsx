import {
  useEffect,
  useReducer,
  useRef,
  useState,
  type KeyboardEvent,
} from "react"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Eraser,
  Hand,
  LayoutGrid,
  PaintBucket,
  Pencil,
  Redo2,
  Undo2,
  ZoomIn,
  ZoomOut,
} from "@workspace/ui/icons"
import { Chart } from "./chart"
import { makeHistory, reduceHistory } from "./history"
import { Palette, PatternSettings, ThreadKey } from "./pattern-controls"
import { ProjectActions } from "./project-actions"
import {
  examplePattern,
  fillArea,
  paintLine,
  parsePattern,
  resizePattern,
  type Pattern,
  type Point,
} from "./pattern"
import type { Messages } from "./messages"

const STORAGE_KEY = "inbrowser:cross-stitch-pattern"
const TOOLS = [
  ["pencil", Pencil],
  ["eraser", Eraser],
  ["fill", PaintBucket],
  ["pan", Hand],
] as const
const ZOOM = [1, 1.5, 2, 3, 4, 6]

function loadPattern() {
  try {
    const text = window.localStorage.getItem(STORAGE_KEY)
    return text ? parsePattern(text) : undefined
  } catch {
    return undefined
  }
}

export default function CrossStitchPatternMaker({
  messages,
  lang,
  title,
}: {
  messages: Messages
  lang: string
  title: string
}) {
  const [history, dispatch] = useReducer(reduceHistory, undefined, () =>
    makeHistory(examplePattern())
  )
  const pattern = history.present
  const [ready, setReady] = useState(false)
  const [activeTool, setActiveTool] =
    useState<(typeof TOOLS)[number][0]>("pencil")
  const [selected, setSelected] = useState(3)
  const [symbols, setSymbols] = useState(false)
  const [zoom, setZoom] = useState(0)
  const stroke = useRef<{ pattern: Pattern; edited: boolean } | null>(null)

  const numbers = new Intl.NumberFormat(lang)
  const thread = Math.min(selected, pattern.palette.length)

  useEffect(() => {
    const saved = loadPattern()
    if (saved) dispatch({ type: "replace", pattern: saved })
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(pattern))
    } catch {
      // The project can still be saved to a file if storage is unavailable.
    }
  }, [pattern, ready])

  function edit(next: Pattern) {
    dispatch({ type: "update", pattern: next })
  }

  function paint(from: Point, to: Point, start: boolean) {
    if (activeTool === "pan") return
    if (start) stroke.current = { pattern, edited: false }
    const drag = stroke.current
    if (!drag) return
    if (activeTool === "fill" && !start) return
    const color = activeTool === "eraser" ? 0 : thread
    const next =
      activeTool === "fill"
        ? fillArea(drag.pattern, to, color)
        : paintLine(drag.pattern, from, to, color)
    if (next === drag.pattern) return
    dispatch({ type: drag.edited ? "continue" : "update", pattern: next })
    stroke.current = { pattern: next, edited: true }
  }

  function addColor(hex: string) {
    const index = pattern.palette.findIndex(
      (candidate) => candidate.hex === hex
    )
    if (index >= 0) {
      setSelected(index + 1)
    } else {
      edit({ ...pattern, palette: [...pattern.palette, { hex }] })
      setSelected(pattern.palette.length + 1)
    }
    setActiveTool("pencil")
  }

  function undoRedo(event: KeyboardEvent<HTMLDivElement>) {
    if (
      event.target instanceof HTMLInputElement ||
      (!event.ctrlKey && !event.metaKey)
    )
      return
    const key = event.key.toLowerCase()
    if (key !== "z" && key !== "y") return
    event.preventDefault()
    dispatch({ type: key === "y" || event.shiftKey ? "redo" : "undo" })
  }

  return (
    <div
      role="group"
      aria-label={title}
      className="grid min-w-0 gap-3"
      onKeyDown={undoRedo}
    >
      <ProjectActions
        pattern={pattern}
        messages={messages}
        lang={lang}
        title={title}
        onChange={(next) => {
          edit(next)
          setZoom(0)
          setActiveTool("pencil")
        }}
      />
      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <section className="min-w-0 overflow-hidden rounded-xl border bg-card text-card-foreground">
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 sm:px-4">
            <h2 className="flex items-center gap-2 text-sm font-semibold">
              <LayoutGrid
                aria-hidden="true"
                className="size-4 text-muted-foreground"
              />
              {messages.chart}
            </h2>
            <bdi className="text-xs text-muted-foreground tabular-nums">
              {numbers.format(pattern.width)} × {numbers.format(pattern.height)}
            </bdi>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-1.5 border-t px-2 py-2 sm:px-3">
            <div className="flex min-w-0 flex-wrap items-center gap-1">
              {TOOLS.map(([key, Icon]) => (
                <Button
                  key={key}
                  type="button"
                  variant={key === activeTool ? "secondary" : "ghost"}
                  size="sm"
                  className="h-9"
                  aria-pressed={key === activeTool}
                  onClick={() => setActiveTool(key)}
                >
                  <Icon aria-hidden="true" />
                  {messages[key]}
                </Button>
              ))}
            </div>
            <div className="flex min-w-0 flex-wrap items-center gap-2">
              <div className="inline-flex shrink-0 gap-1">
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  disabled={!history.past.length}
                  title={messages.undo}
                  aria-label={messages.undo}
                  onClick={() => dispatch({ type: "undo" })}
                >
                  <Undo2 aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  disabled={!history.future.length}
                  title={messages.redo}
                  aria-label={messages.redo}
                  onClick={() => dispatch({ type: "redo" })}
                >
                  <Redo2 aria-hidden="true" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-1 rounded-md border p-0.5">
                <Button
                  type="button"
                  size="sm"
                  variant={symbols ? "ghost" : "secondary"}
                  aria-pressed={!symbols}
                  onClick={() => setSymbols(false)}
                >
                  {messages.stitches}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant={symbols ? "secondary" : "ghost"}
                  aria-pressed={symbols}
                  onClick={() => setSymbols(true)}
                >
                  {messages.symbols}
                </Button>
              </div>
            </div>
          </div>
          <Palette
            pattern={pattern}
            messages={messages}
            value={thread}
            onSelect={(color) => {
              setSelected(color)
              if (activeTool === "eraser") setActiveTool("pencil")
            }}
            onAdd={addColor}
          />
          <Chart
            pattern={pattern}
            messages={messages}
            numbers={numbers}
            symbols={symbols}
            panning={activeTool === "pan"}
            zoom={ZOOM[zoom]!}
            onPaint={paint}
          />
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 sm:px-4">
            <p
              id="cross-stitch-chart-help"
              className="max-w-sm text-xs leading-5 text-muted-foreground"
            >
              {messages.chartHelp}
            </p>
            <div className="flex items-center gap-1">
              <Button
                type="button"
                size="icon"
                variant="ghost"
                disabled={zoom === 0}
                title={messages.zoomOut}
                aria-label={messages.zoomOut}
                onClick={() => setZoom(zoom - 1)}
              >
                <ZoomOut aria-hidden="true" />
              </Button>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={() => setZoom(0)}
              >
                {messages.fit}
              </Button>
              <Button
                type="button"
                size="icon"
                variant="ghost"
                disabled={zoom === ZOOM.length - 1}
                title={messages.zoomIn}
                aria-label={messages.zoomIn}
                onClick={() => setZoom(zoom + 1)}
              >
                <ZoomIn aria-hidden="true" />
              </Button>
            </div>
          </div>
        </section>
        <aside className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 text-card-foreground">
          <PatternSettings
            pattern={pattern}
            messages={messages}
            lang={lang}
            onResize={(width, height) => {
              if (width !== pattern.width || height !== pattern.height)
                edit(resizePattern(pattern, width, height))
            }}
            onFabric={(fabric) => {
              if (fabric !== pattern.fabric) edit({ ...pattern, fabric })
            }}
          />
          <ThreadKey pattern={pattern} messages={messages} numbers={numbers} />
        </aside>
      </div>
    </div>
  )
}
