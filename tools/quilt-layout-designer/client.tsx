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
import { QuiltTop } from "./chart"
import { QuiltBrush } from "./brush"
import { QuiltSettings } from "./settings"
import {
  editCells,
  encodeBlock,
  examplePattern,
  parsePattern,
  resizePattern,
  type Block,
  type Pattern,
} from "./pattern"
import { ProjectActions } from "./project-actions"
import type { Messages } from "./messages"

const STORAGE = "inbrowser:quilt-layout"
const ZOOM = [1, 1.5, 2, 3, 4]
const START_BRUSH = {
  shape: "hst" as Block["shape"],
  first: 1,
  second: 0,
  rotation: 0,
}

export default function QuiltLayoutDesigner({
  messages,
  lang,
  title,
}: {
  messages: Messages
  lang: string
  title: string
}) {
  const [history, dispatch] = useReducer(
    reduceHistory<Pattern>,
    undefined,
    () => makeHistory(examplePattern())
  )
  const [ready, setReady] = useState(false)
  const [drawingTool, setDrawingTool] = useState<DrawingTool>("pencil")
  const [brush, setBrush] = useState(START_BRUSH)
  const [zoom, setZoom] = useState(0)
  const stroke = useRef<{ pattern: Pattern; edited: boolean } | null>(null)
  const pattern = history.present
  const first = Math.min(brush.first, pattern.palette.length - 1)
  const second = Math.min(brush.second, pattern.palette.length - 1)
  const active: Block =
    brush.shape === "square"
      ? { shape: "square", first }
      : { shape: "hst", first, second, rotation: brush.rotation }
  const numbers = new Intl.NumberFormat(lang)

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE)
      if (saved) dispatch({ type: "replace", pattern: parsePattern(saved) })
    } catch {
      // The editable sample remains available if storage cannot be read.
    }
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    try {
      window.localStorage.setItem(STORAGE, JSON.stringify(pattern))
    } catch {
      // Editable file downloads remain available without browser storage.
    }
  }, [pattern, ready])

  function edit(next: Pattern) {
    stroke.current = null
    dispatch({ type: "update", pattern: next })
  }

  function paint(from: Point, to: Point, start: boolean) {
    if (drawingTool === "pan" || (drawingTool === "fill" && !start)) return
    if (start) stroke.current = { pattern, edited: false }
    const drawing = stroke.current
    if (!drawing) return
    const value = drawingTool === "eraser" ? 0 : encodeBlock(active)
    const next = editCells(
      drawing.pattern,
      from,
      to,
      value,
      drawingTool === "fill"
    )
    if (next === drawing.pattern) return
    dispatch({ type: drawing.edited ? "continue" : "update", pattern: next })
    stroke.current = { pattern: next, edited: true }
  }

  function travel(type: "undo" | "redo") {
    stroke.current = null
    dispatch({ type })
  }

  function shortcuts(event: KeyboardEvent<HTMLDivElement>) {
    if (
      event.target instanceof HTMLInputElement ||
      event.target instanceof HTMLSelectElement ||
      (!event.ctrlKey && !event.metaKey)
    )
      return
    const key = event.key.toLowerCase()
    if (key === "z" || key === "y") {
      event.preventDefault()
      travel(key === "y" || event.shiftKey ? "redo" : "undo")
    }
  }

  function addColor(hex: string) {
    const index = pattern.palette.indexOf(hex)
    if (index === -1) edit({ ...pattern, palette: [...pattern.palette, hex] })
    setBrush({ ...brush, first: index === -1 ? pattern.palette.length : index })
    setDrawingTool("pencil")
  }

  return (
    <div
      role="group"
      aria-label={title}
      className="grid min-w-0 gap-3"
      onKeyDown={shortcuts}
    >
      <ProjectActions
        pattern={pattern}
        messages={messages}
        lang={lang}
        title={title}
        onChange={(next) => {
          edit(next)
          setDrawingTool("pencil")
          setBrush(START_BRUSH)
          setZoom(0)
        }}
      />
      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_17rem]">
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
              selected={drawingTool}
              messages={messages}
              onSelect={setDrawingTool}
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
          <QuiltBrush
            block={active}
            palette={pattern.palette}
            messages={messages}
            onShape={(shape) => {
              setBrush({ ...brush, shape })
              setDrawingTool("pencil")
            }}
            onRotate={() => {
              setBrush({ ...brush, rotation: (brush.rotation + 1) % 4 })
              if (drawingTool === "eraser" || drawingTool === "pan")
                setDrawingTool("pencil")
            }}
            onFabric={(which, index) => {
              setBrush({ ...brush, [which]: index })
              if (drawingTool === "eraser" || drawingTool === "pan")
                setDrawingTool("pencil")
            }}
            onColor={(index, value) => {
              if (pattern.palette[index] !== value)
                edit({
                  ...pattern,
                  palette: pattern.palette.map((color, i) =>
                    i === index ? value : color
                  ),
                })
            }}
            onAdd={addColor}
          />
          <QuiltTop
            pattern={pattern}
            messages={messages}
            numbers={numbers}
            zoom={ZOOM[zoom]!}
            panning={drawingTool === "pan"}
            onPaint={paint}
          />
          <p
            id="quilt-chart-help"
            className="px-3 py-2 text-xs leading-5 text-muted-foreground sm:px-4"
          >
            {messages.chartHelp}
          </p>
        </section>
        <QuiltSettings
          pattern={pattern}
          messages={messages}
          lang={lang}
          onResize={(width, height, size, unit) =>
            edit(resizePattern(pattern, width, height, size, unit))
          }
        />
      </div>
    </div>
  )
}
