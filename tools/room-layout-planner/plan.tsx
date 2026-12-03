import { useId, useRef } from "react"
import { doorFrame } from "./model"
import type { PointerEvent, RefObject } from "react"
import type { Door, Furniture, Point, Rectangle, Size } from "./model"

type PlanProps = {
  svg: RefObject<SVGSVGElement | null>
  title: string
  room: Size
  door: Door | null
  walkway: Rectangle | null
  items: Furniture[]
  selected: number | null
  conflicts: Set<number>
  blockedWalkway: boolean
  format: (value: number) => string
  name: (item: Furniture) => string
  onSelect: (id: number) => void
  onMove: (target: number | "walkway", point: Point) => void
}

const paper = "#f5f7fa"
const ink = "#26354c"

function DoorDrawing({
  room,
  door,
  scale,
  format,
}: {
  room: Size
  door: Door
  scale: number
  format: PlanProps["format"]
}) {
  const { x, y, acrossX, acrossY, insideX, insideY, width } = doorFrame(
    room,
    door
  )
  const radius = width * scale
  return (
    <>
      <g
        transform={`matrix(${acrossX} ${acrossY} ${insideX} ${insideY} ${x * scale} ${y * scale})`}
      >
        <path
          d={`M0 0 H${radius} A${radius} ${radius} 0 0 1 0 ${radius} Z`}
          fill="#fde9be"
          fillOpacity="0.74"
        />
        <path d={`M1 0 H${radius - 1}`} stroke={paper} strokeWidth="4" />
        <path d={`M0 0 V${radius}`} stroke="#8a5b22" strokeWidth="2" />
        <path
          d={`M${radius} 0 A${radius} ${radius} 0 0 1 0 ${radius}`}
          fill="none"
          stroke="#96672e"
          strokeDasharray="4 3"
        />
      </g>
      {radius >= 42 && (
        <text
          x={(x + width * (acrossX + insideX) * 0.35) * scale}
          y={(y + width * (acrossY + insideY) * 0.35) * scale}
          fill="#6b421b"
          fontSize="12"
          dominantBaseline="middle"
        >
          {format(width)}
        </text>
      )}
    </>
  )
}

function Dimensions({
  width,
  height,
  room,
  format,
}: {
  width: number
  height: number
  room: Size
  format: PlanProps["format"]
}) {
  return (
    <g fill={ink} fontSize="15" fontWeight="600">
      <path
        d={`M0 -15 H${width} M0 -20 v10 M${width} -20 v10 M-15 0 V${height} M-20 0 h10 M-20 ${height} h10`}
        stroke="#728198"
        strokeWidth="1.3"
        fill="none"
      />
      <text x={width / 2} y="-25">
        {format(room.width)}
      </text>
      <text transform={`translate(-25 ${height / 2}) rotate(-90)`}>
        {format(room.depth)}
      </text>
    </g>
  )
}

export function FloorPlan(p: PlanProps) {
  const grid = useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const drag = useRef<{
    pointer: number
    target: number | "walkway"
    offset: Point
  } | null>(null)
  const scale = Math.min(600 / p.room.width, 440 / p.room.depth)
  const width = p.room.width * scale
  const height = p.room.depth * scale
  const padX = (Math.max(width, 245) - width) / 2 + 59
  const padY = (Math.max(height, 160) - height) / 2 + 44
  const gridSize = Math.max(12, 20 * scale)
  const boxWidth = width + padX * 2
  const boxHeight = height + padY * 2

  function roomPoint(event: PointerEvent<SVGElement>) {
    const matrix = p.svg.current?.getScreenCTM()
    if (!matrix) return null
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(
      matrix.inverse()
    )
    return { x: point.x / scale, y: point.y / scale }
  }

  function startDrag(
    event: PointerEvent<SVGElement>,
    target: number | "walkway",
    origin: Point
  ) {
    if (event.button !== 0 || drag.current) return
    const point = roomPoint(event)
    if (!point) return
    drag.current = {
      pointer: event.pointerId,
      target,
      offset: { x: origin.x - point.x, y: origin.y - point.y },
    }
    p.svg.current?.setPointerCapture(event.pointerId)
    if (typeof target === "number") p.onSelect(target)
  }

  function move(event: PointerEvent<SVGSVGElement>) {
    const active = drag.current
    if (!active || active.pointer !== event.pointerId) return
    const point = roomPoint(event)
    if (!point) return
    p.onMove(active.target, {
      x: Math.round((point.x + active.offset.x) * 10) / 10,
      y: Math.round((point.y + active.offset.y) * 10) / 10,
    })
  }

  function end(event: PointerEvent<SVGSVGElement>) {
    if (drag.current?.pointer === event.pointerId) drag.current = null
  }

  return (
    <svg
      ref={p.svg}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`${-padX} ${-padY} ${boxWidth} ${boxHeight}`}
      width={Math.ceil(boxWidth)}
      height={Math.ceil(boxHeight)}
      className="mx-auto block h-auto max-h-[31rem] w-full select-none"
      role="img"
      aria-label={p.title}
      fontFamily="system-ui, sans-serif"
      textAnchor="middle"
      onPointerMove={move}
      onLostPointerCapture={end}
    >
      <title>{p.title}</title>
      <defs>
        <pattern
          id={`grid-${grid}`}
          width={gridSize}
          height={gridSize}
          patternUnits="userSpaceOnUse"
        >
          <path
            d={`M${gridSize} 0 H0 V${gridSize}`}
            fill="none"
            stroke="#dce4ed"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect
        x={-padX}
        y={-padY}
        width={boxWidth}
        height={boxHeight}
        fill={paper}
      />
      <rect width={width} height={height} fill="#fff" />
      <rect
        width={width}
        height={height}
        fill={`url(#grid-${grid})`}
        stroke={ink}
        strokeWidth="2.75"
      />
      <Dimensions
        width={width}
        height={height}
        room={p.room}
        format={p.format}
      />
      {p.door && (
        <DoorDrawing
          room={p.room}
          door={p.door}
          scale={scale}
          format={p.format}
        />
      )}
      {p.walkway && (
        <g
          transform={`translate(${p.walkway.x * scale} ${p.walkway.y * scale})`}
          className="cursor-grab touch-none"
          onPointerDown={(event) => startDrag(event, "walkway", p.walkway!)}
        >
          <rect
            width={p.walkway.width * scale}
            height={p.walkway.depth * scale}
            fill={p.blockedWalkway ? "#ffe0dc" : "#d4f1e6"}
            stroke={p.blockedWalkway ? "#aa353b" : "#2d7a6a"}
            fillOpacity="0.83"
            strokeWidth="1.7"
            strokeDasharray="6 4"
          />
          {p.walkway.width * scale >= 46 && p.walkway.depth * scale >= 18 && (
            <text
              x={(p.walkway.width * scale) / 2}
              y={(p.walkway.depth * scale) / 2}
              fontSize="13"
              fill={ink}
              dominantBaseline="middle"
            >
              {p.format(p.walkway.width)}
            </text>
          )}
        </g>
      )}
      {[
        ...p.items.filter((item) => item.id !== p.selected),
        ...p.items.filter((item) => item.id === p.selected),
      ].map((item) => {
        const w = item.width * scale
        const h = item.depth * scale
        const blocked = p.conflicts.has(item.id)
        const selected = item.id === p.selected
        return (
          <g
            key={item.id}
            transform={`translate(${item.x * scale} ${item.y * scale})`}
            className="cursor-grab touch-none"
            onPointerDown={(event) => startDrag(event, item.id, item)}
          >
            <title>
              {p.name(item)} · {p.format(item.width)} × {p.format(item.depth)}
            </title>
            <rect
              width={w}
              height={h}
              rx="5"
              fill={blocked ? "#ffe0dc" : selected ? "#dbe8ff" : "#eaf0fa"}
              stroke={blocked ? "#aa353b" : selected ? "#285caa" : "#7290ba"}
              strokeWidth={selected ? 2.6 : 1.5}
            />
            {w >= 35 && h >= 20 && (
              <svg width={w} height={h} overflow="hidden" pointerEvents="none">
                <text
                  x={w / 2}
                  y={h / 2 - (h >= 40 ? 5 : 0)}
                  fill={ink}
                  fontSize="15"
                  fontWeight="650"
                  dominantBaseline="middle"
                >
                  {p.name(item)}
                </text>
                {w >= 92 && h >= 40 && (
                  <text
                    x={w / 2}
                    y={h / 2 + 13}
                    fill="#475876"
                    fontSize="12"
                    dominantBaseline="middle"
                  >
                    {p.format(item.width)} × {p.format(item.depth)}
                  </text>
                )}
              </svg>
            )}
          </g>
        )
      })}
    </svg>
  )
}
