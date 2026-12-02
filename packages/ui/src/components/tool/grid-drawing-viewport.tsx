import { useRef, useState } from "react"
import type { KeyboardEvent, PointerEvent, ReactNode } from "react"

type Point = { x: number; y: number }
type Props = {
  width: number
  height: number
  label: string
  helpId: string
  cellSize: number
  sideGutter?: number
  surfaceClass: string
  zoom: number
  panning: boolean
  onPaint: (from: Point, to: Point, start: boolean) => void
  describeCell: (x: number, y: number) => ReactNode
  children: ReactNode
}

type Drag =
  | { id: number; kind: "paint"; point: Point }
  | { id: number; kind: "pan"; origin: Point; scroll: Point }

export function GridDrawingViewport({
  width,
  height,
  label,
  helpId,
  cellSize,
  sideGutter = 0,
  surfaceClass,
  zoom,
  panning,
  onPaint,
  describeCell,
  children,
}: Props) {
  const viewWidth = width + 2 * sideGutter
  const viewport = useRef<HTMLDivElement>(null)
  const pointer = useRef<Drag | null>(null)
  const [cursor, setCursor] = useState<Point>({ x: 0, y: 0 })
  const x = Math.min(cursor.x, width - 1)
  const y = Math.min(cursor.y, height - 1)
  const cursorPath = `M${x + 0.065} ${y + 0.065}h.87v.87h-.87z`

  function pointAt(event: PointerEvent<SVGSVGElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = Math.floor(
      ((event.clientX - rect.left) * viewWidth) / rect.width - sideGutter
    )
    const y = Math.floor(((event.clientY - rect.top) * height) / rect.height)
    return x >= 0 && x < width && y >= 0 && y < height ? { x, y } : null
  }

  function pointerDown(event: PointerEvent<SVGSVGElement>) {
    if (!event.isPrimary || event.button !== 0) return
    if (panning) {
      if (event.pointerType !== "mouse") return
      const scroller = viewport.current!
      event.currentTarget.setPointerCapture(event.pointerId)
      pointer.current = {
        id: event.pointerId,
        kind: "pan",
        origin: { x: event.clientX, y: event.clientY },
        scroll: { x: scroller.scrollLeft, y: scroller.scrollTop },
      }
      return
    }
    const point = pointAt(event)
    if (!point) return
    event.currentTarget.setPointerCapture(event.pointerId)
    pointer.current = { id: event.pointerId, kind: "paint", point }
    setCursor(point)
    onPaint(point, point, true)
  }

  function pointerMove(event: PointerEvent<SVGSVGElement>) {
    const drag = pointer.current
    if (drag?.id !== event.pointerId) return
    if (drag.kind === "pan") {
      const scroller = viewport.current!
      scroller.scrollLeft = drag.scroll.x + drag.origin.x - event.clientX
      scroller.scrollTop = drag.scroll.y + drag.origin.y - event.clientY
      return
    }
    const point = pointAt(event)
    if (!point || (point.x === drag.point.x && point.y === drag.point.y)) return
    onPaint(drag.point, point, false)
    pointer.current = { ...drag, point }
    setCursor(point)
  }

  function moveCursor(board: HTMLDivElement, next: Point) {
    setCursor(next)
    const scroller = viewport.current!
    const area = scroller.getBoundingClientRect()
    const chart = board.getBoundingClientRect()
    const cellX =
      chart.left + ((next.x + sideGutter + 0.5) * chart.width) / viewWidth
    const cellY = chart.top + ((next.y + 0.5) * chart.height) / height
    const inset = 12
    scroller.scrollLeft +=
      cellX - Math.max(area.left + inset, Math.min(area.right - inset, cellX))
    scroller.scrollTop +=
      cellY - Math.max(area.top + inset, Math.min(area.bottom - inset, cellY))
  }

  function keyDown(event: KeyboardEvent<HTMLDivElement>) {
    switch (event.key) {
      case "ArrowLeft":
        moveCursor(event.currentTarget, { x: Math.max(0, x - 1), y })
        break
      case "ArrowRight":
        moveCursor(event.currentTarget, { x: Math.min(width - 1, x + 1), y })
        break
      case "ArrowUp":
        moveCursor(event.currentTarget, { x, y: Math.max(0, y - 1) })
        break
      case "ArrowDown":
        moveCursor(event.currentTarget, { x, y: Math.min(height - 1, y + 1) })
        break
      case " ":
      case "Enter":
        onPaint({ x, y }, { x, y }, true)
        break
      default:
        return
    }
    event.preventDefault()
  }

  return (
    <div
      ref={viewport}
      className="max-h-[68vh] overflow-auto border-y bg-muted/60 p-[var(--grid-padding)] [--grid-padding:0.75rem] sm:[--grid-padding:1.5rem]"
      dir="ltr"
    >
      <div
        role="application"
        aria-label={label}
        aria-describedby={helpId}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The chart implements keyboard drawing.
        tabIndex={0}
        onKeyDown={keyDown}
        className="group/chart relative mx-auto shadow-sm outline-offset-4 focus-visible:outline-2"
        style={{
          width:
            zoom === 1
              ? `min(100%, ${viewWidth * cellSize}px, calc((68vh - 2 * var(--grid-padding) - 2px) * ${viewWidth / height}))`
              : `${zoom * 100}%`,
        }}
      >
        <svg
          aria-hidden="true"
          viewBox={`${-sideGutter} 0 ${viewWidth} ${height}`}
          className={`${surfaceClass} block w-full ring-1 ring-stone-400 ${
            panning
              ? "cursor-grab touch-auto active:cursor-grabbing"
              : "cursor-crosshair touch-none"
          }`}
          onPointerDown={pointerDown}
          onPointerMove={pointerMove}
          onLostPointerCapture={() => {
            pointer.current = null
          }}
        >
          {children}
          <g
            fill="none"
            className="invisible group-focus-visible/chart:visible"
          >
            <path d={cursorPath} stroke="#fff" strokeWidth=".125" />
            <path d={cursorPath} stroke="#271f18" strokeWidth=".065" />
          </g>
        </svg>
        <span aria-live="polite" aria-atomic="true" className="sr-only">
          {describeCell(x, y)}
        </span>
      </div>
    </div>
  )
}
