import type { PointerEvent } from "react"
import { position, standard, angleAt } from "./core/ucir"
export const blue = "text-blue-700 dark:text-blue-400"
export const orange = "text-orange-700 dark:text-orange-400"
const markers = standard.slice(0, -1).map((a) => ({ a, ...position(a) }))
export function Diagram({
  angle,
  setAngle,
  label,
}: {
  angle: number
  setAngle: (a: number) => void
  label: string
}) {
  const { x, y } = position(angle)
  const X = x * 145,
    Y = -y * 145
  function move(e: PointerEvent<SVGSVGElement>) {
    const box = e.currentTarget.getBoundingClientRect()
    const a = angleAt(
      ((e.clientX - box.left) * 400) / box.width - 200,
      200 - ((e.clientY - box.top) * 400) / box.height
    )
    if (a !== null) setAngle(a)
  }
  return (
    <svg
      viewBox="-200 -200 400 400"
      role="img"
      aria-label={label}
      className="mx-auto w-full max-w-[27rem] cursor-crosshair touch-none text-foreground select-none"
      direction="ltr"
      onPointerDown={(e) => {
        if (e.button !== 0 || !e.isPrimary) return
        e.currentTarget.setPointerCapture(e.pointerId)
        const tick = (e.target as Element).closest("[data-degree]")
        if (tick) setAngle(Number(tick.getAttribute("data-degree")))
        else move(e)
      }}
      onPointerMove={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) move(e)
      }}
    >
      <circle r="145" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M-153 0H153 M0 -153V153"
        stroke="currentColor"
        strokeOpacity=".55"
      />
      <g fontSize="16" textAnchor="middle" fill="currentColor">
        {markers.map((p) => {
          const a = p.a
          const degree = a === 0 && angle === 360 ? 360 : a
          const active = a === angle % 360
          return (
            <g key={a} data-degree={degree}>
              <circle
                cx={175 * p.x}
                cy={-175 * p.y}
                r="20"
                fill="transparent"
              />
              <circle cx={145 * p.x} cy={-145 * p.y} r="3" />
              <text
                x={175 * p.x}
                y={-175 * p.y + 5}
                fontWeight={active ? 700 : 400}
              >
                {degree}°
              </text>
            </g>
          )
        })}
      </g>
      {angle === 360 ? (
        <circle
          r="32"
          fill="currentColor"
          fillOpacity=".07"
          stroke="currentColor"
        />
      ) : (
        angle > 0 && (
          <path
            d={`M0 0 H32 A32 32 0 ${angle > 180 ? 1 : 0} 0 ${x * 32} ${-y * 32}Z`}
            fill="currentColor"
            fillOpacity=".07"
            stroke="currentColor"
          />
        )
      )}
      <path
        d={`M0 ${Y} H${X}`}
        stroke="currentColor"
        strokeDasharray="4 4"
        opacity=".6"
      />
      <line x2={X} y2={Y} stroke="currentColor" strokeWidth="2.5" />
      <line x2={X} stroke="currentColor" strokeWidth="4" className={blue} />
      <line
        x1={X}
        x2={X}
        y2={Y}
        stroke="currentColor"
        strokeWidth="4"
        className={orange}
      />
      <circle r="4" fill="currentColor" />
      <circle
        cx={X}
        cy={Y}
        r="8"
        fill="currentColor"
        strokeWidth="2"
        className="stroke-background"
      />
    </svg>
  )
}
