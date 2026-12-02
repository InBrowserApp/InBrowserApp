import type { Ref } from "react"

import { bondPadding, type Atom, type Graph, type Point } from "./core/graph"

function bondEnds(a: Atom, b: Atom) {
  const dx = b.x - a.x
  const dy = b.y - a.y
  const length = Math.hypot(dx, dy)
  const x = dx / length
  const y = dy / length
  const from = bondPadding(a, length)
  const to = bondPadding(b, length)
  return {
    x1: a.x + x * from,
    y1: a.y + y * from,
    x2: b.x - x * to,
    y2: b.y - y * to,
    dx: -y,
    dy: x,
  }
}

export function Drawing({
  graph,
  drawingRef,
}: {
  graph: Graph
  drawingRef: Ref<SVGGElement>
}) {
  return (
    <g ref={drawingRef}>
      <g stroke="currentColor" strokeWidth={3} strokeLinecap="round">
        {graph.bonds.map(({ from, to, order }) => {
          const { x1, y1, x2, y2, dx, dy } = bondEnds(
            graph.atoms[from]!,
            graph.atoms[to]!
          )
          return (
            <g key={`${from}-${to}`}>
              {Array.from({ length: order }, (_, index) => {
                const offset = (index - (order - 1) / 2) * 8
                return (
                  <line
                    key={index}
                    x1={x1 + dx * offset}
                    y1={y1 + dy * offset}
                    x2={x2 + dx * offset}
                    y2={y2 + dy * offset}
                  />
                )
              })}
            </g>
          )
        })}
      </g>
      <g
        textAnchor="middle"
        dominantBaseline="central"
        fill="currentColor"
        fontFamily="system-ui, sans-serif"
        fontSize={27}
        fontWeight={650}
      >
        {graph.atoms.map(({ x, y, element }, index) => (
          <text key={index} x={x} y={y} direction="ltr">
            {element}
          </text>
        ))}
      </g>
    </g>
  )
}

export function Endpoint({ point }: { point: Point }) {
  return (
    <circle
      cx={point.x}
      cy={point.y}
      r={20}
      strokeWidth={2}
      className="fill-primary/10 stroke-primary"
    />
  )
}

export function exportSvg(drawing: SVGGElement, atoms: Atom[]) {
  const xs = atoms.map(({ x }) => x)
  const ys = atoms.map(({ y }) => y)
  const left = Math.min(...xs) - 36
  const top = Math.min(...ys) - 36
  const width = Math.ceil(Math.max(...xs) - left + 36)
  const height = Math.ceil(Math.max(...ys) - top + 36)
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg")
  svg.setAttribute("viewBox", `${left} ${top} ${width} ${height}`)
  svg.setAttribute("width", String(width))
  svg.setAttribute("height", String(height))
  svg.setAttribute("color", "#141b25")
  svg.append(drawing.cloneNode(true))
  return new XMLSerializer().serializeToString(svg)
}
