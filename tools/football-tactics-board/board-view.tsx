import { useEffect, useId, useRef, useState } from "react"
import type { KeyboardEvent, PointerEvent } from "react"
import {
  BOARD_HEIGHT,
  BOARD_WIDTH,
  MIN_ARROW_LENGTH,
  PADDING,
  boardPoint,
  clampPoint,
  hitArrow,
  isArrowMode,
  moveMarker,
} from "./core/board"
import type {
  Arrow,
  ArrowKind,
  Board,
  Marker,
  MarkerKind,
  Mode,
  Point,
} from "./core/board"
import type { Messages } from "./messages"
import { EXPORT_SCALE, drawBoard } from "./render"
import type { Path } from "./render"

const KEYS: Record<string, Point> = {
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
}
const TARGET =
  "absolute grid size-6 -translate-x-1/2 -translate-y-1/2 cursor-grab touch-none place-items-center rounded-full outline-offset-1 active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-white sm:size-8"

type Gesture = { pointer: number; preview: Point | null } & (
  | { type: "move"; marker: Marker; offset: Point }
  | { type: "place"; kind: MarkerKind }
  | { type: "draw"; kind: ArrowKind; from: Point }
)

function coordinates({ x, y }: Point) {
  return {
    left: `${((x + PADDING) / BOARD_WIDTH) * 100}%`,
    top: `${((y + PADDING) / BOARD_HEIGHT) * 100}%`,
  }
}

function pointerPosition(event: PointerEvent<HTMLDivElement>) {
  return boardPoint(
    { x: event.clientX, y: event.clientY },
    event.currentTarget.getBoundingClientRect()
  )
}

function withOffset(point: Point, offset: Point): Point {
  return { x: point.x + offset.x, y: point.y + offset.y }
}

function markerName(marker: Marker, messages: Messages) {
  if (marker.kind === "ball") return messages.ball
  return messages.playerName
    .replace("{team}", messages[marker.kind])
    .replace("{number}", String(marker.number))
}

export function BoardView({
  board,
  selected,
  mode,
  messages: m,
  select,
  onMove,
  onPlace,
  onArrow,
  onRemove,
}: {
  board: Board
  selected: number | null
  mode: Mode
  messages: Messages
  select: (id: number | null) => void
  onMove: (id: number, point: Point) => void
  onPlace: (kind: MarkerKind, point: Point) => void
  onArrow: (path: Path) => void
  onRemove: (id: number) => void
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(900)
  const [gesture, setGesture] = useState<Gesture | null>(null)
  const [anchor, setAnchor] = useState<Point | null>(null)
  const hintId = useId()
  const radius = Math.max(2.4, (8.5 * BOARD_WIDTH) / width)
  const visual =
    gesture?.type === "move" && gesture.preview
      ? moveMarker(board, gesture.marker.id, gesture.preview)
      : board

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      if (entry && entry.contentRect.width > 0)
        setWidth(entry.contentRect.width)
    })
    observer.observe(stage.current!)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    setGesture(null)
    setAnchor(null)
  }, [mode, board])

  useEffect(() => {
    const context = canvas.current?.getContext("2d")
    if (!context) return
    const preview =
      gesture?.type === "draw" && gesture.preview
        ? { kind: gesture.kind, from: gesture.from, to: gesture.preview }
        : null
    drawBoard(context, visual, { radius, selected, preview, anchor })
  }, [visual, gesture, radius, selected, anchor])

  function pointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || gesture) return
    const point = pointerPosition(event)
    const basis = { pointer: event.pointerId, preview: null }
    if (mode === "move") {
      const target = (event.target as Element).closest<HTMLButtonElement>(
        "[data-marker]"
      )
      const marker = board.markers.find(
        (item) => item.id === Number(target?.dataset.marker)
      )
      if (!marker) {
        select(
          hitArrow(board.arrows, point, (9 * BOARD_WIDTH) / width)?.id ?? null
        )
        return
      }
      select(marker.id)
      target?.focus({ preventScroll: true })
      setGesture({
        ...basis,
        type: "move",
        marker,
        offset: { x: marker.point.x - point.x, y: marker.point.y - point.y },
      })
    } else if (isArrowMode(mode)) {
      setGesture({
        ...basis,
        type: "draw",
        kind: mode,
        from: anchor ?? clampPoint(point),
      })
    } else {
      setGesture({ ...basis, type: "place", kind: mode })
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function pointerMove(event: PointerEvent<HTMLDivElement>) {
    if (gesture?.pointer !== event.pointerId || gesture.type === "place") return
    const point = pointerPosition(event)
    setGesture({
      ...gesture,
      preview:
        gesture.type === "move"
          ? withOffset(point, gesture.offset)
          : clampPoint(point),
    })
  }

  function pointerUp(event: PointerEvent<HTMLDivElement>) {
    if (gesture?.pointer !== event.pointerId) return
    const point = pointerPosition(event)
    if (gesture.type === "move") {
      const next = clampPoint(withOffset(point, gesture.offset))
      const { x, y } = gesture.marker.point
      if (Math.hypot(next.x - x, next.y - y) >= 0.5)
        onMove(gesture.marker.id, next)
    } else if (gesture.type === "place") {
      onPlace(gesture.kind, point)
    } else {
      const to = clampPoint(point)
      const { from, kind } = gesture
      if (Math.hypot(to.x - from.x, to.y - from.y) < MIN_ARROW_LENGTH)
        setAnchor(from)
      else {
        onArrow({ kind, from, to })
        setAnchor(null)
      }
    }
    setGesture(null)
  }

  function cancel({ pointerId }: PointerEvent<HTMLDivElement>) {
    setGesture((active) => (active?.pointer === pointerId ? null : active))
  }

  function itemKey(
    event: KeyboardEvent<HTMLButtonElement>,
    item: Marker | Arrow
  ) {
    if (event.key === "Delete" || event.key === "Backspace") {
      event.preventDefault()
      onRemove(item.id)
      return
    }
    if (!("point" in item) || !Object.hasOwn(KEYS, event.key)) return
    event.preventDefault()
    const step = event.shiftKey ? 5 : 1
    const offset = KEYS[event.key]!
    select(item.id)
    onMove(
      item.id,
      withOffset(item.point, { x: offset.x * step, y: offset.y * step })
    )
  }

  const hint =
    mode === "move"
      ? m.moveHint
      : isArrowMode(mode)
        ? anchor
          ? m.endHint
          : m.drawHint
        : m.placeHint

  return (
    <div className="grid min-w-0 gap-2">
      <p id={hintId} className="text-sm text-muted-foreground">
        <span aria-live="polite">{hint}</span>
        <span className="sr-only"> {m.keyboardHint}</span>
      </p>
      <div
        ref={stage}
        dir="ltr"
        role="group"
        aria-label={m.pitch}
        aria-describedby={hintId}
        className={`relative w-full overflow-hidden rounded-xl bg-[#104a35] ${mode === "move" ? "touch-pan-y" : "touch-none"}`}
        style={{ aspectRatio: `${BOARD_WIDTH} / ${BOARD_HEIGHT}` }}
        onPointerDown={pointerDown}
        onPointerMove={pointerMove}
        onPointerUp={pointerUp}
        onPointerCancel={cancel}
        onLostPointerCapture={cancel}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setAnchor(null)
            select(null)
          }
        }}
      >
        <canvas
          ref={canvas}
          aria-hidden="true"
          width={BOARD_WIDTH * EXPORT_SCALE}
          height={BOARD_HEIGHT * EXPORT_SCALE}
          className="pointer-events-none size-full"
        />
        {visual.markers.map((marker) => (
          <button
            key={marker.id}
            type="button"
            data-marker={marker.id}
            aria-label={markerName(marker, m)}
            aria-pressed={selected === marker.id}
            className={TARGET}
            style={coordinates(marker.point)}
            tabIndex={mode === "move" ? 0 : -1}
            onClick={() => {
              if (mode === "move") select(marker.id)
            }}
            onKeyDown={(event) => itemKey(event, marker)}
          />
        ))}
        {board.arrows.map((arrow, index) => (
          <button
            key={arrow.id}
            type="button"
            aria-label={m.arrowName
              .replace("{kind}", m[arrow.kind])
              .replace("{number}", String(index + 1))}
            aria-pressed={selected === arrow.id}
            className={`${TARGET} pointer-events-none`}
            style={coordinates({
              x: (arrow.from.x + arrow.to.x) / 2,
              y: (arrow.from.y + arrow.to.y) / 2,
            })}
            tabIndex={mode === "move" ? 0 : -1}
            onClick={() => select(arrow.id)}
            onKeyDown={(event) => itemKey(event, arrow)}
          />
        ))}
      </div>
    </div>
  )
}
