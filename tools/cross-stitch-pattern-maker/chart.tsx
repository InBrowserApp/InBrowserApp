import { useRef, useState } from "react"
import type { KeyboardEvent, PointerEvent } from "react"
import { SYMBOLS, type Pattern, type Point } from "./pattern"
import type { Messages } from "./messages"

type ChartProps = {
  pattern: Pattern
  messages: Messages
  numbers: Intl.NumberFormat
  symbols: boolean
  zoom: number
  onPaint: (from: Point, to: Point, start: boolean) => void
}

export function gridPath(width: number, height: number, major = false) {
  const step = major ? 10 : 1
  const lines: string[] = []
  for (let x = step; x < width; x += step) lines.push(`M${x} 0v${height}`)
  for (let y = step; y < height; y += step) lines.push(`M0 ${y}h${width}`)
  return lines.join("")
}

export function Chart({
  pattern,
  messages,
  numbers,
  symbols,
  zoom,
  onPaint,
}: ChartProps) {
  const { width, height, palette, cells } = pattern
  const pointer = useRef<{ id: number; point: Point } | null>(null)
  const [cursor, setCursor] = useState<Point>({ x: 0, y: 0 })
  const x = Math.min(cursor.x, width - 1)
  const y = Math.min(cursor.y, height - 1)
  const strokes = palette.map(() => "")
  const marks = symbols
    ? cells.map((thread, index) =>
        thread ? (
          <text
            key={index}
            x={(index % width) + 0.5}
            y={Math.floor(index / width) + 0.53}
            dominantBaseline="central"
          >
            {SYMBOLS[thread - 1]}
          </text>
        ) : null
      )
    : null
  if (!symbols) {
    cells.forEach((thread, index) => {
      if (thread === 0) return
      const cx = index % width
      const cy = Math.floor(index / width)
      strokes[thread - 1] +=
        `M${cx + 0.19} ${cy + 0.19}l.62 .62m0 -.62l-.62 .62`
    })
  }

  function pointAt(event: PointerEvent<SVGSVGElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = Math.floor(((event.clientX - rect.left) * width) / rect.width)
    const y = Math.floor(((event.clientY - rect.top) * height) / rect.height)
    return x >= 0 && x < width && y >= 0 && y < height ? { x, y } : null
  }

  function pointerDown(event: PointerEvent<SVGSVGElement>) {
    if (!event.isPrimary || event.button !== 0) return
    const point = pointAt(event)
    if (!point) return
    event.currentTarget.setPointerCapture(event.pointerId)
    pointer.current = { id: event.pointerId, point }
    setCursor(point)
    onPaint(point, point, true)
  }

  function pointerMove(event: PointerEvent<SVGSVGElement>) {
    const drag = pointer.current
    if (drag?.id !== event.pointerId) return
    const point = pointAt(event)
    if (!point || (point.x === drag.point.x && point.y === drag.point.y)) return
    onPaint(drag.point, point, false)
    pointer.current = { id: drag.id, point }
    setCursor(point)
  }

  function keyDown(event: KeyboardEvent<HTMLDivElement>) {
    switch (event.key) {
      case "ArrowLeft":
        setCursor({ x: Math.max(0, x - 1), y })
        break
      case "ArrowRight":
        setCursor({ x: Math.min(width - 1, x + 1), y })
        break
      case "ArrowUp":
        setCursor({ x, y: Math.max(0, y - 1) })
        break
      case "ArrowDown":
        setCursor({ x, y: Math.min(height - 1, y + 1) })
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
      className="max-h-[68vh] overflow-auto border-y bg-muted/60 p-3 sm:p-6"
      dir="ltr"
    >
      <div
        role="application"
        aria-label={messages.chart}
        aria-describedby="cross-stitch-chart-help"
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The chart implements keyboard drawing.
        tabIndex={0}
        onKeyDown={keyDown}
        className="group/chart relative mx-auto shadow-sm outline-offset-4 focus-visible:outline-2"
        style={{
          width: zoom === 1 ? `min(100%, ${width * 25}px)` : `${zoom * 100}%`,
        }}
      >
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${width} ${height}`}
          className="block w-full cursor-crosshair touch-none bg-[#faf4e8] ring-1 ring-stone-400"
          onPointerDown={pointerDown}
          onPointerMove={pointerMove}
          onLostPointerCapture={() => {
            pointer.current = null
          }}
        >
          <path
            d={gridPath(width, height)}
            stroke="#d1c7b6"
            strokeWidth="0.045"
          />
          <path
            d={gridPath(width, height, true)}
            stroke="#9f8e77"
            strokeWidth="0.08"
          />
          {symbols ? (
            <g
              fill="#271f18"
              fontSize=".69"
              fontWeight="600"
              textAnchor="middle"
            >
              {marks}
            </g>
          ) : (
            <g fill="none" strokeLinecap="round">
              {strokes.map(
                (d, index) =>
                  d && (
                    <g key={index}>
                      <path
                        d={d}
                        stroke="#575042"
                        strokeOpacity=".48"
                        strokeWidth=".215"
                      />
                      <path
                        d={d}
                        stroke={palette[index]!.hex}
                        strokeWidth=".15"
                      />
                    </g>
                  )
              )}
            </g>
          )}
          <rect
            x={x + 0.045}
            y={y + 0.045}
            width=".91"
            height=".91"
            fill="none"
            stroke="#271f18"
            strokeWidth=".09"
            className="invisible group-focus-visible/chart:visible"
          />
        </svg>
        <span aria-live="polite" className="sr-only">
          {messages.position
            .replace("{column}", numbers.format(x + 1))
            .replace("{row}", numbers.format(y + 1))}
        </span>
      </div>
    </div>
  )
}
