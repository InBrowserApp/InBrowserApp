import { useEffect, useRef } from "react"
import { worldBounds } from "./crop"
import type { PointerEvent } from "react"
import type { RasterPreview } from "@workspace/geospatial/geotiff"
import type { Bounds, Grid, PixelWindow } from "./crop"

type Point = [number, number]

export function CropPreview({
  preview,
  grid,
  selected,
  label,
  busy,
  onBounds,
}: {
  preview: RasterPreview
  grid: Grid
  selected: PixelWindow | null
  label: string
  busy: boolean
  onBounds: (bounds: Bounds) => void
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const drag = useRef<{ id: number; start: Point } | null>(null)
  const { width, height, pixels } = preview
  useEffect(() => {
    canvas.current
      ?.getContext("2d")
      ?.putImageData(new ImageData(pixels, width, height), 0, 0)
  }, [pixels, width, height])

  function position(event: PointerEvent<HTMLDivElement>): Point {
    const box = event.currentTarget.getBoundingClientRect()
    const fraction = (value: number) => Math.max(0, Math.min(1, value))
    return [
      fraction((event.clientX - box.left) / box.width) * grid.width,
      fraction((event.clientY - box.top) / box.height) * grid.height,
    ]
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerId !== drag.current?.id) return
    const [startX, startY] = drag.current.start
    const [x, y] = position(event)
    if (startX === x || startY === y) return
    onBounds(
      worldBounds(grid, [
        Math.min(startX, x),
        Math.min(startY, y),
        Math.abs(x - startX),
        Math.abs(y - startY),
      ])
    )
  }

  const [x, y, w, h] = selected ?? [0, 0, 0, 0]
  const percent = (value: number, size: number) => `${(value / size) * 100}%`
  return (
    <div className="flex justify-center rounded-md bg-muted p-2">
      <div
        className="relative w-full cursor-crosshair touch-none overflow-hidden rounded-sm data-[busy=true]:cursor-progress"
        data-busy={busy}
        style={{ maxWidth: `${(28 * width) / height}rem` }}
        onPointerDown={(event) => {
          if (busy || event.button !== 0 || drag.current) return
          event.currentTarget.setPointerCapture(event.pointerId)
          drag.current = { id: event.pointerId, start: position(event) }
        }}
        onPointerMove={move}
        onPointerUp={(event) => {
          move(event)
          drag.current = null
        }}
        onLostPointerCapture={() => {
          drag.current = null
        }}
      >
        <canvas
          ref={canvas}
          width={width}
          height={height}
          role="img"
          aria-label={label}
          className="block h-auto w-full"
        />
        {selected && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute border-2 border-white shadow-[0_0_0_100vmax_rgb(0_0_0_/_0.46),inset_0_0_0_1px_rgb(0_0_0_/_0.55)]"
            style={{
              left: percent(x, grid.width),
              top: percent(y, grid.height),
              width: percent(w, grid.width),
              height: percent(h, grid.height),
            }}
          />
        )}
      </div>
    </div>
  )
}
