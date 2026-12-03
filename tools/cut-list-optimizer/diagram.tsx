import { useId } from "react"
import type { Sheet, Stock } from "./core/pack"
import type { PlanFormat } from "./messages"

export function CuttingDiagram({
  sheet,
  stock,
  label,
  format,
}: {
  sheet: Sheet
  stock: Stock
  label: string
  format: PlanFormat
}) {
  const hatch = useId()
  const scale = 1000 / Math.max(stock.length, stock.width)
  const length = stock.length * scale
  const width = stock.width * scale
  return (
    <svg
      role="img"
      aria-label={label}
      data-kerf={stock.kerf > 0}
      className="cut-list-diagram mx-auto block h-auto max-h-[28rem] w-full"
      viewBox={`0 0 ${length} ${width}`}
      width={length}
      height={width}
      style={{ direction: "ltr" }}
    >
      <defs>
        <pattern
          id={hatch}
          width="14"
          height="14"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <rect width="14" height="14" className="cut-list-offcut" />
          <path d="M0 0v14" strokeWidth="2" className="cut-list-hatch" />
        </pattern>
      </defs>
      <rect width={length} height={width} className="cut-list-kerf" />
      {sheet.offcuts.map((offcut) => (
        <rect
          key={`${offcut.x}:${offcut.y}`}
          x={offcut.x * scale}
          y={offcut.y * scale}
          width={offcut.length * scale}
          height={offcut.width * scale}
          fill={`url(#${hatch})`}
          className="cut-list-outline"
          vectorEffect="non-scaling-stroke"
        />
      ))}
      {sheet.parts.map((part) => {
        const x = part.x * scale
        const y = part.y * scale
        const w = part.length * scale
        const h = part.width * scale
        const centerX = x + w / 2
        const centerY = y + h / 2
        const vertical = w < part.id.length * 20 && h > w
        const fontSize = Math.min(
          31,
          (vertical ? h : w) / (0.7 * part.id.length),
          (vertical ? w : h) * 0.7
        )
        const size = format.dimensions(part.length, part.width)
        const showSize = !vertical && h >= 75 && w >= size.length * 12
        return (
          <g key={`${part.x}:${part.y}`}>
            <title>{part.name ? `${part.id} · ${part.name}` : part.id}</title>
            <rect
              x={x}
              y={y}
              width={w}
              height={h}
              className="cut-list-part cut-list-outline"
              vectorEffect="non-scaling-stroke"
            />
            <text
              x={centerX}
              y={showSize ? centerY - 10 : centerY}
              dominantBaseline="central"
              textAnchor="middle"
              fontSize={fontSize}
              transform={
                vertical ? `rotate(-90 ${centerX} ${centerY})` : undefined
              }
              className="cut-list-part-id"
              data-with-size={showSize}
            >
              {part.id}
            </text>
            {showSize && (
              <text
                x={centerX}
                y={centerY + 19}
                dominantBaseline="central"
                textAnchor="middle"
                className="cut-list-part-size"
              >
                {size}
              </text>
            )}
          </g>
        )
      })}
    </svg>
  )
}
