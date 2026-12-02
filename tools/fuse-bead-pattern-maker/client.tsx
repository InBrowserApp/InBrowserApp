import {
  DrawingHistory,
  DrawingTools,
  type DrawingTool,
} from "@workspace/ui/components/tool/grid-drawing-tools"
import {
  useEffect,
  useReducer,
  useRef,
  useState,
  type KeyboardEvent,
} from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { LayoutGrid, ZoomIn, ZoomOut } from "@workspace/ui/icons"
import { makeHistory, reduceHistory, type Point } from "@workspace/grid-drawing"
import { Board } from "./board"
import { importImage } from "./import-image"
import { Palette, PatternSettings } from "./pattern-controls"
import {
  PEGS,
  editCells,
  examplePattern,
  parsePattern,
  resizePattern,
  type Pattern,
} from "./pattern"
import { printPattern } from "./print"
import { ProjectActions } from "./project-actions"
import type { Messages } from "./messages"

const STORAGE_KEY = "inbrowser:fuse-bead-pattern"
const ZOOM = [1, 1.5, 2, 3, 4, 6]

export default function FuseBeadPatternMaker({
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
  const pattern = history.present
  const [ready, setReady] = useState(false)
  const [activeTool, setActiveTool] = useState<DrawingTool>("pencil")
  const [selected, setSelected] = useState(5)
  const [zoom, setZoom] = useState(0)
  const [error, setError] = useState("")
  const stroke = useRef<{ pattern: Pattern; edited: boolean } | null>(null)
  const pending = useRef<File | null>(null)
  const numbers = new Intl.NumberFormat(lang)

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved) dispatch({ type: "replace", pattern: parsePattern(saved) })
    } catch {
      // The editor still works without an available, valid saved pattern.
    }
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(pattern))
    } catch {
      // Projects can still be downloaded when storage is unavailable.
    }
  }, [pattern, ready])

  function edit(next: Pattern) {
    pending.current = null
    setError("")
    dispatch({ type: "update", pattern: next })
  }

  function paint(from: Point, to: Point, start: boolean) {
    if (activeTool === "pan" || (activeTool === "fill" && !start)) return
    if (start) stroke.current = { pattern, edited: false }
    const drag = stroke.current
    if (!drag) return
    const color =
      activeTool === "eraser"
        ? 0
        : Math.min(selected, drag.pattern.palette.length)
    const next = editCells(drag.pattern, from, to, color, activeTool === "fill")
    if (next === drag.pattern) return
    if (drag.edited) dispatch({ type: "continue", pattern: next })
    else edit(next)
    stroke.current = { pattern: next, edited: true }
  }

  async function load(file: File, type: "image" | "project") {
    pending.current = file
    setError("")
    try {
      const next =
        type === "image"
          ? await importImage(file, pattern)
          : parsePattern(await file.text())
      if (pending.current === file) {
        edit(next)
        setZoom(0)
        setActiveTool("pencil")
      }
    } catch {
      if (pending.current === file)
        setError(
          type === "image" ? messages.invalidImage : messages.invalidProject
        )
    }
  }

  function addColor(hex: string) {
    const existing = pattern.palette.findIndex((color) => color.hex === hex)
    if (existing >= 0) {
      setSelected(existing + 1)
    } else {
      setSelected(pattern.palette.length + 1)
      edit({ ...pattern, palette: [...pattern.palette, { hex }] })
    }
    setActiveTool("pencil")
  }

  function travel(type: "undo" | "redo") {
    pending.current = null
    setError("")
    dispatch({ type })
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
      <ProjectActions
        pattern={pattern}
        messages={messages}
        error={error}
        onChange={(next) => {
          edit(next)
          setZoom(0)
          setActiveTool("pencil")
        }}
        onFile={(file, type) => {
          void load(file, type)
        }}
        onPrint={() =>
          setError(
            printPattern(pattern, messages, title, lang)
              ? ""
              : messages.printUnavailable
          )
        }
      />
      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <section className="min-w-0 overflow-hidden rounded-xl border bg-card text-card-foreground">
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 sm:px-4">
            <h2 className="flex items-center gap-2 text-sm font-semibold">
              <LayoutGrid
                aria-hidden="true"
                className="size-4 text-muted-foreground"
              />
              {messages.board}
            </h2>
            <bdi className="text-xs text-muted-foreground tabular-nums">
              {numbers.format(pattern.columns * PEGS)} ×{" "}
              {numbers.format(pattern.rows * PEGS)}
            </bdi>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-1.5 border-t px-2 py-2 sm:px-3">
            <DrawingTools
              selected={activeTool}
              messages={messages}
              onSelect={setActiveTool}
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
          <Palette
            pattern={pattern}
            messages={messages}
            value={Math.min(selected, pattern.palette.length)}
            onSelect={(color) => {
              setSelected(color)
              if (activeTool === "eraser" || activeTool === "pan")
                setActiveTool("pencil")
            }}
            onAdd={addColor}
          />
          <Board
            pattern={pattern}
            messages={messages}
            numbers={numbers}
            zoom={ZOOM[zoom]!}
            panning={activeTool === "pan"}
            onPaint={paint}
          />
          <p
            id="fuse-board-help"
            className="px-3 py-2 text-xs leading-5 text-muted-foreground sm:px-4"
          >
            {messages.chartHelp}
          </p>
        </section>
        <PatternSettings
          pattern={pattern}
          messages={messages}
          numbers={numbers}
          onResize={(columns, rows) =>
            edit(resizePattern(pattern, columns, rows))
          }
        />
      </div>
    </div>
  )
}
