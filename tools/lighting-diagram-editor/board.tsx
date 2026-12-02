import { useId, useRef, useState } from "react"
import type { ComponentType, PointerEvent, RefObject, SVGProps } from "react"

import {
  Camera,
  ContactRound,
  FlipHorizontal2,
  RectangleHorizontal,
  Scan,
  Sun,
} from "@workspace/ui/icons"

import { constrainPoint, HEIGHT, itemLabel, WIDTH } from "./diagram"
import type { Diagram, Equipment, Item, Messages, Point } from "./diagram"

export const equipmentStyles: Record<
  Equipment,
  {
    icon: ComponentType<SVGProps<SVGSVGElement>>
    color: string
    beam?: readonly [length: number, spread: number]
  }
> = {
  camera: { icon: Camera, color: "#75dbee", beam: [118, 37] },
  subject: { icon: ContactRound, color: "#f0f4fa" },
  light: { icon: Sun, color: "#ffd481", beam: [140, 32] },
  softbox: { icon: Scan, color: "#ffd481", beam: [155, 54] },
  reflector: { icon: FlipHorizontal2, color: "#a1e0bd", beam: [84, 26] },
  backdrop: { icon: RectangleHorizontal, color: "#adb9ce" },
}
const roleColors = { key: "#ffd481", fill: "#aab7ff", rim: "#f8a9c8" }

const steps: Record<string, Point> = {
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
}

function itemColor(item: Item) {
  return item.role ? roleColors[item.role] : equipmentStyles[item.kind].color
}

function Beam({ item }: { item: Item }) {
  const beam = equipmentStyles[item.kind].beam
  if (!beam) return null

  const [length, spread] = beam
  const color = itemColor(item)
  return (
    <g
      transform={`translate(${item.x} ${item.y}) rotate(${item.angle})`}
      color={color}
    >
      <path
        d={`M -10 -16 -${spread} -${length} H ${spread} L 10 -16 Z`}
        fill="currentColor"
        fillOpacity=".1"
        stroke="currentColor"
        strokeOpacity=".3"
      />
      <path
        d={`M 0 -24 V -${length - 10}`}
        stroke="currentColor"
        strokeOpacity=".65"
        strokeDasharray="4 5"
      />
      <path
        d={`m -4 -${length - 12} 4 -4 4 4`}
        fill="none"
        stroke="currentColor"
        strokeOpacity=".8"
      />
    </g>
  )
}

function fitMarkerLine(element: SVGTSpanElement | null) {
  if (element?.getComputedTextLength && element.getComputedTextLength() > 240) {
    element.setAttribute("textLength", "240")
  }
}

function MarkerLabel({ x, label }: { x: number; label: string }) {
  const characters = Array.from(label)
  const wordBreak = characters.slice(0, 28).lastIndexOf(" ")
  const split = wordBreak >= 14 ? wordBreak : 27
  const lines =
    characters.length > 27
      ? [
          characters.slice(0, split).join(""),
          characters.slice(split).join("").trimStart(),
        ]
      : [label]
  const anchor = x < 145 ? "start" : x > WIDTH - 145 ? "end" : "middle"
  const offset = anchor === "start" ? -13 : anchor === "end" ? 13 : 0

  return (
    <text
      textAnchor={anchor}
      fontSize="18"
      fontWeight="600"
      fill="#f0f4fa"
      stroke="#131c2b"
      strokeWidth="5"
      strokeLinejoin="round"
      paintOrder="stroke"
      style={{ unicodeBidi: "plaintext" }}
    >
      {lines.map((line, index) => (
        <tspan
          key={`${index}:${line}`}
          ref={fitMarkerLine}
          x={offset}
          y={41 + index * 21}
          lengthAdjust="spacingAndGlyphs"
        >
          {line}
        </tspan>
      ))}
    </text>
  )
}

type Drag = { id: number; pointerId: number; start: Point; origin: Point }
type Props = {
  boardRef: RefObject<SVGSVGElement | null>
  items: Diagram
  messages: Messages
  selectedId: number | null
  onSelect: (id: number | null) => void
  onMove: (id: number, position: Point) => void
  onRemove: (id: number) => void
}

export function LightingBoard({
  boardRef,
  items,
  messages,
  selectedId,
  onSelect,
  onMove,
  onRemove,
}: Props) {
  const gridId = useId()
  const drag = useRef<Drag | null>(null)
  const [preview, setPreview] = useState<(Point & { id: number }) | null>(null)
  const shown = items.map((item) =>
    preview?.id === item.id ? { ...item, ...preview } : item
  )

  function position(event: PointerEvent) {
    const bounds = boardRef.current!.getBoundingClientRect()
    return {
      x: ((event.clientX - bounds.left) * WIDTH) / bounds.width,
      y: ((event.clientY - bounds.top) * HEIGHT) / bounds.height,
    }
  }

  function dragPosition(event: PointerEvent, current: Drag) {
    const point = position(event)
    return constrainPoint({
      x: current.origin.x + point.x - current.start.x,
      y: current.origin.y + point.y - current.start.y,
    })
  }

  function endDrag(event: PointerEvent, commit: boolean) {
    const current = drag.current
    if (current?.pointerId !== event.pointerId) return

    drag.current = null
    setPreview(null)
    if (commit) onMove(current.id, dragPosition(event, current))
  }

  return (
    <svg
      ref={boardRef}
      xmlns="http://www.w3.org/2000/svg"
      width={WIDTH}
      height={HEIGHT}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      role="group"
      aria-label={messages.diagram}
      direction="ltr"
      fontFamily="system-ui, sans-serif"
      className="block h-auto w-full touch-none select-none"
      onPointerDown={() => onSelect(null)}
      onPointerMove={(event) => {
        const current = drag.current
        if (current?.pointerId === event.pointerId) {
          setPreview({ id: current.id, ...dragPosition(event, current) })
        }
      }}
      onPointerUp={(event) => endDrag(event, true)}
      onPointerCancel={(event) => endDrag(event, false)}
      onLostPointerCapture={(event) => endDrag(event, false)}
    >
      <defs>
        <pattern
          id={gridId}
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="12" cy="12" r="1" fill="#384457" />
        </pattern>
      </defs>
      <rect width={WIDTH} height={HEIGHT} fill="#131c2b" />
      <rect width={WIDTH} height={HEIGHT} fill={`url(#${gridId})`} />
      <path
        d={`M ${WIDTH / 2} 0 V ${HEIGHT} M 0 ${HEIGHT / 2} H ${WIDTH}`}
        stroke="#364257"
        strokeDasharray="4 7"
      />
      <g pointerEvents="none" aria-hidden="true">
        {shown.map((item) => (
          <Beam key={item.id} item={item} />
        ))}
      </g>
      {shown.map((item) => {
        const Icon = equipmentStyles[item.kind].icon
        const color = itemColor(item)
        const label = itemLabel(item, messages)
        const selected = selectedId === item.id
        const step = 4
        return (
          <g
            key={item.id}
            role="button"
            aria-label={label}
            aria-pressed={selected}
            tabIndex={0}
            className="group cursor-grab outline-none active:cursor-grabbing"
            transform={`translate(${item.x} ${item.y})`}
            onFocus={() => onSelect(item.id)}
            onClick={() => onSelect(item.id)}
            onPointerDown={(event) => {
              event.stopPropagation()
              if (event.button !== 0 || drag.current) return

              onSelect(item.id)
              event.currentTarget.focus()
              event.currentTarget.setPointerCapture(event.pointerId)
              drag.current = {
                id: item.id,
                pointerId: event.pointerId,
                start: position(event),
                origin: { x: item.x, y: item.y },
              }
            }}
            onKeyDown={(event) => {
              const direction = steps[event.key]
              if (direction) {
                event.preventDefault()
                const distance = event.shiftKey ? step * 4 : step
                onMove(
                  item.id,
                  constrainPoint({
                    x: item.x + direction.x * distance,
                    y: item.y + direction.y * distance,
                  })
                )
              } else if (event.key === "Enter" || event.key === " ") {
                event.preventDefault()
                onSelect(item.id)
              } else if (event.key === "Delete" || event.key === "Backspace") {
                event.preventDefault()
                onRemove(item.id)
              }
            }}
          >
            {item.kind === "backdrop" && (
              <rect
                x="-82"
                y="-5"
                width="164"
                height="10"
                rx="5"
                fill={color}
                fillOpacity=".35"
                stroke={color}
                transform={`rotate(${item.angle})`}
              />
            )}
            <circle
              data-selection=""
              r="25"
              fill="transparent"
              stroke="#fff"
              strokeWidth="2"
              opacity={selected ? 1 : 0}
              className="group-focus-visible:opacity-100"
            />
            <circle r="20" fill="#1c2739" stroke={color} strokeWidth="1.7" />
            <Icon
              aria-hidden="true"
              x={-12}
              y={-12}
              width={24}
              height={24}
              color={color}
            />
            <MarkerLabel x={item.x} label={label} />
          </g>
        )
      })}
    </svg>
  )
}
