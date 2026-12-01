import {
  useEffect,
  useId,
  useState,
  type ComponentPropsWithoutRef,
  type RefObject,
} from "react"
import type { Geometry, Point } from "./core/model"
import { lineBounds } from "./core/model"
import { download } from "./document"

export type View = { x: number; y: number; scale: number }
export const initialView: View = { x: 0, y: 0, scale: 35 }
export const width = 800
export const height = 490

function ShapeGraphic({
  geometry,
  selected,
  view,
  id,
  language,
  pixelScale,
}: {
  geometry: Geometry
  selected: boolean
  view: View
  id: number
  language: string
  pixelScale: number
}) {
  const color = selected ? "var(--geometry-selection, #a44d08)" : "#2563eb"
  const place = ({ x, y }: Point) => ({
    x: width / 2 + (x - view.x) * view.scale,
    y: height / 2 + (y - view.y) * view.scale,
  })
  const stroke = { stroke: color, strokeWidth: Math.max(2.4, 1.5 / pixelScale) }
  switch (geometry.type) {
    case "point": {
      const position = place(geometry.position)
      return (
        <g data-id={id}>
          <circle
            data-hit=""
            cx={position.x}
            cy={position.y}
            r={6}
            fill="transparent"
            stroke="transparent"
            strokeWidth={18}
            vectorEffect="non-scaling-stroke"
          />
          <circle
            cx={position.x}
            cy={position.y}
            r={Math.max(5, 4 / pixelScale) + (selected ? 1.5 : 0)}
            fill={color}
            stroke="white"
            strokeWidth={1.4}
          />
        </g>
      )
    }
    case "line": {
      const edge = lineBounds(geometry, {
        left: view.x - width / 2 / view.scale,
        right: view.x + width / 2 / view.scale,
        top: view.y - height / 2 / view.scale,
        bottom: view.y + height / 2 / view.scale,
      })
      if (!edge) return null
      const a = place(edge[0])
      const b = place(edge[1])
      return (
        <g data-id={id}>
          <line
            data-hit=""
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke="transparent"
            strokeWidth={14}
            vectorEffect="non-scaling-stroke"
          />
          <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} {...stroke} />
        </g>
      )
    }
    case "circle": {
      const { x, y } = place(geometry.center)
      const r = geometry.radius * view.scale
      return (
        <g data-id={id}>
          <circle
            data-hit=""
            cx={x}
            cy={y}
            r={r}
            stroke="transparent"
            strokeWidth={14}
            vectorEffect="non-scaling-stroke"
            fill="none"
          />
          <circle cx={x} cy={y} r={r} fill="none" {...stroke} />
        </g>
      )
    }
    case "polygon": {
      const points = geometry.vertices
        .map(place)
        .map(({ x, y }) => `${x},${y}`)
        .join(" ")
      return (
        <polygon
          data-id={id}
          points={points}
          fill={color}
          fillOpacity={0.1}
          {...stroke}
        />
      )
    }
    case "measure": {
      const { x, y } = place(geometry.position)
      const size = Math.max(16, 13 / pixelScale)
      return (
        <text
          data-id={id}
          x={x + size * 0.65}
          y={y - size * 0.65}
          fill={color}
          stroke="#f8fafc"
          strokeWidth={3}
          paintOrder="stroke"
          fontSize={size}
          fontFamily="sans-serif"
        >
          {new Intl.NumberFormat(language, { maximumFractionDigits: 2 }).format(
            geometry.value
          )}
          {geometry.unit}
        </text>
      )
    }
  }
}

type CanvasProps = Omit<ComponentPropsWithoutRef<"svg">, "cursor"> & {
  svgRef: RefObject<SVGSVGElement | null>
  label: string
  language: string
  view: View
  geometry: Map<number, Geometry>
  selection: number[]
  grid: boolean
  cursor?: Point
  moving: boolean
}

export function GeometryCanvas({
  svgRef,
  label,
  language,
  view,
  geometry,
  selection,
  grid,
  cursor,
  moving,
  ...events
}: CanvasProps) {
  const gridId = useId()
  const [pixelScale, setPixelScale] = useState(1)
  useEffect(() => {
    const element = svgRef.current!
    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return
      const { width: w, height: h } = entry.contentRect
      if (w && h) setPixelScale(Math.min(w / width, h / height))
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [svgRef])
  const gridStep =
    view.scale * (view.scale < 16 ? 5 : view.scale > 100 ? 0.5 : 1)
  const ordered = [...geometry].sort(
    ([, a], [, b]) => Number(a.type === "point") - Number(b.type === "point")
  )
  return (
    <svg
      {...events}
      ref={svgRef}
      role="application"
      aria-label={label}
      aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown Enter Space"
      // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The canvas supports keyboard construction.
      tabIndex={0}
      viewBox={`0 0 ${width} ${height}`}
      className="block min-h-52 w-full touch-none border-y bg-[#f8fafc] select-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
      style={{ cursor: moving ? "grab" : "crosshair" }}
    >
      <defs>
        <pattern
          id={gridId}
          x={width / 2 - view.x * view.scale}
          y={height / 2 - view.y * view.scale}
          width={gridStep}
          height={gridStep}
          patternUnits="userSpaceOnUse"
        >
          <path
            d={`M ${gridStep} 0 H 0 V ${gridStep}`}
            fill="none"
            stroke="#cbd5e1"
            strokeWidth="0.8"
          />
        </pattern>
      </defs>
      <rect width={width} height={height} fill="#f8fafc" />
      {grid && <rect width={width} height={height} fill={`url(#${gridId})`} />}
      {ordered.map(([id, item]) => (
        <ShapeGraphic
          key={id}
          id={id}
          geometry={item}
          selected={selection.includes(id)}
          view={view}
          language={language}
          pixelScale={pixelScale}
        />
      ))}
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
  )
}

export function exportSvg(svg: SVGSVGElement | null) {
  if (!svg) return
  const copy = svg.cloneNode(true) as SVGSVGElement
  copy.setAttribute("xmlns", "http://www.w3.org/2000/svg")
  copy.setAttribute("width", String(width))
  copy.setAttribute("height", String(height))
  copy
    .querySelectorAll("[data-hit], [data-cursor]")
    .forEach((hit) => hit.remove())
  copy.style.setProperty("--geometry-selection", "#2563eb")
  download("geometry.svg", copy.outerHTML, "image/svg+xml")
}
