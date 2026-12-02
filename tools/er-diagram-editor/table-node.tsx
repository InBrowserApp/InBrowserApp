import type { PointerEventHandler } from "react"
import { COLUMN_HEIGHT, HEADER_HEIGHT, TABLE_WIDTH, tableHeight } from "./model"
import type { Table } from "./model"

function crop(text: string, length: number) {
  const characters = Array.from(text)
  const width = (character: string) =>
    (character.codePointAt(0) ?? 0) >= 0x2e80 ? 2 : 1
  if (
    characters.reduce((sum, character) => sum + width(character), 0) <= length
  )
    return text
  let visible = ""
  let remaining = length - 1
  for (const character of characters) {
    remaining -= width(character)
    if (remaining < 0) break
    visible += character
  }
  return `${visible}…`
}

const directions = new Map<string, { x: number; y: number }>([
  ["ArrowLeft", { x: -16, y: 0 }],
  ["ArrowRight", { x: 16, y: 0 }],
  ["ArrowUp", { x: 0, y: -16 }],
  ["ArrowDown", { x: 0, y: 16 }],
])

export function TableNode({
  table,
  label,
  selected,
  foreignColumns,
  onSelect,
  onNudge,
  onPointerDown,
  onPointerMove,
  onLostPointerCapture,
}: {
  table: Table
  label: string
  selected: boolean
  foreignColumns: ReadonlySet<string>
  onSelect: () => void
  onNudge: (deltaX: number, deltaY: number) => void
  onPointerDown: PointerEventHandler<SVGPathElement>
  onPointerMove: PointerEventHandler<SVGPathElement>
  onLostPointerCapture: PointerEventHandler<SVGPathElement>
}) {
  return (
    <g
      transform={`translate(${table.x} ${table.y})`}
      role="button"
      tabIndex={0}
      aria-label={label}
      aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown"
      className="focus-visible:outline-2 focus-visible:outline-ring"
      onClick={onSelect}
      onKeyDown={(event) => {
        const direction = directions.get(event.key)
        if (direction) {
          event.preventDefault()
          onNudge(direction.x, direction.y)
        } else if (event.key === "Enter" || event.key === " ") {
          event.preventDefault()
          onSelect()
        }
      }}
    >
      <title>{label}</title>
      <rect
        width={TABLE_WIDTH}
        height={tableHeight(table)}
        rx={8}
        fill="#ffffff"
        stroke="#a9b6cc"
        className={
          selected
            ? "stroke-[#5885dc] stroke-2 dark:fill-[#172236]"
            : "dark:fill-[#172236] dark:stroke-[#536781]"
        }
      />
      <path
        d={`M 8 1 H ${TABLE_WIDTH - 8} Q ${TABLE_WIDTH - 1} 1 ${TABLE_WIDTH - 1} 8 V ${HEADER_HEIGHT} H 1 V 8 Q 1 1 8 1 Z`}
        fill="#e8effc"
        className="cursor-grab touch-none active:cursor-grabbing dark:fill-[#253550]"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onLostPointerCapture={onLostPointerCapture}
      />
      <text
        x={12}
        y={23}
        fill="#1d2d48"
        className="dark:fill-[#e8eff9]"
        fontSize={14}
        fontWeight="bold"
        pointerEvents="none"
      >
        {crop(label, 22)}
      </text>
      {table.columns.map((column, index) => {
        const y = HEADER_HEIGHT + index * COLUMN_HEIGHT
        const label = [
          column.primary && "PK",
          foreignColumns.has(column.id) && "FK",
        ]
          .filter(Boolean)
          .join("/")
        return (
          <g key={column.id}>
            <title>
              {[column.name, column.type, label].filter(Boolean).join(" · ")}
            </title>
            <line
              x1={1}
              x2={TABLE_WIDTH - 1}
              y1={y}
              y2={y}
              stroke="#a9b6cc"
              className="dark:stroke-[#536781]"
              strokeOpacity={0.35}
            />
            <text
              x={10}
              y={y + 18}
              fill="#45658f"
              className="dark:fill-[#9ab4df]"
              fontSize={10}
              fontWeight="bold"
            >
              {label}
            </text>
            <text
              x={47}
              y={y + 18}
              fill="#1d2d48"
              className="dark:fill-[#e8eff9]"
              fontSize={11}
            >
              {crop(column.name, 13)}
            </text>
            <text
              x={TABLE_WIDTH - 10}
              y={y + 18}
              textAnchor="end"
              fill="#526680"
              className="dark:fill-[#b1bed3]"
              fontSize={10}
            >
              {crop(column.type, 12)}
            </text>
          </g>
        )
      })}
    </g>
  )
}
