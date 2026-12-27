import { useLayoutEffect, useRef, type Ref } from "react"
import { keys, type Sample } from "./core/plot"

const width = 660
const center = width / 2
const apexY = 62
const side = 492
const altitude = (side * Math.sqrt(3)) / 2
const base = apexY + altitude
const ink = "#18243b"
const colors = ["#1659ac", "#a03913", "#00715f"]

function Caption({
  text,
  x,
  y,
  max,
  color = ink,
}: {
  text: string
  x: number
  y: number
  max: number
  color?: string
}) {
  const ref = useRef<SVGTextElement>(null)
  useLayoutEffect(() => {
    const node = ref.current!
    node.removeAttribute("textLength")
    if (node.getComputedTextLength() > max)
      node.setAttribute("textLength", String(max))
  }, [max, text])
  return (
    <text
      ref={ref}
      x={x}
      y={y}
      fill={color}
      fontSize={22}
      fontWeight={600}
      lengthAdjust="spacingAndGlyphs"
    >
      {"\u2068" + text + "\u2069"}
    </text>
  )
}

// Edges AB, BC and CA carry the A, B and C scales respectively.
function edges(t: number) {
  return [
    [center - (side * (1 - t)) / 2, apexY + altitude * (1 - t)],
    [center + side * (0.5 - t), base],
    [center + (side * t) / 2, apexY + altitude * t],
  ] as const
}

function position({ amounts: [a, b, c], total }: Sample) {
  return [
    center + (side * (c! - b!)) / (2 * total),
    apexY + altitude * ((total - a!) / total),
  ] as const
}

export function Plot({
  svg,
  samples,
  selected,
  axes,
  title,
  chart,
  lang,
  zoomed,
}: {
  svg: Ref<SVGSVGElement>
  samples: Sample[]
  selected: Sample | undefined
  axes: string[]
  title: string
  chart: string
  lang: string
  zoomed: boolean
}) {
  const percent = new Intl.NumberFormat(lang, { style: "percent" })
  const top = title ? -44 : 0
  const height = (selected ? 660 : 578) - top
  const vertices = edges(1)
  const [x, y] = selected ? position(selected) : []
  return (
    <div style={{ minWidth: zoomed ? "max(660px, 150%)" : undefined }}>
      <svg
        ref={svg}
        role="img"
        aria-label={chart}
        width={width}
        height={height}
        viewBox={[0, top, width, height].join(" ")}
        className="h-auto w-full rounded-lg border"
        fill={ink}
        fontFamily="sans-serif"
        textAnchor="middle"
        fontSize="20"
        direction="ltr"
      >
        <rect y={top} width={width} height={height} fill="white" />
        {title && <Caption x={center} y={-12} max={600} text={title} />}
        <polygon
          points={vertices.join(" ")}
          fill="#f8fafc"
          stroke="#64748b"
          strokeWidth={2}
        />
        {Array.from({ length: 9 }, (_, i) => {
          const t = (i + 1) / 10
          const opposite = edges(1 - t)
          return edges(t).map(([x1, y1], j) => {
            const [x2, y2] = opposite[(j + 2) % 3]!
            return (
              <g key={j}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={i % 2 ? "#b2c0d2" : "#d8e0eb"}
                />
                {i % 2 === 1 && (
                  <text
                    x={x1 + [-40, 0, 40][j]!}
                    y={y1 + (j === 1 ? 29 : 6)}
                    fill={colors[j]}
                  >
                    {percent.format(t)}
                  </text>
                )}
              </g>
            )
          })
        })}
        {keys.map((key, i) => (
          <Caption
            key={key}
            x={[center, 157, 503][i]!}
            y={i ? 556 : 34}
            max={i ? 282 : 480}
            color={colors[i]}
            text={axes[i] === key ? key : key + " · " + axes[i]!}
          />
        ))}
        {selected?.amounts.map((part, i) => {
          const [x2, y2] = edges(part / selected.total)[i]!
          return (
            <line
              key={i}
              x1={x}
              y1={y}
              x2={x2}
              y2={y2}
              stroke={colors[i]}
              strokeWidth={3.5}
              strokeDasharray="9 5"
            />
          )
        })}
        {samples.map((sample, i) => {
          const [cx, cy] = position(sample)
          return (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={7.5}
              fill={ink}
              stroke="white"
              strokeWidth={2}
            >
              <title>{sample.name}</title>
            </circle>
          )
        })}
        {selected && (
          <>
            <circle
              cx={x}
              cy={y}
              r={12}
              fill="none"
              stroke={ink}
              strokeWidth={3}
            />
            <rect
              x={10}
              y={570}
              width={640}
              height={82}
              rx={10}
              fill="#f1f5f9"
            />
            <Caption x={center} y={598} max={600} text={selected.name} />
            {keys.map((key, i) => (
              <Caption
                key={key}
                x={120 + i * 210}
                y={638}
                max={196}
                color={colors[i]}
                text={key + "  " + selected.shares[i]}
              />
            ))}
          </>
        )}
      </svg>
    </div>
  )
}
