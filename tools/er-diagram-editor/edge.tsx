import { TABLE_WIDTH } from "./model"

type Endpoint = { table: { x: number }; y: number }

export function RelationshipEdge({
  source,
  target,
  many,
}: {
  source: Endpoint
  target: Endpoint
  many: boolean
}) {
  const sameSide = Math.abs(source.table.x - target.table.x) < TABLE_WIDTH + 52
  const sourceSide = sameSide || source.table.x < target.table.x ? 1 : -1
  const targetSide = sameSide ? 1 : -sourceSide
  const fromX = source.table.x + (sourceSide === 1 ? TABLE_WIDTH : 0)
  const toX = target.table.x + (targetSide === 1 ? TABLE_WIDTH : 0)
  const separation = sameSide ? 42 : Math.abs(fromX - toX) / 2
  const endpoints = [
    { x: fromX, y: source.y, side: sourceSide, label: many ? "N" : "1" },
    { x: toX, y: target.y, side: targetSide, label: "1" },
  ]
  return (
    <g fill="#45658f" className="dark:fill-[#9ab4df]">
      <path
        d={`M ${fromX} ${source.y} C ${fromX + sourceSide * separation} ${source.y} ${toX + targetSide * separation} ${target.y} ${toX} ${target.y}`}
        className="dark:stroke-[#9ab4df]"
        stroke="#45658f"
        strokeWidth={1.5}
        fill="none"
      />
      {endpoints.map(({ x, y, side, label }, index) => (
        <g key={index}>
          <circle cx={x} cy={y} r={3} />
          <text
            x={x + 10 * side}
            y={y - 5}
            textAnchor={side === 1 ? "start" : "end"}
            fontSize={11}
            fontWeight="bold"
          >
            {label}
          </text>
        </g>
      ))}
    </g>
  )
}
