import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react"
import { Triangle } from "@workspace/ui/icons"
import { Button } from "@workspace/ui/components/ui/button"
import {
  exportSvg,
  GeometryCanvas,
  height,
  initialView,
  width,
  type View,
} from "./canvas"
import { construct, type Tool } from "./construction"
import {
  curveParameter,
  isCurve,
  removeShape,
  resolve,
  type Point,
  type Shape,
} from "./core/model"
import { download, example, readSketch, serializeSketch } from "./document"
import { useSketch } from "./use-sketch"

import { DocumentBar, EditBar, ToolPicker, type Messages } from "./toolbar"

export type { Messages } from "./toolbar"

type Drag = {
  pointer: number
  start: Point
  view: View
  before: Shape[]
  id?: number
  moved: boolean
}

export default function GeometryClient({
  messages,
  language,
}: {
  messages: Messages
  language: string
}) {
  const sketch = useSketch()
  const geometry = resolve(sketch.shapes)
  const [tool, setTool] = useState<Tool>("move")
  const [input, setInput] = useState<number[]>([])
  const [selected, setSelected] = useState<number>()
  const [grid, setGrid] = useState(true)
  const [view, setView] = useState(initialView)
  const [notice, setNotice] = useState("")
  const svg = useRef<SVGSVGElement>(null)
  const file = useRef<HTMLInputElement>(null)
  const drag = useRef<Drag>(null)
  const [cursor, setCursor] = useState<Point>()

  function selectTool(next: Tool) {
    setTool(next)
    setInput([])
    setSelected(undefined)
    setNotice("")
  }

  function screen(event: PointerEvent<SVGSVGElement>): Point {
    const matrix = event.currentTarget.getScreenCTM()
    const point = new DOMPoint(event.clientX, event.clientY)
    return matrix ? point.matrixTransform(matrix.inverse()) : point
  }

  function world(position: Point, camera = view): Point {
    return {
      x: camera.x + (position.x - width / 2) / camera.scale,
      y: camera.y + (position.y - height / 2) / camera.scale,
    }
  }

  function pointerDown(event: PointerEvent<SVGSVGElement>) {
    if (event.button !== 0 || !event.isPrimary) return
    event.currentTarget.focus({ preventScroll: true })
    setCursor(undefined)
    const id =
      Number(
        (event.target as Element).closest("[data-id]")?.getAttribute("data-id")
      ) || undefined
    const start = screen(event)
    setNotice("")
    if (tool === "move") {
      setSelected(id)
      if (
        id !== undefined &&
        !["point", "onCurve"].includes(
          sketch.shapes.find((shape) => shape.id === id)?.kind ?? ""
        )
      )
        return
      event.currentTarget.setPointerCapture(event.pointerId)
      drag.current = {
        pointer: event.pointerId,
        start,
        view,
        before: sketch.shapes,
        id,
        moved: false,
      }
      return
    }
    applyTool(start, id)
  }

  function applyTool(position: Point, id: number | undefined) {
    if (tool === "move") {
      setSelected(id)
      return
    }
    const result = construct(
      tool,
      sketch.shapes,
      input,
      world(position),
      id,
      geometry
    )
    if (!result) return
    if (result.shapes !== sketch.shapes) sketch.commit(result.shapes)
    setInput(result.input)
    setSelected(result.selected)
  }

  function canvasKey(event: KeyboardEvent<SVGSVGElement>) {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "z") {
      event.preventDefault()
      if (event.shiftKey) redo()
      else undo()
      return
    }
    if (event.key === "Escape") selectTool("move")
    if (event.key === "Delete") remove()
    if (event.altKey || event.metaKey || event.ctrlKey) return
    const position = cursor ?? { x: width / 2, y: height / 2 }
    const step = event.shiftKey ? 1 : 10
    const offset = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    }[event.key]
    if (offset) {
      event.preventDefault()
      setCursor({
        x: Math.max(1, Math.min(width - 1, position.x + offset[0]!)),
        y: Math.max(1, Math.min(height - 1, position.y + offset[1]!)),
      })
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault()
      setCursor(position)
      const matrix = event.currentTarget.getScreenCTM()
      if (!matrix) return
      const target = new DOMPoint(position.x, position.y).matrixTransform(
        matrix
      )
      const hit = document.elementFromPoint(target.x, target.y)
      applyTool(
        position,
        Number(hit?.closest("[data-id]")?.getAttribute("data-id")) || undefined
      )
    }
  }

  function pointerMove(event: PointerEvent<SVGSVGElement>) {
    const active = drag.current
    if (!active || active.pointer !== event.pointerId) return
    const current = screen(event)
    const dx = (current.x - active.start.x) / active.view.scale
    const dy = (current.y - active.start.y) / active.view.scale
    if (!active.moved && Math.hypot(dx, dy) * active.view.scale < 2) return
    active.moved = true
    if (active.id === undefined) {
      setView({ ...active.view, x: active.view.x - dx, y: active.view.y - dy })
      return
    }
    const position = world(current, active.view)
    sketch.setShapes(
      active.before.map((shape) => {
        if (shape.id !== active.id) return shape
        if (shape.kind === "point") return { ...shape, position }
        const curve = geometry.get(shape.refs[0]!)
        return isCurve(curve)
          ? { ...shape, parameter: curveParameter(curve, position) }
          : shape
      })
    )
  }

  function endDrag(event: PointerEvent<SVGSVGElement>) {
    const active = drag.current
    if (!active || active.pointer !== event.pointerId) return
    drag.current = null
    if (active.moved && active.id !== undefined) sketch.record(active.before)
  }

  function undo() {
    sketch.undo()
    selectTool(tool)
  }

  function redo() {
    sketch.redo()
    selectTool(tool)
  }

  function remove() {
    if (selected === undefined) return
    sketch.commit(removeShape(sketch.shapes, selected))
    selectTool(tool)
  }

  function open(shapes: Shape[]) {
    sketch.commit(shapes)
    selectTool("move")
    setView(initialView)
  }

  function zoom(factor: number) {
    setView((previous) => ({
      ...previous,
      scale: Math.max(5, Math.min(300, previous.scale * factor)),
    }))
  }

  return (
    <div className="grid gap-7">
      <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
        <ToolPicker messages={messages} tool={tool} onSelect={selectTool} />
        <EditBar
          messages={messages}
          tool={tool}
          inputCount={input.length}
          notice={notice}
          canUndo={sketch.canUndo}
          canRedo={sketch.canRedo}
          canRemove={selected !== undefined}
          onUndo={undo}
          onRedo={redo}
          onRemove={remove}
        />
        <GeometryCanvas
          svgRef={svg}
          label={messages.canvas}
          language={language}
          view={view}
          geometry={geometry}
          selection={selected === undefined ? input : [...input, selected]}
          grid={grid}
          cursor={cursor}
          moving={tool === "move"}
          onKeyDown={canvasKey}
          onBlur={() => setCursor(undefined)}
          onPointerDown={pointerDown}
          onPointerMove={pointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={endDrag}
        />
        <DocumentBar
          messages={messages}
          grid={grid}
          onNew={() => open([])}
          onOpen={() => file.current?.click()}
          onSave={() =>
            download(
              "geometry.json",
              serializeSketch(sketch.shapes),
              "application/json"
            )
          }
          onExport={() => exportSvg(svg.current)}
          onToggleGrid={() => setGrid(!grid)}
          onZoom={zoom}
          onResetView={() => setView(initialView)}
        />
      </div>
      <input
        hidden
        ref={file}
        type="file"
        accept=".json,application/json"
        onChange={async (event) => {
          const input = event.currentTarget
          const selected = input.files?.[0]
          input.value = ""
          if (!selected) return
          try {
            open(readSketch(await selected.text()))
          } catch {
            setNotice(messages.invalidFile)
          }
        }}
      />
      <Button
        variant="outline"
        size="sm"
        className="justify-self-start"
        onClick={() => open(example)}
      >
        <Triangle />
        {messages.example}
      </Button>
    </div>
  )
}
