import { useMemo } from "react"
import { annotationLines } from "./annotations"
import {
  lineBounds,
  pointOnCurve,
  type Geometry,
  type Point,
  type Shape,
} from "./core/model"
import { samplePath, svgPath } from "./sampled-paths"
import { height, width, viewBounds, type View, type Viewport } from "./viewport"

export const defaultColor = "#2563eb"

function place({ x, y }: Point, view: View): Point {
  return {
    x: width / 2 + (x - view.x) * view.scale,
    y: height / 2 + (y - view.y) * view.scale,
  }
}

function ShapeGraphic({
  geometry,
  view,
  box,
  language,
  pixelScale,
  color = defaultColor,
  label,
  path,
}: {
  geometry: Geometry
  view: View
  box: Viewport
  language: string
  pixelScale: number
  color?: string
  label?: string
  path?: string
}) {
  const at = (point: Point) => place(point, view)
  const stroke = { stroke: color, strokeWidth: Math.max(2.4, 1.5 / pixelScale) }
  switch (geometry.type) {
    case "point": {
      const position = at(geometry.position)
      const red = Number.parseInt(color.slice(1, 3), 16)
      const green = Number.parseInt(color.slice(3, 5), 16)
      const blue = Number.parseInt(color.slice(5, 7), 16)
      const outline =
        red * 0.299 + green * 0.587 + blue * 0.114 > 195 ? "#475569" : "white"
      return (
        <>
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
            r={Math.max(5, 4 / pixelScale)}
            fill={color}
            stroke={outline}
            strokeWidth={Math.max(1.4, 0.8 / pixelScale)}
          />
          {label && (
            <text
              x={position.x + 9 / pixelScale}
              y={position.y - 7 / pixelScale}
              fill={outline === "white" ? color : outline}
              fontSize={Math.max(15, 12 / pixelScale)}
              fontFamily="sans-serif"
            >
              {label}
            </text>
          )}
        </>
      )
    }
    case "line": {
      const edge = lineBounds(geometry, viewBounds(view, box))
      if (!edge) return null
      const a = at(edge[0])
      const b = at(edge[1])
      return (
        <>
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
        </>
      )
    }
    case "circle": {
      const { x, y } = at(geometry.center)
      const r = geometry.radius * view.scale
      return (
        <>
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
        </>
      )
    }
    case "arc": {
      const start = at(pointOnCurve(geometry, 0))
      const end = at(pointOnCurve(geometry, 1))
      const radius = geometry.radius * view.scale
      const flags = `${Number(Math.abs(geometry.sweep) > Math.PI)} ${Number(geometry.sweep > 0)}`
      const d = `M ${start.x} ${start.y} A ${radius} ${radius} 0 ${flags} ${end.x} ${end.y}`
      return (
        <>
          <path
            data-hit=""
            d={d}
            fill="none"
            stroke="transparent"
            strokeWidth={14}
            vectorEffect="non-scaling-stroke"
          />
          <path d={d} fill="none" {...stroke} />
        </>
      )
    }
    case "polygon": {
      const points = geometry.vertices
        .map(at)
        .map(({ x, y }) => `${x},${y}`)
        .join(" ")
      return (
        <polygon points={points} fill={color} fillOpacity={0.1} {...stroke} />
      )
    }
    case "graph":
    case "locus":
      return path ? (
        <>
          <path
            data-hit=""
            d={path}
            fill="none"
            stroke="transparent"
            strokeWidth={14}
            vectorEffect="non-scaling-stroke"
          />
          <path
            d={path}
            fill="none"
            strokeDasharray={geometry.type === "locus" ? "5 3" : undefined}
            {...stroke}
          />
        </>
      ) : null
    case "annotation": {
      const { x, y } = at(geometry.position)
      const lines = annotationLines(geometry.parts, language)
      const size = Math.max(12, geometry.fontSize * view.scale)
      return (
        <text x={x} y={y} fill={color} fontFamily="sans-serif" fontSize={size}>
          {lines.map((line, index) => (
            <tspan key={index} x={x} dy={index ? size * 1.35 : 0}>
              {line || "\u00a0"}
            </tspan>
          ))}
        </text>
      )
    }
    case "measure": {
      const { x, y } = at(geometry.position)
      const size = Math.max(16, 13 / pixelScale)
      return (
        <text
          x={x + size * 0.65}
          y={y - size * 0.65}
          fill={color}
          stroke="#f8fafc"
          strokeWidth={3}
          paintOrder="stroke"
          fontSize={size}
          fontFamily="sans-serif"
        >
          {label && `${label} = `}
          {new Intl.NumberFormat(language, { maximumFractionDigits: 2 }).format(
            geometry.value
          )}
          {geometry.unit}
        </text>
      )
    }
  }
}

export function Drawing({
  geometry,
  shapes,
  selection,
  showHidden,
  view,
  box,
  language,
  pixelScale,
}: {
  geometry: Map<number, Geometry>
  shapes: Shape[]
  selection: number[]
  showHidden: boolean
  view: View
  box: Viewport
  language: string
  pixelScale: number
}) {
  const paths = useMemo(() => {
    const bounds = viewBounds(view, box)
    return new Map(
      shapes
        .filter((shape) => shape.kind === "graph" || shape.kind === "locus")
        .map((shape) => {
          const points = samplePath(shape, shapes, geometry, bounds)
          return [
            shape.id,
            svgPath(
              points.map((point) => point && place(point, view)),
              box.width,
              box.height
            ),
          ]
        })
    )
  }, [shapes, geometry, view, box])
  const styles = new Map(shapes.map((shape) => [shape.id, shape]))
  const ordered = [...geometry]
    .filter(([id]) => showHidden || !styles.get(id)?.hidden)
    .sort(
      ([, a], [, b]) => Number(a.type === "point") - Number(b.type === "point")
    )
  return (
    <>
      {ordered.map(([id, item]) => (
        <g
          key={id}
          data-id={id}
          opacity={styles.get(id)?.hidden ? 0.45 : undefined}
          style={
            selection.includes(id)
              ? { filter: "var(--geometry-selection, none)" }
              : undefined
          }
        >
          <ShapeGraphic
            geometry={item}
            view={view}
            box={box}
            language={language}
            pixelScale={pixelScale}
            color={styles.get(id)?.color}
            label={styles.get(id)?.label}
            path={paths.get(id)}
          />
        </g>
      ))}
    </>
  )
}
