/* oxlint-disable jsx-a11y/no-noninteractive-tabindex -- The preview supports keyboard drawing. */
import {
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react"
import { cn } from "@workspace/ui/lib/utils"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import { clamp, rectangle, type Cover, type Point, type Rect } from "./regions"

const moves: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
}

function bounds({ left, right, top, bottom }: Rect) {
  return {
    left: `${left * 100}%`,
    top: `${top * 100}%`,
    width: `${(right - left) * 100}%`,
    height: `${(bottom - top) * 100}%`,
  }
}

export function Stage({
  file,
  covers,
  original,
  highlighted,
  label,
  hint,
  zoomed,
  panning,
  onCover,
}: {
  file: File
  covers: readonly Cover[]
  original: boolean
  highlighted: number | null
  label: string
  hint: string
  zoomed: boolean
  panning: boolean
  onCover: (cover: Cover) => void
}) {
  const url = useObjectUrl(file)
  const hintId = useId()
  const pointerStart = useRef<Point | null>(null)
  const scrollStart = useRef<{
    x: number
    y: number
    left: number
    top: number
  } | null>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const [draft, setDraft] = useState<Rect | null>(null)
  const [keyboardStart, setKeyboardStart] = useState<Point | null>(null)
  const [cursor, setCursor] = useState<Point | null>(null)

  function position(event: PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect()
    return {
      x: clamp((event.clientX - box.left) / box.width),
      y: clamp((event.clientY - box.top) / box.height),
    }
  }

  function add(a: Point, b: Point) {
    const rect = rectangle(a, b)
    if (rect.right > rect.left && rect.bottom > rect.top) {
      onCover({ kind: "manual", rect })
    }
  }

  function cancel() {
    pointerStart.current = null
    scrollStart.current = null
    setKeyboardStart(null)
    setCursor(null)
    setDraft(null)
  }

  function keyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    const point = cursor ?? { x: 0.5, y: 0.5 }
    const move = moves[event.key]
    if (move) {
      event.preventDefault()
      const box = event.currentTarget.getBoundingClientRect()
      const step = event.shiftKey ? 20 : 4
      setCursor({
        x: clamp(point.x + (move[0] * step) / box.width),
        y: clamp(point.y + (move[1] * step) / box.height),
      })
    } else if (event.key === "Enter") {
      event.preventDefault()
      if (keyboardStart) {
        add(keyboardStart, point)
        setKeyboardStart(null)
      } else {
        setCursor(point)
        setKeyboardStart(point)
      }
    } else if (event.key === "Escape") {
      cancel()
    }
  }

  const keyboardDraft =
    keyboardStart && cursor ? rectangle(keyboardStart, cursor) : null
  const drawing = draft ?? keyboardDraft

  return (
    <>
      <div
        ref={viewport}
        dir="ltr"
        className={cn(
          "min-w-0 rounded-lg border bg-muted/40 p-2 sm:p-3",
          zoomed ? "max-h-[65vh] overflow-auto" : "flex justify-center"
        )}
        tabIndex={panning ? 0 : undefined}
        aria-label={panning ? label : undefined}
      >
        {url && (
          <div
            role="application"
            aria-label={label}
            aria-describedby={hintId}
            tabIndex={panning ? undefined : 0}
            className={cn(
              "relative rounded-sm select-none focus-visible:outline-2 focus-visible:outline-ring",
              zoomed ? "w-max max-w-none" : "max-w-full",
              panning
                ? "cursor-grab touch-auto active:cursor-grabbing"
                : "cursor-crosshair touch-none"
            )}
            onKeyDown={keyDown}
            onBlur={() => {
              setKeyboardStart(null)
              setCursor(null)
            }}
            onPointerDown={(event) => {
              if (!event.isPrimary || event.button !== 0) return
              cancel()
              if (panning) {
                if (event.pointerType !== "mouse") return
                scrollStart.current = {
                  x: event.clientX,
                  y: event.clientY,
                  left: viewport.current!.scrollLeft,
                  top: viewport.current!.scrollTop,
                }
              } else {
                pointerStart.current = position(event)
              }
              event.currentTarget.setPointerCapture(event.pointerId)
            }}
            onPointerMove={(event) => {
              if (!event.isPrimary) return
              const scroll = scrollStart.current
              if (scroll) {
                viewport.current!.scrollLeft =
                  scroll.left + scroll.x - event.clientX
                viewport.current!.scrollTop =
                  scroll.top + scroll.y - event.clientY
              } else if (pointerStart.current) {
                setDraft(rectangle(pointerStart.current, position(event)))
              }
            }}
            onPointerUp={(event) => {
              if (!event.isPrimary) return
              if (pointerStart.current)
                add(pointerStart.current, position(event))
              cancel()
            }}
            onLostPointerCapture={cancel}
          >
            <img
              src={url}
              alt={file.name}
              draggable={false}
              className={cn(
                "pointer-events-none block",
                zoomed ? "max-w-none" : "max-h-[65vh] max-w-full"
              )}
            />
            {covers.map(({ rect }, index) =>
              !original || index === highlighted ? (
                <span
                  key={index}
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute",
                    !original && "bg-black",
                    index === highlighted && "z-10 ring-2 ring-sky-400"
                  )}
                  style={bounds(rect)}
                />
              ) : null
            )}
            {drawing && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute border border-white bg-black/65 outline outline-black"
                style={bounds(drawing)}
              />
            )}
            {cursor && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-black outline outline-black"
                style={{
                  left: `${cursor.x * 100}%`,
                  top: `${cursor.y * 100}%`,
                }}
              />
            )}
          </div>
        )}
      </div>
      <p id={hintId} className="text-sm text-muted-foreground">
        {hint}
      </p>
    </>
  )
}
