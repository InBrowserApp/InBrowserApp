import {
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type KeyboardEvent,
} from "react"
import { makeHistory, reduceHistory, type Point } from "@workspace/grid-drawing"
import type { DrawingTool } from "@workspace/ui/components/tool/grid-drawing-tools"
import { ProjectActions } from "./actions"
import { PixelCanvas } from "./canvas"
import {
  changeFrames,
  exampleProject,
  paintFrame,
  parseProject,
  resizeProject,
  STORAGE_KEY,
  type FrameAction,
  type Project,
} from "./project"
import { CanvasSize } from "./settings"
import { AnimationPreview, Timeline } from "./timeline"
import type { Messages } from "./messages"

export default function PixelArtEditor({
  messages: m,
  lang,
  title,
}: {
  messages: Messages
  lang: string
  title: string
}) {
  const [history, dispatch] = useReducer(
    reduceHistory<Project>,
    undefined,
    () => makeHistory(exampleProject())
  )
  const project = history.present
  const { width, height, frames, palette } = project
  const [selection, setSelection] = useState({ id: 1, version: 0 })
  const activeIndex = Math.max(
    0,
    frames.findIndex(({ id }) => id === selection.id)
  )
  const active = frames[activeIndex]!
  const [tool, setTool] = useState<DrawingTool>("pencil")
  const [selectedColor, setColor] = useState(4)
  const color = Math.min(selectedColor, palette.length)
  const [zoom, setZoom] = useState(0)
  const [revision, setRevision] = useState(0)
  const [error, setError] = useState("")
  const [ready, setReady] = useState(false)
  const pending = useRef<File | null>(null)
  const stroke = useRef<{
    project: Project
    id: number
    edited: boolean
  } | null>(null)
  const numbers = useMemo(() => new Intl.NumberFormat(lang), [lang])

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved) dispatch({ type: "replace", pattern: parseProject(saved) })
    } catch {
      // The sample works without an available, valid saved project.
    }
    setReady(true)
  }, [])
  useEffect(() => {
    if (!ready) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(project))
    } catch {
      // The current project can still be downloaded.
    }
  }, [project, ready])

  function clearOperation() {
    stroke.current = null
    pending.current = null
    setError("")
  }

  function edit(next: Project) {
    clearOperation()
    dispatch({ type: "update", pattern: next })
  }

  function selectFrame(id: number) {
    stroke.current = null
    setSelection(({ version }) => ({ id, version: version + 1 }))
  }

  function openProject(next: Project) {
    edit(next)
    selectFrame(next.frames[0]!.id)
    setZoom(0)
    setTool("pencil")
    setRevision((value) => value + 1)
  }

  async function readProject(file: File) {
    pending.current = file
    setError("")
    try {
      const next = parseProject(await file.text())
      if (pending.current === file) openProject(next)
    } catch {
      if (pending.current === file) setError(m.invalidProject)
    }
  }

  function paint(from: Point, to: Point, start: boolean) {
    if (tool === "pan" || (tool === "fill" && !start)) return
    if (start) stroke.current = { project, id: active.id, edited: false }
    const drag = stroke.current
    if (!drag || drag.id !== active.id) return
    const next = paintFrame(
      drag.project,
      activeIndex,
      from,
      to,
      tool === "eraser" ? 0 : color,
      tool === "fill"
    )
    if (next === drag.project) return
    if (drag.edited) dispatch({ type: "continue", pattern: next })
    else edit(next)
    stroke.current = { project: next, id: drag.id, edited: true }
  }

  function chooseColor(next: number) {
    stroke.current = null
    setColor(next)
    if (tool === "eraser" || tool === "pan") setTool("pencil")
  }

  function addColor(hex: string) {
    const existing = palette.findIndex((swatch) => swatch.toLowerCase() === hex)
    if (existing >= 0) chooseColor(existing + 1)
    else {
      edit({ ...project, palette: [...palette, hex] })
      chooseColor(palette.length + 1)
    }
  }

  function frameAction(action: FrameAction) {
    const result = changeFrames(project, activeIndex, action)
    edit(result.project)
    selectFrame(result.selected)
  }

  function travel(direction: "undo" | "redo") {
    clearOperation()
    dispatch({ type: direction })
  }

  function shortcuts(event: KeyboardEvent<HTMLDivElement>) {
    if (!event.ctrlKey && !event.metaKey) return
    if ((event.target as HTMLElement).closest("input, select, textarea")) return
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
        project={project}
        index={activeIndex}
        messages={m}
        error={error}
        onProject={openProject}
        onOpen={(file) => {
          void readProject(file)
        }}
      />
      <div className="grid min-w-0 items-start gap-3 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <div className="grid min-w-0 gap-3">
          <PixelCanvas
            project={project}
            revision={revision}
            index={activeIndex}
            tool={tool}
            color={color}
            zoom={zoom}
            canUndo={history.past.length > 0}
            canRedo={history.future.length > 0}
            numbers={numbers}
            messages={m}
            onTool={(next) => {
              stroke.current = null
              setTool(next)
            }}
            onZoom={setZoom}
            onTravel={travel}
            onColor={chooseColor}
            onAdd={addColor}
            onPaint={paint}
          />
          <Timeline
            project={project}
            index={activeIndex}
            messages={m}
            numbers={numbers}
            onSelect={selectFrame}
            onAction={frameAction}
          />
        </div>
        <div className="grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-1">
          <AnimationPreview
            key={`preview-${revision}`}
            project={project}
            activeIndex={activeIndex}
            selectionKey={`${selection.version}:${active.id}:${activeIndex}`}
            messages={m}
            numbers={numbers}
            onFps={(fps) => edit({ ...project, fps })}
          />
          <CanvasSize
            key={`size-${revision}`}
            width={width}
            height={height}
            messages={m}
            onResize={(w, h) => {
              edit(resizeProject(project, w, h))
              setZoom(0)
            }}
          />
        </div>
      </div>
    </div>
  )
}
