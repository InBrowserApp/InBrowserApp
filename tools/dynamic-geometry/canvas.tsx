import {
  type CSSProperties,
  type ComponentPropsWithoutRef,
  type ReactNode,
  type RefObject,
} from "react"
import type { Geometry, Point, Shape } from "./core/model"
import { CartesianAxes } from "./axes"
import { Drawing } from "./drawing"
import { height, width, type View, type Viewport } from "./viewport"

type CanvasProps = Omit<ComponentPropsWithoutRef<"svg">, "cursor"> & {
  svgRef: RefObject<SVGSVGElement | null>
  label: string
  language: string
  view: View
  geometry: Map<number, Geometry>
  shapes: Shape[]
  fullscreen: boolean
  box: Viewport
  pixelScale: number
  selection: number[]
  showHidden: boolean
  grid: boolean
  cursor?: Point
  moving: boolean
  inspector?: ReactNode
}

export function GeometryCanvas({
  svgRef,
  label,
  language,
  view,
  geometry,
  shapes,
  fullscreen,
  box,
  pixelScale,
  selection,
  showHidden,
  grid,
  cursor,
  moving,
  inspector,
  ...events
}: CanvasProps) {
  const interval = view.scale < 16 ? 5 : view.scale > 100 ? 0.5 : 1
  const gridStep = view.scale * interval
  return (
    <div
      className={`flex min-h-52 flex-col ${fullscreen ? "flex-1" : ""} ${inspector ? "lg:grid lg:grid-cols-[minmax(0,1fr)_16rem]" : ""}`}
    >
      <svg
        {...events}
        ref={svgRef}
        role="application"
        aria-label={label}
        aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown Enter Space"
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The canvas supports keyboard construction.
        tabIndex={0}
        viewBox={`${box.x} ${box.y} ${box.width} ${box.height}`}
        className={`block min-h-52 w-full touch-none border-y bg-[#f8fafc] select-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring ${fullscreen ? "flex-1" : ""}`}
        style={
          {
            cursor: moving ? "grab" : "crosshair",
            "--geometry-selection":
              "drop-shadow(0 0 1px white) drop-shadow(0 0 2px #a44d08)",
          } as CSSProperties
        }
      >
        <rect {...box} fill="#f8fafc" />
        {grid && (
          <path
            d={gridPath(box, view, gridStep)}
            fill="none"
            stroke="#cbd5e1"
            strokeWidth={0.8}
            pointerEvents="none"
          />
        )}
        {shapes.some((shape) => shape.kind === "graph") && (
          <CartesianAxes
            view={view}
            box={box}
            interval={interval}
            language={language}
            pixelScale={pixelScale}
          />
        )}
        <Drawing
          geometry={geometry}
          shapes={shapes}
          selection={selection}
          showHidden={showHidden}
          view={view}
          box={box}
          language={language}
          pixelScale={pixelScale}
        />
        {cursor && (
          <circle
            data-cursor=""
            pointerEvents="none"
            cx={cursor.x}
            cy={cursor.y}
            r={9}
            fill="none"
            stroke="#0f172a"
            strokeWidth={2}
          />
        )}
      </svg>
      {inspector}
    </div>
  )
}

function gridPath(box: Viewport, view: View, step: number) {
  const xOrigin = width / 2 - view.x * view.scale
  const yOrigin = height / 2 - view.y * view.scale
  const right = box.x + box.width
  const bottom = box.y + box.height
  const lines: string[] = []
  const xStart = Math.ceil((box.x - xOrigin) / step)
  const xEnd = Math.floor((right - xOrigin) / step)
  const yStart = Math.ceil((box.y - yOrigin) / step)
  const yEnd = Math.floor((bottom - yOrigin) / step)
  for (let i = xStart; i <= xEnd; i++) {
    lines.push(`M${xOrigin + i * step} ${box.y} V${bottom}`)
  }
  for (let i = yStart; i <= yEnd; i++) {
    lines.push(`M${box.x} ${yOrigin + i * step} H${right}`)
  }
  return lines.join(" ")
}
