import {
  useEffect,
  useId,
  useRef,
  type KeyboardEvent,
  type PointerEvent,
} from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { RotateCcw } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"
import type { Corner, Pixels, Point, Quad } from "../core/perspective"
import type { Messages } from "../messages"
import { drawPixels } from "../render"

const CORNERS = [0, 1, 2, 3] as const
const ARROWS = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
} as const

export function CornerEditor({
  input,
  quad,
  selected,
  onSelect,
  onMove,
  onReset,
  messages: m,
}: {
  input: Pixels
  quad: Quad
  selected: Corner
  onSelect: (corner: Corner) => void
  onMove: (corner: Corner, point: Point) => void
  onReset: () => void
  messages: Messages
}) {
  const stage = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const drag = useRef<{
    id: number
    offset: Point
    start: Point
    moved: boolean
    selected: boolean
  } | null>(null)
  const help = useId()
  const labels = [m.topLeft, m.topRight, m.bottomRight, m.bottomLeft]
  const aspect = input.width / input.height
  const displayWidth = Math.min(720, 440 * aspect)
  const points = quad.map(({ x, y }) => `${x} ${y}`).join(" ")

  useEffect(() => {
    const context = canvas.current?.getContext("2d")
    if (context) drawPixels(context, input)
  }, [input])

  function position(clientX: number, clientY: number) {
    const { left, top, width, height } = stage.current!.getBoundingClientRect()
    return { x: (clientX - left) / width, y: (clientY - top) / height }
  }

  function startDrag(corner: Corner, event: PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0 || drag.current) return
    const point = position(event.clientX, event.clientY)
    const current = quad[corner]
    drag.current = {
      id: event.pointerId,
      offset: { x: current.x - point.x, y: current.y - point.y },
      start: { x: event.clientX, y: event.clientY },
      moved: false,
      selected: selected === corner,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
    onSelect(corner)
  }

  function dragCorner(corner: Corner, event: PointerEvent<HTMLButtonElement>) {
    const active = drag.current
    if (active?.id !== event.pointerId) return
    if (
      !active.moved &&
      Math.hypot(
        event.clientX - active.start.x,
        event.clientY - active.start.y
      ) < 4
    )
      return
    active.moved = true
    const point = position(event.clientX, event.clientY)
    onMove(corner, {
      x: point.x + active.offset.x,
      y: point.y + active.offset.y,
    })
  }

  function finishDrag(corner: Corner, event: PointerEvent<HTMLButtonElement>) {
    const active = drag.current
    if (active?.id === event.pointerId && active.selected && !active.moved) {
      onMove(corner, position(event.clientX, event.clientY))
    }
  }

  function moveWithKey(
    corner: Corner,
    event: KeyboardEvent<HTMLButtonElement>
  ) {
    const offset = ARROWS[event.key as keyof typeof ARROWS]
    if (!offset) return
    event.preventDefault()
    onSelect(corner)
    const step = event.shiftKey ? 0.025 : 0.005
    const current = quad[corner]
    onMove(corner, {
      x: current.x + offset[0] * step,
      y: current.y + offset[1] * step,
    })
  }

  return (
    <div className="grid gap-3">
      <p id={help} className="text-sm text-muted-foreground">
        {m.cornerHelp}
      </p>
      <div className="flex justify-center rounded-lg bg-muted/50 p-4 sm:p-6">
        <div
          ref={stage}
          className="relative isolate"
          style={{ width: `min(100%, ${displayWidth}px)`, aspectRatio: aspect }}
        >
          <canvas
            ref={canvas}
            width={input.width}
            height={input.height}
            className="block size-full rounded-sm bg-white"
            aria-hidden="true"
          />
          <div
            role="presentation"
            className="absolute inset-0"
            onClick={(event) =>
              onMove(selected, position(event.clientX, event.clientY))
            }
          />
          <svg
            viewBox="0 0 1 1"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 size-full overflow-visible"
          >
            <path
              d={`M0 0 H1 V1 H0 Z M${points} Z`}
              fillRule="evenodd"
              className="fill-black/35"
            />
            <polygon
              points={points}
              fill="none"
              stroke="#fff"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          {CORNERS.map((corner) => (
            <button
              key={corner}
              type="button"
              aria-label={labels[corner]}
              aria-pressed={selected === corner}
              aria-describedby={help}
              title={labels[corner]}
              style={{
                left: `${quad[corner].x * 100}%`,
                top: `${quad[corner].y * 100}%`,
              }}
              className={cn(
                "absolute grid size-11 -translate-x-1/2 -translate-y-1/2 cursor-grab touch-none place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring active:cursor-grabbing",
                selected === corner && "z-10"
              )}
              onClick={() => onSelect(corner)}
              onPointerDown={(event) => startDrag(corner, event)}
              onPointerMove={(event) => dragCorner(corner, event)}
              onPointerUp={(event) => finishDrag(corner, event)}
              onLostPointerCapture={() => {
                drag.current = null
              }}
              onKeyDown={(event) => moveWithKey(corner, event)}
            >
              <span
                className={cn(
                  "grid size-6 place-items-center rounded-full border-2 border-white bg-zinc-800 text-xs font-semibold text-white shadow-md",
                  selected === corner && "bg-blue-600"
                )}
                aria-hidden="true"
              >
                {corner + 1}
              </span>
            </button>
          ))}
        </div>
      </div>
      <Button
        type="button"
        variant="outline"
        onClick={onReset}
        className="min-h-11 justify-self-start sm:min-h-8"
      >
        <RotateCcw aria-hidden="true" /> {m.reset}
      </Button>
    </div>
  )
}
