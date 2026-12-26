import { useLayoutEffect, useRef, type Ref } from "react"
import { boxHeight, rowGap, type Chart } from "./core/chart"

function Label({
  value,
  y,
  width,
  title,
  root,
}: {
  value: string
  y: number
  width: number
  title?: boolean
  root: boolean
}) {
  const ref = useRef<SVGTextElement>(null)
  useLayoutEffect(() => {
    const node = ref.current!
    node.removeAttribute("textLength")
    if (node.getComputedTextLength() > width)
      node.setAttribute("textLength", String(width))
  }, [value, width])
  return (
    <text
      ref={ref}
      y={y}
      textAnchor="middle"
      style={{ whiteSpace: "pre" }}
      fontSize={title ? 18 : 15}
      fontWeight={title ? 650 : 400}
      fill={
        root ? (title ? "white" : "#d9edff") : title ? "#10243e" : "#435973"
      }
      lengthAdjust="spacingAndGlyphs"
    >
      {"\u2068" + value + "\u2069"}
    </text>
  )
}

export function Diagram({
  chart,
  svg,
  label,
  actual,
}: {
  chart: Chart
  svg: Ref<SVGSVGElement>
  label: string
  actual: boolean
}) {
  const { width, height, box, people } = chart
  return (
    <svg
      ref={svg}
      role="img"
      aria-label={label}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      direction="ltr"
      fontFamily="system-ui, sans-serif"
      className={actual ? "mx-auto max-w-none" : "mx-auto h-auto max-w-full"}
    >
      <desc>
        {people
          .map(
            ({ manager, name, role }) =>
              (manager ? manager + " → " : "") +
              name +
              (role ? " (" + role + ")" : "")
          )
          .join("\n")}
      </desc>
      <rect width={width} height={height} fill="#fff" />
      <g fill="none" stroke="#829ab5" strokeWidth={2} strokeLinejoin="round">
        {people.flatMap((parent) =>
          parent.children.map((child) => (
            <path
              key={child.name}
              d={`M${parent.x} ${parent.y + boxHeight}v${rowGap / 2}H${child.x}V${child.y}`}
            />
          ))
        )}
      </g>
      {people.map((p) => {
        const root = !p.manager
        return (
          <g key={p.name} transform={`translate(${p.x},${p.y})`}>
            <rect
              x={-box / 2}
              width={box}
              height={boxHeight}
              rx={10}
              fill={
                root ? "#174879" : p.children.length ? "#e9f3ff" : "#f8fafc"
              }
              stroke={
                root ? "#174879" : p.children.length ? "#73a5dc" : "#b5c5d8"
              }
              strokeWidth={1.5}
            />
            <Label
              title
              root={root}
              value={p.name}
              y={p.role ? 31 : 42}
              width={box - 22}
            />
            {p.role && (
              <Label root={root} value={p.role} y={54} width={box - 22} />
            )}
          </g>
        )
      })}
    </svg>
  )
}
