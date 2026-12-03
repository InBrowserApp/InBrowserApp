import { useEffect, useId, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { ScanLine, ZoomIn, ZoomOut } from "@workspace/ui/icons"
import type { Point } from "@workspace/ui/lib/planar-measurement"
import type { PointerEvent, ReactNode, Ref } from "react"

const initialView = { x: 0, y: 0, zoom: 1 }
const arrows: Partial<Record<string, Point>> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
}

export function MeasurementViewport({
  viewBox,
  labels: m,
  artwork,
  overlay,
  closed = false,
  points,
  previewRef,
  onPoint,
}: {
  viewBox: readonly [number, number, number, number]
  labels: {
    zoomOut: string
    zoomIn: string
    fit: string
    preview: string
    keyboardHint: string
  }
  artwork: ReactNode
  overlay?: ReactNode
  closed?: boolean
  points: Point[]
  previewRef?: Ref<SVGSVGElement>
  onPoint: (point: Point, scale: number) => void
}) {
  const [view, setView] = useState(initialView)
  const fit = useRef<HTMLButtonElement>(null)
  const keyboard = useId()
  const drag = useRef<{
    id: number
    pointerX: number
    pointerY: number
    x: number
    y: number
    scale: number
    moved: boolean
  }>(null)
  const [drawingX, drawingY, drawingWidth, drawingHeight] = viewBox
  const width = drawingWidth / view.zoom
  const height = drawingHeight / view.zoom
  const x = drawingX + (drawingWidth - width) / 2 + view.x
  const y = drawingY + (drawingHeight - height) / 2 + view.y
  const center: Point = [x + width / 2, y + height / 2]
  const marker = Math.max(width, height) * 0.008

  useEffect(() => {
    if (document.activeElement === document.body)
      fit.current?.focus({ preventScroll: true })
  }, [])

  function zoom(factor: number) {
    setView((previous) => ({
      ...previous,
      zoom: Math.max(0.5, Math.min(64, previous.zoom * factor)),
    }))
  }

  function start(event: PointerEvent<SVGSVGElement>) {
    if (event.button !== 0 || drag.current) return
    const matrix = event.currentTarget.getScreenCTM()
    if (!matrix) return
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = {
      id: event.pointerId,
      pointerX: event.clientX,
      pointerY: event.clientY,
      x: view.x,
      y: view.y,
      scale: matrix.a,
      moved: false,
    }
  }

  function move(event: PointerEvent<SVGSVGElement>) {
    const start = drag.current
    if (start?.id !== event.pointerId) return
    const dx = event.clientX - start.pointerX
    const dy = event.clientY - start.pointerY
    if (!start.moved && Math.hypot(dx, dy) < 5) return
    start.moved = true
    setView((previous) => ({
      ...previous,
      x: start.x - dx / start.scale,
      y: start.y - dy / start.scale,
    }))
  }

  function end(event: PointerEvent<SVGSVGElement>) {
    const start = drag.current
    if (start?.id !== event.pointerId) return
    drag.current = null
    if (start.moved) return
    const matrix = event.currentTarget.getScreenCTM()
    if (!matrix) return
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(
      matrix.inverse()
    )
    onPoint([point.x, point.y], matrix.a)
  }

  const path = points
    .map(([px, py], index) => `${index ? "L" : "M"}${px} ${py}`)
    .join("")

  return (
    <div className="min-w-0 overflow-hidden rounded-xl border">
      <div className="flex flex-wrap items-center justify-end gap-1 border-b p-2">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="size-11"
          aria-label={m.zoomOut}
          aria-disabled={view.zoom === 0.5}
          onClick={() => zoom(0.5)}
        >
          <ZoomOut aria-hidden="true" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="size-11"
          aria-label={m.zoomIn}
          aria-disabled={view.zoom === 64}
          onClick={() => zoom(2)}
        >
          <ZoomIn aria-hidden="true" />
        </Button>
        <Button
          ref={fit}
          type="button"
          variant="ghost"
          className="min-h-11"
          onClick={() => setView(initialView)}
        >
          <ScanLine data-icon="inline-start" aria-hidden="true" />
          {m.fit}
        </Button>
      </div>
      <svg
        ref={previewRef}
        role="region"
        aria-label={m.preview}
        aria-describedby={keyboard}
        aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown Enter"
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The drawing supports keyboard movement and point picking.
        tabIndex={0}
        viewBox={`${x} ${y} ${width} ${height}`}
        className="group block h-72 w-full cursor-crosshair touch-none bg-white group-data-[focus]/viewport:h-[max(300px,calc(100dvh-12rem))] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring active:cursor-grabbing sm:h-[26rem]"
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={end}
        onLostPointerCapture={(event) => {
          if (drag.current?.id === event.pointerId) drag.current = null
        }}
        onKeyDown={(event) => {
          const direction = arrows[event.key]
          if (!direction && event.key !== "Enter") return
          event.preventDefault()
          const scale = event.currentTarget.getScreenCTM()?.a ?? 1
          if (!direction) {
            onPoint(center, scale)
            return
          }
          const [dx, dy] = direction
          const step = 8 / scale
          setView((previous) => ({
            ...previous,
            x: previous.x + dx * (event.shiftKey ? width * 0.08 : step),
            y: previous.y + dy * (event.shiftKey ? height * 0.08 : step),
          }))
        }}
      >
        {artwork}
        {overlay}
        <path
          d={closed ? path + "Z" : path}
          fill={closed ? "#2563eb" : "none"}
          fillOpacity="0.15"
          stroke="#2563eb"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
        {points.map(([px, py], index) => (
          <circle
            key={index}
            cx={px}
            cy={py}
            r={marker}
            fill="#2563eb"
            stroke="white"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        <path
          d={`M${center[0] - marker * 2} ${center[1]}h${marker * 4}M${center[0]} ${center[1] - marker * 2}v${marker * 4}`}
          className="hidden group-focus-visible:block"
          fill="none"
          stroke="#1d4ed8"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <span className="sr-only" id={keyboard}>
        {m.keyboardHint}
      </span>
    </div>
  )
}
