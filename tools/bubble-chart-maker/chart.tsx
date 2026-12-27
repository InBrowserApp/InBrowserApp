import { useLayoutEffect, useRef, type Ref } from "react"
import { axis, type Point } from "./core/plot"

function Caption({
  x,
  y,
  text,
  max,
  vertical = false,
  size = 20,
  anchor,
}: {
  x: number
  y: number
  text: string
  max: number
  vertical?: boolean
  size?: number
  anchor?: "end"
}) {
  const ref = useRef<SVGTextElement>(null)
  useLayoutEffect(() => {
    const node = ref.current!
    node.removeAttribute("textLength")
    if (node.getComputedTextLength() > max)
      node.setAttribute("textLength", String(max))
  }, [text, max])
  return (
    <text
      ref={ref}
      x={x}
      y={y}
      transform={vertical ? `rotate(-90 ${x} ${y})` : undefined}
      lengthAdjust="spacingAndGlyphs"
      fontSize={size}
      textAnchor={anchor}
    >
      {"\u2068" + text + "\u2069"}
    </text>
  )
}

export function Plot({
  svg,
  points,
  axes,
  title,
  format,
  zero,
  radius,
  selected,
  zoomed,
}: {
  svg: Ref<SVGSVGElement>
  points: Point[]
  axes: string[]
  title: string
  format: (value: number) => string
  zero: boolean
  radius: number
  selected: Point | undefined
  zoomed: boolean
}) {
  const x = axis(
    points.map((p) => p.x),
    zero
  )
  const y = axis(
    points.map((p) => p.y),
    zero
  )
  const maximum = Math.max(...points.map((p) => p.size))
  const r = (size: number) => radius * Math.sqrt(size / maximum)
  const cx = (value: number) => 174 + 550 * x.ratio(value)
  const cy = (value: number) => 424 - 282 * y.ratio(value)
  const ordered = points
    .filter((p) => p !== selected)
    .sort((a, b) => b.size - a.size)
  if (selected) ordered.push(selected)
  const blue = "#1065a7"
  const rust = "#a53512"
  return (
    <div style={{ minWidth: zoomed ? "max(800px, 150%)" : undefined }}>
      <svg
        ref={svg}
        role="img"
        aria-label={title}
        width={800}
        height={684}
        viewBox="0 0 800 684"
        direction="ltr"
        textAnchor="middle"
        fontFamily="sans-serif"
        fill="#142942"
        className="h-auto w-full rounded-lg border"
      >
        <rect width={800} height={684} fill="white" />
        <g fontWeight={600}>
          <Caption
            x={400}
            y={selected ? 36 : 66}
            size={24}
            text={title}
            max={740}
          />
        </g>
        {selected && (
          <g fill={rust} fontWeight={600}>
            <Caption x={110} y={91} text={selected.name} max={190} />
            {[selected.x, selected.y, selected.size].map((v, i) => (
              <g key={i}>
                <Caption
                  x={310 + i * 190}
                  y={72}
                  size={16}
                  text={axes[i]!}
                  max={172}
                />
                <Caption
                  x={310 + i * 190}
                  y={106}
                  size={19}
                  text={format(v)}
                  max={172}
                />
              </g>
            ))}
          </g>
        )}
        <g transform="translate(0 36)">
          <rect
            x={121}
            y={89}
            width={656}
            height={388}
            fill="#f7fafc"
            stroke="#bdccdb"
          />
          {x.ticks.map((t) => (
            <g key={t}>
              <line
                x1={cx(t)}
                x2={cx(t)}
                y1={89}
                y2={477}
                stroke={t === 0 ? "#788ca4" : "#cfdae6"}
              />
              <Caption x={cx(t)} y={503} text={format(t)} max={126} size={18} />
            </g>
          ))}
          {y.ticks.map((t) => (
            <g key={t}>
              <line
                x1={121}
                x2={777}
                y1={cy(t)}
                y2={cy(t)}
                stroke={t === 0 ? "#788ca4" : "#cfdae6"}
              />
              <Caption
                x={113}
                y={cy(t) + 6}
                text={format(t)}
                max={78}
                size={18}
                anchor="end"
              />
            </g>
          ))}
          <g fontWeight={600}>
            <Caption x={449} y={537} text={axes[0]!} max={614} size={22} />
            <Caption
              x={24}
              y={283}
              text={axes[1]!}
              max={350}
              size={22}
              vertical
            />
          </g>
          {ordered.map((p) => (
            <circle
              key={p.index}
              cx={cx(p.x)}
              cy={cy(p.y)}
              r={r(p.size)}
              fill={p === selected ? rust : blue}
              fillOpacity={p === selected ? 0.9 : 0.58}
            >
              <title>
                {[p.name, format(p.x), format(p.y), format(p.size)].join(" · ")}
              </title>
            </circle>
          ))}
          {selected && (
            <circle
              cx={cx(selected.x)}
              cy={cy(selected.y)}
              r={r(selected.size) + 6}
              stroke={rust}
              fill="none"
              strokeWidth={2.5}
              strokeDasharray="5 3"
            />
          )}
          <g fontWeight={600}>
            <Caption x={101} y={602} text={axes[2]!} max={182} />
          </g>
          {[maximum / 4, maximum / 2, maximum].map((v, i) => (
            <g key={v}>
              <circle
                cx={250 + i * 198}
                cy={595}
                r={r(v)}
                fill={blue}
                fillOpacity={0.58}
              />
              <Caption
                x={346 + i * 198}
                y={602}
                text={format(v)}
                max={94}
                size={18}
              />
            </g>
          ))}
        </g>
      </svg>
    </div>
  )
}
