import { useState, type PointerEvent } from "react"

import type { Messages } from "./client"

export function CurvePlot({
  points,
  messages: m,
  onMove,
}: Readonly<{
  points: number[]
  messages: Messages
  onMove: (index: number, x: string, y: string) => void
}>) {
  const [x1, y1, x2, y2] = points
  // Freeze the axes until release so moving horizontally cannot change Y.
  const [dragBounds, setDragBounds] = useState<{
    top: number
    bottom: number
  }>()
  const { top, bottom } = dragBounds ?? {
    top: Math.max(1.6, y1 || 0, y2 || 0),
    bottom: Math.min(-0.6, y1 || 0, y2 || 0),
  }
  const x = (value: number) => 32 + value * 300
  const y = (value: number) => 20 + ((top - value) / (top - bottom)) * 280

  function move(event: PointerEvent<SVGCircleElement>, index: number) {
    const handle = event.currentTarget
    if (!handle.hasPointerCapture(event.pointerId)) return
    const screen = new DOMPoint(event.clientX, event.clientY)
    const point = screen.matrixTransform(handle.getScreenCTM()!.inverse())
    const fraction = (v: number) => Math.max(0, Math.min(1, v))
    onMove(
      index,
      String(+fraction((point.x - 32) / 300).toFixed(3)),
      String(
        +(top - fraction((point.y - 20) / 280) * (top - bottom)).toFixed(3)
      )
    )
  }

  return (
    <svg
      viewBox="0 0 360 334"
      role="img"
      aria-label={m.curve}
      className="mx-auto w-full max-w-[28rem] touch-none select-none"
      direction="ltr"
    >
      <rect
        x={x(0)}
        y={y(1)}
        width="300"
        height={y(0) - y(1)}
        rx="3"
        className="fill-muted/70"
      />
      {[0, 0.25, 0.5, 0.75, 1].map((t) => (
        <path
          key={t}
          d={`M${x(t)} 20 V300 M32 ${y(t)} H332`}
          className="stroke-border"
        />
      ))}
      <g className="fill-muted-foreground text-xs">
        <text x="32" y="14">
          {m.progress}
        </text>
        <text x="182" y="326" textAnchor="middle">
          {m.time}
        </text>
        {[0, 1].map((t) => (
          <g key={t}>
            <text x={x(t)} y="319" textAnchor="middle">
              {t}
            </text>
            <text x="20" y={y(t) + 4} textAnchor="end">
              {t}
            </text>
          </g>
        ))}
      </g>
      <path
        d={`M32 ${y(0)} L332 ${y(1)}`}
        strokeDasharray="4 5"
        className="stroke-muted-foreground/60"
      />
      {points.every(Number.isFinite) && (
        <>
          <path
            d={`M32 ${y(0)} C${x(x1!)} ${y(y1!)} ${x(x2!)} ${y(y2!)} 332 ${y(1)}`}
            fill="none"
            strokeWidth="3"
            className="stroke-foreground"
          />
          {[0, 2].map((i) => {
            const cx = x(points[i]!)
            const cy = y(points[i + 1]!)
            return (
              <g
                key={i}
                className={
                  i === 0
                    ? "text-blue-600 dark:text-blue-400"
                    : "text-orange-600 dark:text-orange-400"
                }
              >
                <line
                  x1={x(i / 2)}
                  y1={y(i / 2)}
                  x2={cx}
                  y2={cy}
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <circle
                  cx={x(i / 2)}
                  cy={y(i / 2)}
                  r="4"
                  className="fill-foreground"
                />
                <circle cx={cx} cy={cy} r="10" fill="currentColor" />
                <text
                  x={cx}
                  y={cy + 4}
                  textAnchor="middle"
                  className="fill-white text-xs font-semibold dark:fill-black"
                >
                  {i / 2 + 1}
                </text>
                <circle
                  cx={cx}
                  cy={cy}
                  r="19"
                  fill="transparent"
                  className="cursor-grab active:cursor-grabbing"
                  onPointerDown={(event) => {
                    event.currentTarget.setPointerCapture(event.pointerId)
                    setDragBounds({ top, bottom })
                  }}
                  onLostPointerCapture={() => setDragBounds(undefined)}
                  onPointerMove={(event) => move(event, i)}
                />
              </g>
            )
          })}
        </>
      )}
    </svg>
  )
}
