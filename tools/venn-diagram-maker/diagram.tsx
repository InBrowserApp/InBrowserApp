import { useLayoutEffect, useRef, type Ref } from "react"
import { letters, type List } from "./core/venn"

const circles = [
  { x: 183, y: 206, color: "#2563eb", labelX: 140, labelY: 32 },
  { x: 377, y: 206, color: "#c2410c", labelX: 420, labelY: 32 },
  { x: 280, y: 366, color: "#047857", labelX: 280, labelY: 552 },
]
const positions = [
  [112, 206],
  [448, 206],
  [280, 145],
  [280, 420],
  [194, 302],
  [366, 302],
  [280, 264],
] as const

function Caption({ index, name }: { index: number; name: string }) {
  const ref = useRef<SVGTextElement>(null)
  useLayoutEffect(() => {
    const node = ref.current!
    node.removeAttribute("textLength")
    if (node.getComputedTextLength() > 250)
      node.setAttribute("textLength", "250")
  }, [name])
  const { labelX, labelY, color } = circles[index]!
  return (
    <text
      ref={ref}
      x={labelX}
      y={labelY}
      fill={color}
      fontSize="23"
      lengthAdjust="spacingAndGlyphs"
    >
      {letters[index]}
      {name.trim() && " · \u2068" + name.trim() + "\u2069"}
    </text>
  )
}

export function Diagram({
  svg,
  lists,
  counts,
  description,
  label,
}: {
  svg: Ref<SVGSVGElement>
  lists: List[]
  counts: string[]
  description: string
  label: string
}) {
  const height = lists.length === 3 ? 574 : 384
  return (
    <svg
      ref={svg}
      role="img"
      aria-label={label}
      width="560"
      height={height}
      viewBox={`0 0 560 ${height}`}
      direction="ltr"
      fontFamily="sans-serif"
      fontWeight={700}
      textAnchor="middle"
      className="mx-auto h-auto w-full max-w-[28rem] rounded-lg border"
    >
      <desc>{description}</desc>
      <rect width="560" height={height} fill="white" />
      {lists.map(({ name }, i) => {
        const { x, y, color } = circles[i]!
        return (
          <g key={i}>
            <circle
              cx={x}
              cy={y}
              r="154"
              fill={color}
              fillOpacity=".17"
              stroke={color}
              strokeWidth="3"
            />
            <Caption index={i} name={name} />
          </g>
        )
      })}
      {counts.map((count, i) => {
        const [x, y] = positions[i]!
        return (
          <text
            key={i}
            x={x}
            y={lists.length === 2 ? 206 : y}
            dominantBaseline="central"
            fontSize={count.length > 3 ? 22 : 32}
            fill="#142137"
          >
            {count}
          </text>
        )
      })}
    </svg>
  )
}
