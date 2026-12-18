import { useId, useLayoutEffect, useRef, type RefObject } from "react"
import {
  crop,
  type Frame,
  paint,
  type Photo,
  type Size,
  type centered,
} from "./core/collage"
import type english from "./messages/en.json"

const moves: Record<string, [number, number]> = {
  ArrowLeft: [5, 0],
  ArrowRight: [-5, 0],
  ArrowUp: [0, 5],
  ArrowDown: [0, -5],
}
function clamp(n: number) {
  return Math.min(100, Math.max(0, n))
}

export function Preview({
  photos,
  size,
  cells,
  background,
  selected,
  select,
  busy,
  adjust,
  canvas,
  label,
  m,
}: {
  photos: Photo[]
  size: Size
  cells: Frame[]
  background: string
  selected: number
  select: (index: number) => void
  busy: boolean
  adjust: (index: number, patch: Partial<typeof centered>) => void
  canvas: RefObject<HTMLCanvasElement | null>
  label: (i: number) => string
  m: typeof english
}) {
  const hint = useId()
  const drag = useRef<{
    ratio: number
    id: number
    left: number
    top: number
    x: number
    y: number
  } | null>(null)

  useLayoutEffect(() => {
    paint(canvas.current!, photos, cells, background)
  }, [photos, canvas, cells, background])
  return (
    <div className="grid min-w-0 content-start gap-3">
      <div
        className="relative mx-auto w-full shadow-sm outline outline-border"
        style={{ maxWidth: (540 * size.width) / size.height }}
        dir="ltr"
      >
        <canvas
          ref={canvas}
          width={size.width}
          height={size.height}
          className="block w-full"
          aria-hidden="true"
        />
        {cells.map((cell, i) => {
          const photo = photos[i]!
          const { travelX, travelY } = crop(photo, cell)
          return (
            <button
              key={i}
              type="button"
              aria-pressed={i === selected}
              aria-label={label(i) + " · " + photo.name}
              aria-describedby={hint}
              className="absolute cursor-grab touch-none select-none focus-visible:z-10 focus-visible:shadow-[inset_0_0_0_8px_white] focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-black active:cursor-grabbing aria-pressed:shadow-[inset_0_0_0_2px_white,inset_0_0_0_4px_#2563eb]"
              style={{
                left: (cell.left * 100) / size.width + "%",
                top: (cell.top * 100) / size.height + "%",
                width: (cell.width * 100) / size.width + "%",
                height: (cell.height * 100) / size.height + "%",
              }}
              onClick={() => select(i)}
              onPointerDown={(e) => {
                if (!e.isPrimary || e.button !== 0 || busy) return
                e.currentTarget.setPointerCapture(e.pointerId)
                drag.current = {
                  id: e.pointerId,
                  ratio:
                    size.width / canvas.current!.getBoundingClientRect().width,
                  left: e.clientX,
                  top: e.clientY,
                  x: photo.x,
                  y: photo.y,
                }
                select(i)
              }}
              onLostPointerCapture={() => {
                drag.current = null
              }}
              onPointerMove={(e) => {
                const start = drag.current
                if (!start || start.id !== e.pointerId || busy) return
                adjust(i, {
                  x: travelX
                    ? clamp(
                        start.x -
                          ((e.clientX - start.left) * start.ratio * 100) /
                            travelX
                      )
                    : start.x,
                  y: travelY
                    ? clamp(
                        start.y -
                          ((e.clientY - start.top) * start.ratio * 100) /
                            travelY
                      )
                    : start.y,
                })
              }}
              onKeyDown={(e) => {
                const delta = moves[e.key]
                if (!delta) return
                e.preventDefault()
                select(i)
                adjust(i, {
                  x: travelX ? clamp(photo.x + delta[0]) : photo.x,
                  y: travelY ? clamp(photo.y + delta[1]) : photo.y,
                })
              }}
            />
          )
        })}
      </div>
      <p className="text-sm text-muted-foreground" id={hint}>
        {m.instruction}
      </p>
    </div>
  )
}
