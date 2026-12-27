import { useId, useLayoutEffect, useRef, type Ref } from "react"
import { paint, scale, type Grid, type Mode } from "./core/grid"
import type { Messages } from "./client"

function Caption({
  x,
  y,
  text,
  max,
  size = 19,
}: {
  x: number
  y: number
  text: string
  max: number
  size?: number
}) {
  const ref = useRef<SVGTextElement>(null)
  useLayoutEffect(() => {
    const node = ref.current!
    node.removeAttribute("textLength")
    if (node.getComputedTextLength() > max)
      node.setAttribute("textLength", String(max))
  }, [text, max])
  return (
    <text ref={ref} x={x} y={y} lengthAdjust="spacingAndGlyphs" fontSize={size}>
      {"\u2068" + text + "\u2069"}
    </text>
  )
}

function Missing({
  x,
  y,
  width,
  height,
}: {
  x: number
  y: number
  width: number
  height: number
}) {
  return (
    <g>
      <rect x={x} y={y} width={width} height={height} rx={3} fill="#edf0f3" />
      <path
        d={`M${x + 3} ${y + height - 3} L${x + width - 3} ${y + 3}`}
        stroke="#6b7986"
        strokeWidth={2}
      />
    </g>
  )
}

export function Plot({
  svg,
  data,
  mode,
  show,
  title,
  format,
  zoomed,
  m,
}: {
  svg: Ref<SVGSVGElement>
  data: Grid
  mode: Mode
  show: boolean
  title: string
  format: (n: number) => string
  zoomed: boolean
  m: Messages
}) {
  const id = useId()
  const {
    levels,
    global: [lo, hi],
  } = scale(data, mode)
  const zero = mode === "zero"
  const relative = mode === "row" || mode === "column"
  const missing = data.grid.some((row) => row.includes(null))
  // Leave room for long labels without pushing a 24 × 24 PNG past 16 MP.
  const wide =
    data.horizontal.some((s) => s.length > 7) ||
    (show &&
      data.grid.some((row) =>
        row.some((v) => v !== null && format(v).length > 7)
      ))
  const cell = Math.max(
    wide ? 108 : 80,
    Math.ceil(460 / data.horizontal.length)
  )
  const w = 160 + cell * data.horizontal.length
  const h = 206 + data.grid.length * 50
  const mid = w / 2
  const col = (i: number) => 140 + i * cell
  const row = (i: number) => 114 + i * 50
  const constant = !relative && lo === hi
  return (
    <div style={{ minWidth: zoomed ? "max(" + w + "px, 150%)" : undefined }}>
      <svg
        ref={svg}
        role="img"
        aria-label={title}
        width={w}
        height={h}
        viewBox={"0 0 " + w + " " + h}
        direction="ltr"
        textAnchor="middle"
        fontFamily="sans-serif"
        fill="#142942"
        className="h-auto w-full rounded-lg border"
      >
        <rect width={w} height={h} fill="white" />
        <g fontWeight={600}>
          <Caption text={title} x={mid} y={36} max={w - 58} size={25} />
        </g>
        <Caption x={mid} y={67} text={m[mode]} max={w - 50} />
        <g fontWeight={600}>
          <Caption x={70} y={102} text={data.corner} max={116} />
          {data.horizontal.map((text, i) => (
            <Caption
              key={i}
              x={col(i) + cell / 2}
              y={102}
              text={text}
              max={cell - 10}
            />
          ))}
        </g>
        {levels.map((line, i) => (
          <g key={i}>
            <Caption
              x={70}
              y={row(i) + 31}
              max={116}
              text={data.vertical[i]!}
            />
            {line.map((level, j) => {
              const x = col(j) + 2
              const y = row(i) + 2
              if (level === null)
                return (
                  <Missing key={j} x={x} y={y} width={cell - 4} height={46} />
                )
              const { fill, ink } = paint(level, zero)
              return (
                <g key={j} fill={ink}>
                  <rect
                    x={x}
                    y={y}
                    width={cell - 4}
                    height={46}
                    rx={3}
                    fill={fill}
                  />
                  {show && (
                    <Caption
                      x={col(j) + cell / 2}
                      y={y + 29}
                      text={format(data.grid[i]![j]!)}
                      max={cell - 14}
                      size={20}
                    />
                  )}
                </g>
              )
            })}
          </g>
        ))}
        <defs>
          <linearGradient id={id}>
            {[0, 0.5, 1].map((n) => (
              <stop
                key={n}
                offset={n}
                stopColor={paint(constant ? 0.5 : n, zero).fill}
              />
            ))}
          </linearGradient>
        </defs>
        <g
          transform={
            "translate(" + (mid - (missing ? 74 : 0)) + " " + (h - 63) + ")"
          }
        >
          <rect
            x={-144}
            y={0}
            width={288}
            height={16}
            rx={3}
            fill={"url(#" + id + ")"}
          />
          {constant || zero ? (
            <Caption
              x={0}
              y={44}
              max={126}
              text={format(constant ? hi : 0)}
              size={17}
            />
          ) : null}
          {!constant && (
            <>
              <Caption
                x={-144}
                y={44}
                max={132}
                text={relative ? m.minimum : format(lo)}
                size={17}
              />
              <Caption
                x={144}
                y={44}
                max={132}
                text={relative ? m.maximum : format(hi)}
                size={17}
              />
            </>
          )}
          {missing && (
            <>
              <Missing x={260} y={-4} width={38} height={24} />
              <Caption x={279} y={44} text={m.missing} max={128} size={17} />
            </>
          )}
        </g>
      </svg>
    </div>
  )
}
