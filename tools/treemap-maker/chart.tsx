import { useLayoutEffect, useRef, type Ref } from "react"
import { tile, type Data, type Mode } from "./core/tree"

const palette = [
  "#67c6b6",
  "#8ebaf6",
  "#f9c775",
  "#c4a6eb",
  "#f79b9f",
  "#a9d47a",
  "#79d0e9",
  "#f2aaa2",
  "#baa795",
  "#df9cce",
  "#acd3b9",
  "#e6dc74",
]
function Caption({
  text,
  x,
  y,
  max,
  size,
}: {
  text: string
  x: number
  y: number
  max: number
  size: number
}) {
  const ref = useRef<SVGTextElement>(null)
  useLayoutEffect(() => {
    const node = ref.current!
    node.removeAttribute("textLength")
    if (node.getComputedTextLength() > max)
      node.setAttribute("textLength", String(max))
  }, [text, max, size])
  return (
    <text ref={ref} x={x} y={y} fontSize={size} lengthAdjust="spacingAndGlyphs">
      {"\u2068" + text + "\u2069"}
    </text>
  )
}

export function Plot({
  svg,
  data,
  title,
  mode,
  format,
  share,
  zoomed,
}: {
  svg: Ref<SVGSVGElement>
  data: Data
  title: string
  mode: Mode
  format: (value: number) => string
  share: (value: number) => string
  zoomed: boolean
}) {
  const height =
    600 + (data.grouped ? 44 * Math.ceil(data.groups.length / 2) : 0)
  const groups = tile(data.groups, { x: 24, y: 66, width: 852, height: 510 })
  return (
    <div style={{ minWidth: zoomed ? "max(900px,150%)" : undefined }}>
      <svg
        ref={svg}
        role="img"
        aria-label={title}
        width={900}
        height={height}
        viewBox={"0 0 900 " + height}
        direction="ltr"
        fontFamily="sans-serif"
        textAnchor="middle"
        fill="#112335"
        className="h-auto w-full rounded-lg border"
      >
        <rect width={900} height={height} fill="#fff" />
        <g fontWeight={600}>
          <Caption x={450} y={42} size={28} max={848} text={title} />
        </g>
        {groups.map(({ row: group, box }, i) => (
          <g key={group.name}>
            {tile(group.items, box).map(
              ({ row, box: { x, y, width: w, height: h } }, j) => {
                const color = palette[data.grouped ? i : j % palette.length]
                const size = Math.min(
                  26,
                  Math.max(16, Math.floor(Math.min(w / 6, h / 4)))
                )
                const detail = mode !== "name" && h >= size * 3.7 + 6
                const capacity = Math.floor((w - 16) / (size * 0.68))
                const chars = Array.from(row.name)
                const name =
                  chars.length > capacity
                    ? chars.slice(0, capacity - 1).join("") + "…"
                    : row.name
                const value = format(row.value),
                  ratio = share(row.value)
                return (
                  <g key={row.name}>
                    <title>
                      {[group.name, row.name, value, ratio]
                        .filter(Boolean)
                        .join(" · ")}
                    </title>
                    <rect
                      x={x}
                      y={y}
                      width={w}
                      height={h}
                      fill={color}
                      fillOpacity={data.grouped ? 1 - (j % 3) * 0.16 : 1}
                      stroke="#fff"
                      strokeWidth={Math.min(2.5, w / 6, h / 6)}
                    />
                    {capacity >= 3 && h >= size * 2 + 6 && (
                      <>
                        <g fontWeight={600}>
                          <Caption
                            x={x + w / 2}
                            y={y + h / 2 + size * (detail ? -0.46 : 0.35)}
                            size={size}
                            max={w - 16}
                            text={name}
                          />
                        </g>
                        {detail && (
                          <Caption
                            x={x + w / 2}
                            y={y + h / 2 + size * 1.22}
                            size={size * 0.86}
                            max={w - 16}
                            text={mode === "value" ? value : ratio}
                          />
                        )}
                      </>
                    )}
                  </g>
                )
              }
            )}
          </g>
        ))}
        {data.grouped &&
          groups.map(({ row }, i) => {
            const x = 28 + (i % 2) * 426,
              y = 604 + Math.floor(i / 2) * 44
            return (
              <g key={row.name}>
                <rect
                  x={x}
                  y={y - 13}
                  width={23}
                  height={23}
                  rx={4}
                  fill={palette[i]}
                />
                <Caption
                  x={x + 164}
                  y={y + 6}
                  size={20}
                  max={254}
                  text={row.name}
                />
                <Caption
                  x={x + 354}
                  y={y + 6}
                  size={19}
                  max={102}
                  text={share(row.value)}
                />
              </g>
            )
          })}
      </svg>
    </div>
  )
}
