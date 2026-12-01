import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react"
import { height, width, type View, type Viewport } from "./viewport"
import {
  curveParameter,
  isPath,
  type Geometry,
  type Point,
  type Shape,
} from "./core/model"

type Drag = {
  pointer: number
  start: Point
  view: View
  shape?: Shape
  moved: boolean
}

function screen(event: PointerEvent<SVGSVGElement>): Point {
  const matrix = event.currentTarget.getScreenCTM()
  const point = new DOMPoint(event.clientX, event.clientY)
  return matrix ? point.matrixTransform(matrix.inverse()) : point
}

function world(position: Point, camera: View): Point {
  return {
    x: camera.x + (position.x - width / 2) / camera.scale,
    y: camera.y + (position.y - height / 2) / camera.scale,
  }
}

function hit(element: Element | null): number | undefined {
  return (
    Number(element?.closest("[data-id]")?.getAttribute("data-id")) || undefined
  )
}

export function hasEditablePosition(shape: Shape) {
  return (
    shape.kind === "point" ||
    shape.kind === "onCurve" ||
    shape.kind === "annotation"
  )
}

export function useInteraction({
  moving,
  box,
  view,
  setView,
  shapes,
  moveShape,
  recordPosition,
  geometry,
  activate,
  undo,
  redo,
  escape,
  remove,
}: {
  moving: boolean
  box: Viewport
  view: View
  setView: (view: View) => void
  shapes: Shape[]
  moveShape: (id: number, fields: Pick<Shape, "position" | "parameter">) => void
  recordPosition: (
    id: number,
    fields: Pick<Shape, "position" | "parameter">
  ) => void
  geometry: Map<number, Geometry>
  activate: (position: Point, id: number | undefined) => void
  undo: () => void
  redo: () => void
  escape: () => void
  remove: () => void
}) {
  const drag = useRef<Drag>(null)
  const [cursor, setCursor] = useState<Point>()

  function pointerDown(event: PointerEvent<SVGSVGElement>) {
    if (event.button !== 0 || !event.isPrimary) return
    event.currentTarget.focus({ preventScroll: true })
    setCursor(undefined)
    const id = hit(event.target as Element)
    const start = screen(event)
    if (
      !moving &&
      (start.x < box.x ||
        start.x > box.x + box.width ||
        start.y < box.y ||
        start.y > box.y + box.height)
    )
      return
    activate(world(start, view), id)
    if (!moving) return
    const shape = shapes.find((item) => item.id === id)
    if (shape && (!hasEditablePosition(shape) || shape.locked)) return
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = {
      pointer: event.pointerId,
      start,
      view,
      shape,
      moved: false,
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
    const shape = active.shape
    if (!shape) {
      setView({ ...active.view, x: active.view.x - dx, y: active.view.y - dy })
      return
    }
    if (shape.position && shape.kind !== "onCurve") {
      moveShape(shape.id, {
        position: { x: shape.position.x + dx, y: shape.position.y + dy },
      })
      return
    }
    const path = geometry.get(shape.refs[0]!)
    if (isPath(path))
      moveShape(shape.id, {
        parameter: curveParameter(path, world(current, active.view)),
      })
  }

  function endDrag(event: PointerEvent<SVGSVGElement>) {
    const active = drag.current
    if (!active || active.pointer !== event.pointerId) return
    drag.current = null
    if (active.moved && active.shape) {
      const { id, position, parameter } = active.shape
      recordPosition(id, { position, parameter })
    }
  }

  function canvasKey(event: KeyboardEvent<SVGSVGElement>) {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "z") {
      event.preventDefault()
      if (event.shiftKey) redo()
      else undo()
      return
    }
    if (event.key === "Escape") escape()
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
        x: Math.max(
          box.x + 1,
          Math.min(box.x + box.width - 1, position.x + offset[0]!)
        ),
        y: Math.max(
          box.y + 1,
          Math.min(box.y + box.height - 1, position.y + offset[1]!)
        ),
      })
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault()
      setCursor(position)
      const matrix = event.currentTarget.getScreenCTM()
      if (!matrix) return
      const target = new DOMPoint(position.x, position.y).matrixTransform(
        matrix
      )
      activate(
        world(position, view),
        hit(document.elementFromPoint(target.x, target.y))
      )
    }
  }

  return {
    cursor,
    onBlur: () => setCursor(undefined),
    onPointerDown: pointerDown,
    onPointerMove: pointerMove,
    onPointerUp: endDrag,
    onPointerCancel: endDrag,
    onLostPointerCapture: endDrag,
    onKeyDown: canvasKey,
  }
}
