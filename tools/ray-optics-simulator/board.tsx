import {
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type RefObject,
} from "react"

import { PartMark, RayDrawing } from "./drawing"
import {
  height,
  movePart,
  width,
  type Part,
  type Point,
  type Scene,
} from "./core/scene"
import type Messages from "./messages/en.json"

type Drag = {
  item: Part
  pointerId: number
  start: Point
  clientStart: Point
}

type Props = {
  board: RefObject<SVGSVGElement | null>
  scene: Scene
  selected: number | null
  showGrid: boolean
  showGuides: boolean
  messages: typeof Messages
  onSelect: (id: number | null) => void
  onUpdate: (id: number, changes: Point) => void
  onRemove: (id: number) => void
}

const arrows: Record<string, Point> = {
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
}

function position(board: SVGSVGElement, { clientX, clientY }: PointerEvent) {
  return new DOMPoint(clientX, clientY).matrixTransform(
    board.getScreenCTM()!.inverse()
  )
}

function moveFromPointer(
  board: SVGSVGElement,
  drag: Drag,
  event: PointerEvent
) {
  const { clientX, clientY } = event
  if (
    Math.hypot(clientX - drag.clientStart.x, clientY - drag.clientStart.y) < 4
  ) {
    return drag.item
  }
  const point = position(board, event)
  return movePart(drag.item, {
    x: drag.item.x + point.x - drag.start.x,
    y: drag.item.y + point.y - drag.start.y,
  })
}

export function Board({
  board,
  scene,
  selected,
  showGrid,
  showGuides,
  messages,
  onSelect,
  onUpdate,
  onRemove,
}: Props) {
  const grid = useId()
  const paper = useId()
  const drag = useRef<Drag | null>(null)
  const [preview, setPreview] = useState<Part | null>(null)
  const visible = preview
    ? scene.map((item) =>
        item.id === preview.id ? { ...item, x: preview.x, y: preview.y } : item
      )
    : scene

  function start(event: PointerEvent<SVGGElement>, item: Part) {
    if (event.button !== 0 || drag.current) return
    event.stopPropagation()
    onSelect(item.id)
    event.currentTarget.focus({ preventScroll: true })
    const svg = board.current!
    svg.setPointerCapture(event.pointerId)
    drag.current = {
      item,
      start: position(svg, event),
      clientStart: { x: event.clientX, y: event.clientY },
      pointerId: event.pointerId,
    }
  }

  function move(event: PointerEvent<SVGSVGElement>) {
    const active = drag.current
    if (active?.pointerId === event.pointerId) {
      setPreview(moveFromPointer(event.currentTarget, active, event))
    }
  }

  function cancel(event: PointerEvent<SVGSVGElement>) {
    if (drag.current?.pointerId !== event.pointerId) return
    drag.current = null
    setPreview(null)
  }

  function drop(event: PointerEvent<SVGSVGElement>) {
    const active = drag.current
    if (active?.pointerId !== event.pointerId) return
    const next = moveFromPointer(event.currentTarget, active, event)
    if (next !== active.item) onUpdate(next.id, { x: next.x, y: next.y })
    cancel(event)
  }

  function press(event: KeyboardEvent<SVGGElement>, item: Part) {
    const step = Object.hasOwn(arrows, event.key)
      ? arrows[event.key]
      : undefined
    if (step) {
      event.preventDefault()
      const distance = event.shiftKey ? 20 : 4
      const next = movePart(item, {
        x: item.x + step.x * distance,
        y: item.y + step.y * distance,
      })
      if (next !== item) onUpdate(next.id, { x: next.x, y: next.y })
    } else if (event.key === "Delete" || event.key === "Backspace") {
      event.preventDefault()
      onRemove(item.id)
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault()
      onSelect(item.id)
    }
  }

  return (
    <svg
      ref={board}
      viewBox={`0 0 ${width} ${height}`}
      aria-label={messages.diagram}
      role="group"
      tabIndex={-1}
      className="block w-full touch-none outline-none select-none"
      onPointerDown={(event) => {
        if (event.button === 0) onSelect(null)
      }}
      onPointerMove={move}
      onPointerUp={drop}
      onPointerCancel={cancel}
      onLostPointerCapture={cancel}
    >
      <rect width={width} height={height} fill="#fff" />
      <defs>
        <clipPath id={paper}>
          <rect width={width} height={height} />
        </clipPath>
        {showGrid && (
          <pattern
            id={grid}
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path d="M0 20V0H20" fill="none" stroke="#dfe7ee" strokeWidth="1" />
          </pattern>
        )}
      </defs>
      {showGrid && (
        <rect width={width} height={height} fill={`url(#${grid})`} />
      )}
      <g clipPath={`url(#${paper})`}>
        <RayDrawing scene={visible} showGuides={showGuides} />
        {visible.map((item) => (
          <g
            key={item.id}
            transform={`translate(${item.x} ${item.y}) rotate(${-item.angle})`}
            role="button"
            tabIndex={0}
            aria-label={messages[item.kind]}
            aria-pressed={item.id === selected}
            className="group/part cursor-grab outline-none active:cursor-grabbing"
            onFocus={() => onSelect(item.id)}
            onPointerDown={(event) => start(event, item)}
            onKeyDown={(event) => press(event, item)}
          >
            <g data-editor="">
              <rect
                x="-19"
                y={-Math.max(22, item.size / 2 + 6)}
                width="38"
                height={Math.max(44, item.size + 12)}
                rx="8"
                fill="transparent"
                stroke="transparent"
                strokeWidth="8"
                vectorEffect="non-scaling-stroke"
              />
              <circle
                r="17"
                stroke="#2563eb"
                strokeWidth="1.6"
                strokeDasharray="3 3"
                fill="#dbeafe"
                fillOpacity=".6"
                className={
                  item.id === selected
                    ? ""
                    : "opacity-0 group-focus-visible/part:opacity-100"
                }
                pointerEvents="none"
              />
            </g>
            <PartMark kind={item.kind} size={item.size} />
          </g>
        ))}
      </g>
    </svg>
  )
}
