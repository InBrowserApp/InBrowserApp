import type { layout, Recipe } from "./core/layout"
import type english from "./messages/en.json"
const accent = "#176453"
const rule = "#a2b5ae"

export function Card({
  input,
  lang,
  m,
  i,
  result,
}: {
  input: Recipe
  lang: string
  m: typeof english
  i: number
  result?: ReturnType<typeof layout>
}) {
  const rtl = lang === "ar" || lang === "he"

  if (!result || result.error) return
  const { width, height, rows, split, sizes, left, right } = result
  const x = (start: number) => (rtl ? width - start : start)
  const top = rows === 8 ? 100 : 111
  function column(label: string, lines: string[], start: number, end: number) {
    return (
      <g>
        <text x={x(start)} y={top} fill={accent} fontWeight="bold">
          {label}
        </text>
        {Array.from({ length: rows }, (_, j) => {
          const y = top + 22 + j * 21
          const line = lines[i * rows + j]
          if (line === "" && lines.length > 1) return null
          return line ? (
            <text key={j} x={x(start)} y={y}>
              {line}
            </text>
          ) : (
            <line
              key={j}
              x1={x(start)}
              x2={x(end)}
              y1={y + 3}
              y2={y + 3}
              stroke={rule}
              strokeWidth=".65"
            />
          )
        })}
      </g>
    )
  }
  return (
    <svg
      className="recipe-card w-full"
      role="img"
      aria-label={input.name || m.editor}
      viewBox={`0 0 ${width} ${height}`}
      direction={rtl ? "rtl" : "ltr"}
      fill="currentColor"
    >
      <rect
        width={width}
        height={height}
        fill="none"
        stroke="#788880"
        strokeWidth="1.5"
      />
      <path
        d={`M20 ${top - 61}H${width - 20}`}
        stroke={accent}
        strokeWidth="2"
      />
      <text
        x={x(20)}
        y={top - 70}
        fontSize={input.name ? sizes.name : 17}
        fill={accent}
        fontWeight="bold"
      >
        {input.name || m.name}
      </text>
      {result.count > 1 && (
        <text
          direction="ltr"
          x={rtl ? 20 : width - 20}
          y={top - 70}
          textAnchor={rtl ? "start" : "end"}
          fill={accent}
        >
          {i + 1} / {result.count}
        </text>
      )}
      {(["serves", "time"] as const).map((k, j) => {
        const start = (width / 2) * j + 20
        const end = (width / 2) * (j + 1) - 14
        return (
          <g key={k}>
            <text
              x={x(start)}
              y={top - 37}
              fontSize={sizes[k]}
              xmlSpace="preserve"
            >
              {m[k]}
              {"   "}
              {input[k]}
            </text>
            <line
              x1={x(start)}
              x2={x(end)}
              y1={top - 30}
              y2={top - 30}
              stroke={rule}
            />
          </g>
        )
      })}
      <line
        x1={x(split)}
        x2={x(split)}
        y1={top - 13}
        y2={height - 16}
        stroke={rule}
      />
      {column(m.ingredients, left, 20, split - 16)}
      {column(m.steps, right, split + 16, width - 20)}
    </svg>
  )
}
