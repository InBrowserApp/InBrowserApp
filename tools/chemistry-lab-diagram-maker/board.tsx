import { useId, useState } from "react"
import type { KeyboardEvent, PointerEvent, Ref } from "react"

import {
  height,
  place,
  size,
  width,
  type Diagram,
  type Item,
  type Point,
} from "./core/diagram"
import { equipment, type Equipment } from "./core/equipment"
import type English from "./messages/en.json"

export type Messages = Omit<typeof English, "article">

export function EquipmentDrawing({
  kind,
  palette = false,
}: {
  kind: Equipment
  palette?: boolean
}) {
  const shape = equipment[kind]
  return (
    <>
      {"fill" in shape && (
        <path d={shape.fill} fill="#0ea5e9" fillOpacity=".16" />
      )}
      <path
        d={shape.outline}
        fill="none"
        stroke="currentColor"
        strokeWidth={palette ? 1.35 : 2.7}
        vectorEffect={palette ? "non-scaling-stroke" : undefined}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  )
}

type Drag = {
  pointer: number
  id: number
  offset: Point
  origin: Point
  preview: Point | null
}
const arrows: Record<string, Point> = {
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
}

type BoardProps = {
  diagram: Diagram
  selected: number | null
  messages: Messages
  drawingRef: Ref<SVGGElement>
  select: (id: number | null) => void
  move: (id: number, point: Point) => void
  remove: (id: number) => void
}

function boardPoint(event: PointerEvent<SVGSVGElement>): Point {
  const matrix = event.currentTarget.getScreenCTM()!.inverse()
  return new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix)
}

function shouldMove(drag: Drag, event: PointerEvent<SVGSVGElement>) {
  return (
    Math.hypot(event.clientX - drag.origin.x, event.clientY - drag.origin.y) > 6
  )
}

function dragPosition(drag: Drag, event: PointerEvent<SVGSVGElement>): Point {
  const point = boardPoint(event)
  return { x: point.x + drag.offset.x, y: point.y + drag.offset.y }
}

export function Board({
  diagram,
  selected,
  messages,
  drawingRef,
  select,
  move,
  remove,
}: BoardProps) {
  const grid = useId()
  const help = useId()
  const [drag, setDrag] = useState<Drag | null>(null)

  function pointerDown(event: PointerEvent<SVGSVGElement>) {
    if (event.button !== 0 || drag) return
    const target = (event.target as Element).closest<SVGGElement>(
      "[data-piece]"
    )
    if (!target) {
      select(null)
      return
    }
    const item = diagram.find(({ id }) => id === Number(target.dataset.piece))!
    select(item.id)
    target.focus({ preventScroll: true })
    event.currentTarget.setPointerCapture(event.pointerId)
    const point = boardPoint(event)
    setDrag({
      pointer: event.pointerId,
      id: item.id,
      offset: { x: item.x - point.x, y: item.y - point.y },
      origin: { x: event.clientX, y: event.clientY },
      preview: null,
    })
  }

  function pointerMove(event: PointerEvent<SVGSVGElement>) {
    if (drag?.pointer !== event.pointerId) return
    const preview = shouldMove(drag, event) ? dragPosition(drag, event) : null
    setDrag({ ...drag, preview })
  }

  function pointerUp(event: PointerEvent<SVGSVGElement>) {
    if (drag?.pointer !== event.pointerId) return
    if (shouldMove(drag, event)) move(drag.id, dragPosition(drag, event))
    setDrag(null)
  }

  function cancelDrag({ pointerId }: PointerEvent<SVGSVGElement>) {
    setDrag((active) => (active?.pointer === pointerId ? null : active))
  }

  function keyDown(event: KeyboardEvent<SVGGElement>, item: Item) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault()
      select(item.id)
    } else if (event.key === "Delete" || event.key === "Backspace") {
      event.preventDefault()
      remove(item.id)
    } else if (Object.hasOwn(arrows, event.key)) {
      event.preventDefault()
      const direction = arrows[event.key]!
      const step = event.shiftKey ? 24 : 6
      select(item.id)
      move(item.id, {
        x: item.x + step * direction.x,
        y: item.y + step * direction.y,
      })
    } else if (event.key === "Escape") {
      select(null)
    }
  }

  return (
    <>
      <p id={help} className="px-4 pt-3 pb-2 text-sm text-muted-foreground">
        {messages.hint} <span className="sr-only">{messages.keyboardHint}</span>
      </p>
      <svg
        role="group"
        aria-label={messages.board}
        aria-describedby={help}
        viewBox={`0 0 ${width} ${height}`}
        className="block h-auto w-full touch-none select-none"
        onPointerDown={pointerDown}
        onPointerMove={pointerMove}
        onPointerUp={pointerUp}
        onPointerCancel={cancelDrag}
        onLostPointerCapture={cancelDrag}
      >
        <defs>
          <pattern
            id={grid}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <circle
              cx="12"
              cy="12"
              r="1.4"
              className="fill-muted-foreground/25"
            />
          </pattern>
        </defs>
        <rect width={width} height={height} fill={`url(#${grid})`} />
        <g ref={drawingRef}>
          {diagram.map((saved) => {
            const item =
              drag?.id === saved.id && drag.preview
                ? place(saved, drag.preview)
                : saved
            const bounds = size(item)
            const label = item.label.trim()
            const labelWidth = Math.min(
              220,
              Math.min(item.x, width - item.x) * 2 - 12
            )
            return (
              <g
                key={item.id}
                data-piece={item.id}
                transform={`translate(${item.x} ${item.y})`}
                role="button"
                aria-label={label || messages[item.kind]}
                aria-pressed={item.id === selected}
                tabIndex={0}
                className="group cursor-grab outline-none active:cursor-grabbing"
                onClick={() => select(item.id)}
                onKeyDown={(event) => keyDown(event, item)}
              >
                <rect
                  data-editor=""
                  x={-bounds.width / 2 - 5}
                  y={-bounds.height / 2 - 5}
                  width={bounds.width + 10}
                  height={bounds.height + 10}
                  rx="6"
                  fill="none"
                  pointerEvents="none"
                  strokeWidth="2"
                  strokeDasharray="5 4"
                  className={
                    item.id === selected
                      ? "stroke-primary/70"
                      : "stroke-transparent group-focus-visible:stroke-primary/70"
                  }
                />
                <g transform={`rotate(${item.angle})`}>
                  <path
                    data-editor=""
                    d={equipment[item.kind].outline}
                    fill={
                      item.kind === "stand" || item.kind === "clamp"
                        ? "none"
                        : "transparent"
                    }
                    stroke="transparent"
                    strokeWidth="22"
                  />
                  <EquipmentDrawing kind={item.kind} />
                </g>
                {label && (
                  <text
                    y={bounds.height / 2 + 18}
                    textAnchor="middle"
                    fill="currentColor"
                    fontFamily="system-ui, sans-serif"
                    fontSize="15"
                    textLength={
                      label.length * 8 > labelWidth ? labelWidth : undefined
                    }
                    lengthAdjust="spacingAndGlyphs"
                    style={{ unicodeBidi: "plaintext" }}
                  >
                    {label}
                  </text>
                )}
              </g>
            )
          })}
        </g>
      </svg>
    </>
  )
}

export function diagramSvg(drawing: SVGGElement) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg")
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`)
  svg.setAttribute("width", String(width))
  svg.setAttribute("height", String(height))
  svg.setAttribute("color", "#17252e")
  const copy = drawing.cloneNode(true) as SVGGElement
  copy.querySelectorAll("[data-editor]").forEach((node) => node.remove())
  copy.querySelectorAll("[data-piece]").forEach((node) => {
    for (const attribute of [
      "data-piece",
      "class",
      "role",
      "aria-pressed",
      "aria-label",
      "tabindex",
    ])
      node.removeAttribute(attribute)
  })
  svg.append(copy)
  return new XMLSerializer().serializeToString(svg)
}
