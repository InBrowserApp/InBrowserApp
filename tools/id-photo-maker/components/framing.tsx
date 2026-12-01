import {
  useEffect,
  useId,
  useRef,
  type KeyboardEvent,
  type PointerEvent,
} from "react"
import type { LoadedImageSource } from "@workspace/raster-image/browser-canvas"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { RotateCcw } from "@workspace/ui/icons"
import { paintPhoto } from "../export"
import type { Rect } from "../core/layout"
import type { Messages } from "../messages"

const KEY_MOVEMENT = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
} as const

export function FramingEditor({
  crop,
  source,
  zoom,
  onShift,
  onZoom,
  onReset,
  messages: m,
  zoomText,
}: {
  crop: Rect
  source: LoadedImageSource
  zoom: number
  onShift: (x: number, y: number) => void
  onZoom: (zoom: number) => void
  onReset: () => void
  messages: Messages
  zoomText: string
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const drag = useRef<{
    id: number
    x: number
    y: number
    moved: boolean
  } | null>(null)
  const help = useId()
  const slider = useId()
  const ratio = crop.width / crop.height
  const displayWidth = Math.min(420, 320 * ratio)
  const previewWidth = Math.round(displayWidth * 2)
  const previewHeight = Math.round(previewWidth / ratio)

  useEffect(() => {
    const context = canvas.current?.getContext("2d")
    if (!context) return
    context.imageSmoothingQuality = "high"
    paintPhoto(context, source, crop, {
      x: 0,
      y: 0,
      width: previewWidth,
      height: previewHeight,
    })
  }, [crop, previewHeight, previewWidth, source])

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (drag.current || event.button !== 0) return
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      moved: false,
    }
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current
    if (start?.id !== event.pointerId) return
    const x = event.clientX - start.x
    const y = event.clientY - start.y
    if (!start.moved && Math.hypot(x, y) < 4) return
    const { width, height } = event.currentTarget.getBoundingClientRect()
    onShift(x / width, y / height)
    drag.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      moved: true,
    }
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current
    if (start?.id !== event.pointerId || start.moved) return
    const { left, top, width, height } =
      event.currentTarget.getBoundingClientRect()
    onShift(
      0.5 - (event.clientX - left) / width,
      0.5 - (event.clientY - top) / height
    )
  }

  function moveWithKey(event: KeyboardEvent<HTMLDivElement>) {
    const movement = KEY_MOVEMENT[event.key as keyof typeof KEY_MOVEMENT]
    if (!movement) return
    event.preventDefault()
    const step = event.shiftKey ? 0.08 : 0.02
    onShift(movement[0] * step, movement[1] * step)
  }

  return (
    <div className="grid gap-3">
      <p id={help} className="text-sm text-muted-foreground">
        {m.framingHelp}
      </p>
      <div className="flex justify-center rounded-lg bg-muted/50 p-3 sm:p-4">
        <div
          role="group"
          // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The crop preview supports arrow-key panning.
          tabIndex={0}
          aria-label={m.framing}
          aria-describedby={help}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onLostPointerCapture={() => {
            drag.current = null
          }}
          onKeyDown={moveWithKey}
          className="relative cursor-grab touch-none overflow-hidden rounded-sm bg-white shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:cursor-grabbing"
          style={{ width: `min(100%, ${displayWidth}px)`, aspectRatio: ratio }}
        >
          <canvas
            ref={canvas}
            width={previewWidth}
            height={previewHeight}
            className="block size-full"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3"
            aria-hidden="true"
          >
            {Array.from({ length: 9 }, (_, index) => (
              <span
                key={index}
                className="border-e border-b border-white/35 [&:nth-child(3n)]:border-e-0 [&:nth-child(n+7)]:border-b-0"
              />
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <div className="flex min-w-36 flex-1 items-center gap-3">
          <Label htmlFor={slider}>{m.zoom}</Label>
          <input
            id={slider}
            type="range"
            min={1}
            max={4}
            step={0.01}
            value={zoom}
            aria-valuetext={zoomText}
            onChange={(event) => onZoom(event.currentTarget.valueAsNumber)}
            className="min-h-11 min-w-14 flex-1 accent-primary"
          />
          <span className="text-xs text-muted-foreground tabular-nums">
            {zoomText}
          </span>
        </div>
        <Button
          type="button"
          variant="ghost"
          onClick={onReset}
          className="h-auto min-h-11 max-w-full whitespace-normal sm:min-h-8"
        >
          <RotateCcw aria-hidden="true" />
          {m.reset}
        </Button>
      </div>
    </div>
  )
}
