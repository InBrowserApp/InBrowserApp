import { useId, useRef } from "react"

import type { Lattice, Site } from "./core/lattice"
import { projectLattice, viewHeight, viewWidth, type View } from "./core/scene"

export const siteColors = {
  corner: { light: "#d0e5fb", color: "#478de0", dark: "#245c9f", radius: 15 },
  face: { light: "#c4faed", color: "#31b9a5", dark: "#086c63", radius: 15 },
  inner: { light: "#fff0c9", color: "#efa94b", dark: "#a25811", radius: 15 },
  sodium: { light: "#ffe2b7", color: "#f29b50", dark: "#b04f17", radius: 11 },
  chloride: { light: "#e6e0ff", color: "#9c86e6", dark: "#574196", radius: 17 },
} satisfies Record<
  Site,
  { light: string; color: string; dark: string; radius: number }
>

export function Viewport({
  lattice,
  view,
  showEdges,
  showNeighbors,
  label,
  onTurn,
}: {
  lattice: Lattice
  view: View
  showEdges: boolean
  showNeighbors: boolean
  label: string
  onTurn: (yaw: number, pitch: number) => void
}) {
  const id = useId()
  const drag = useRef<{ pointer: number; x: number; y: number } | null>(null)
  const scene = projectLattice(lattice, view)
  const sphereScale = view.zoom / 100 / lattice.extent

  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`0 0 ${viewWidth} ${viewHeight}`}
      className="block h-65 w-full cursor-grab touch-none select-none active:cursor-grabbing sm:h-96"
      onPointerDown={(event) => {
        if (event.button !== 0 || drag.current) return
        event.currentTarget.setPointerCapture(event.pointerId)
        drag.current = {
          pointer: event.pointerId,
          x: event.clientX,
          y: event.clientY,
        }
      }}
      onPointerMove={(event) => {
        const last = drag.current
        if (last?.pointer !== event.pointerId) return
        onTurn((last.x - event.clientX) / 120, (event.clientY - last.y) / 120)
        drag.current = {
          pointer: last.pointer,
          x: event.clientX,
          y: event.clientY,
        }
      }}
      onLostPointerCapture={(event) => {
        if (drag.current?.pointer === event.pointerId) drag.current = null
      }}
    >
      <defs>
        {Object.entries(siteColors).map(([site, { light, color, dark }]) => (
          <radialGradient
            key={site}
            id={`${id}-${site}`}
            cx="32%"
            cy="26%"
            r="74%"
          >
            <stop offset="0%" stopColor={light} />
            <stop offset="42%" stopColor={color} />
            <stop offset="100%" stopColor={dark} />
          </radialGradient>
        ))}
      </defs>
      {showEdges && (
        <g
          data-cell-edges
          className="stroke-muted-foreground/70"
          strokeWidth="1.25"
        >
          {scene.lines.map(([start, end], index) => (
            <line
              key={index}
              x1={start.x}
              y1={start.y}
              x2={end.x}
              y2={end.y}
              strokeDasharray={start.depth + end.depth < 0 ? "4 4" : undefined}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </g>
      )}
      {showNeighbors && (
        <g
          data-neighbors
          className="stroke-sky-700/55 dark:stroke-sky-300/55"
          strokeWidth="1.5"
          strokeLinecap="round"
        >
          {scene.neighbors.map(([start, end]) => (
            <line
              key={`${start.index}-${end.index}`}
              x1={start.x}
              y1={start.y}
              x2={end.x}
              y2={end.y}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </g>
      )}
      {scene.atoms.map(({ index, x, y, site }) => (
        <circle
          key={index}
          data-site={site}
          cx={x}
          cy={y}
          r={siteColors[site].radius * sphereScale}
          fill={`url(#${id}-${site})`}
          stroke={siteColors[site].dark}
          strokeWidth="0.75"
        />
      ))}
    </svg>
  )
}
