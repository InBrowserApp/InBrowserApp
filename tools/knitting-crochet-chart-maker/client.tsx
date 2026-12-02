import {
  useEffect,
  useReducer,
  useRef,
  useState,
  type KeyboardEvent,
} from "react"
import { Button } from "@workspace/ui/components/ui/button"
import {
  DrawingHistory,
  DrawingTools,
  type DrawingTool,
} from "@workspace/ui/components/tool/grid-drawing-tools"
import { LayoutGrid, ZoomIn, ZoomOut } from "@workspace/ui/icons"
import { makeHistory, reduceHistory, type Point } from "@workspace/grid-drawing"
import { Chart } from "./chart"
import { ChartSettings, StitchPalette } from "./chart-controls"
import {
  MODES,
  editCells,
  examplePattern,
  parsePattern,
  resizePattern,
  symbols,
  type Mode,
  type Pattern,
} from "./pattern"
import { ProjectActions } from "./project-actions"
import type { Messages } from "./messages"

const STORAGE = "inbrowser:needle-chart"
const ZOOM = [1, 1.5, 2, 3, 4]
type ChartHistory = ReturnType<typeof makeHistory<Pattern>>
type HistoryAction = Parameters<typeof reduceHistory<Pattern>>[1]

function initialCharts() {
  return {
    knitting: makeHistory(examplePattern("knitting")),
    filet: makeHistory(examplePattern("filet")),
  }
}

function changeChart(
  charts: Record<Mode, ChartHistory>,
  { mode, action }: { mode: Mode; action: HistoryAction }
) {
  return { ...charts, [mode]: reduceHistory(charts[mode], action) }
}

function loadChart(mode: Mode) {
  try {
    const saved = window.localStorage.getItem(`${STORAGE}:${mode}`)
    const pattern = saved ? parsePattern(saved) : null
    return pattern?.mode === mode ? pattern : null
  } catch {
    return null
  }
}

function saveLocal(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    // Editable file downloads remain available without browser storage.
  }
}

function useSaveChart(pattern: Pattern, ready: boolean) {
  useEffect(() => {
    if (ready) saveLocal(`${STORAGE}:${pattern.mode}`, JSON.stringify(pattern))
  }, [pattern, ready])
}

export default function KnittingCrochetChartMaker({
  messages,
  lang,
  title,
}: {
  messages: Messages
  lang: string
  title: string
}) {
  const [charts, dispatch] = useReducer(changeChart, undefined, initialCharts)
  const [mode, setMode] = useState<Mode>("knitting")
  const [ready, setReady] = useState(false)
  const [tool, setTool] = useState<DrawingTool>("pencil")
  const [selected, setSelected] = useState(1)
  const [zoom, setZoom] = useState(0)
  const stroke = useRef<{ pattern: Pattern; edited: boolean } | null>(null)
  const history = charts[mode]
  const pattern = history.present
  const numbers = new Intl.NumberFormat(lang)

  useEffect(() => {
    for (const key of MODES) {
      const saved = loadChart(key)
      if (saved)
        dispatch({ mode: key, action: { type: "replace", pattern: saved } })
    }
    try {
      if (window.localStorage.getItem(STORAGE) === "filet") setMode("filet")
    } catch {
      // Editable file downloads remain available without browser storage.
    }
    setReady(true)
  }, [])

  useEffect(() => {
    if (ready) saveLocal(STORAGE, mode)
  }, [mode, ready])

  useSaveChart(charts.knitting.present, ready)
  useSaveChart(charts.filet.present, ready)

  function chooseMode(next: Mode) {
    setMode(next)
    setSelected(1)
    setTool("pencil")
    setZoom(0)
    stroke.current = null
  }

  function edit(next: Pattern) {
    dispatch({ mode: next.mode, action: { type: "update", pattern: next } })
  }

  function paint(from: Point, to: Point, start: boolean) {
    if (tool === "pan" || (tool === "fill" && !start)) return
    if (start) stroke.current = { pattern, edited: false }
    const drawing = stroke.current
    if (!drawing) return
    const selectedStitch = tool === "eraser" ? 0 : selected
    const next = editCells(
      drawing.pattern,
      from,
      to,
      selectedStitch,
      tool === "fill"
    )
    if (next === drawing.pattern) return
    dispatch({
      mode,
      action: { type: drawing.edited ? "continue" : "update", pattern: next },
    })
    stroke.current = { pattern: next, edited: true }
  }

  function travel(type: "undo" | "redo") {
    stroke.current = null
    dispatch({ mode, action: { type } })
  }

  function shortcuts(event: KeyboardEvent<HTMLDivElement>) {
    if (
      event.target instanceof HTMLInputElement ||
      (!event.ctrlKey && !event.metaKey)
    )
      return
    const key = event.key.toLowerCase()
    if (key === "z" || key === "y") {
      event.preventDefault()
      travel(key === "y" || event.shiftKey ? "redo" : "undo")
    }
  }

  return (
    <div
      role="group"
      aria-label={title}
      className="grid min-w-0 gap-3"
      onKeyDown={shortcuts}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex flex-wrap gap-1 rounded-md border p-0.5">
          {MODES.map((entry) => (
            <Button
              key={entry}
              type="button"
              variant={mode === entry ? "secondary" : "ghost"}
              aria-pressed={mode === entry}
              onClick={() => {
                if (entry !== mode) chooseMode(entry)
              }}
            >
              {messages[entry]}
            </Button>
          ))}
        </div>
        <ProjectActions
          pattern={pattern}
          messages={messages}
          lang={lang}
          title={title}
          onChange={(next) => {
            edit(next)
            chooseMode(next.mode)
          }}
        />
      </div>
      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <section className="min-w-0 overflow-hidden rounded-xl border bg-card text-card-foreground">
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 sm:px-4">
            <h2 className="flex items-center gap-2 text-sm font-semibold">
              <LayoutGrid
                aria-hidden="true"
                className="size-4 text-muted-foreground"
              />{" "}
              {messages.chart}
            </h2>
            <bdi className="text-xs text-muted-foreground tabular-nums">
              {numbers.format(pattern.width)} × {numbers.format(pattern.height)}
            </bdi>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-1.5 border-t px-2 py-2 sm:px-3">
            <DrawingTools
              selected={tool}
              messages={messages}
              onSelect={setTool}
            />
            <div className="flex flex-wrap items-center gap-2">
              <DrawingHistory
                messages={messages}
                canUndo={history.past.length > 0}
                canRedo={history.future.length > 0}
                onTravel={travel}
              />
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
          </div>
          <StitchPalette
            mode={mode}
            selected={Math.min(selected, symbols(mode).length - 1)}
            messages={messages}
            onSelect={(stitch) => {
              setSelected(stitch)
              if (tool === "eraser" || tool === "pan") setTool("pencil")
            }}
          />
          <Chart
            key={mode}
            pattern={pattern}
            messages={messages}
            numbers={numbers}
            zoom={ZOOM[zoom]!}
            panning={tool === "pan"}
            onPaint={paint}
          />
          <p
            id="needle-chart-help"
            className="px-3 py-2 text-xs leading-5 text-muted-foreground sm:px-4"
          >
            {messages.chartHelp}
          </p>
        </section>
        <ChartSettings
          key={mode}
          pattern={pattern}
          messages={messages}
          onResize={(width, height) =>
            edit(resizePattern(pattern, width, height))
          }
          onRound={(inRound) => edit({ ...pattern, inRound })}
        />
      </div>
    </div>
  )
}
