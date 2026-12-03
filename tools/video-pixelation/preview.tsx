import { useEffect, useRef } from "react"
import { ImageCrop } from "@workspace/ui/components/ui/image-crop"
import { mosaicRegion } from "./geometry"
import { movingRegion } from "./motion"
import type { FrameSize } from "@workspace/local-media/frame"
import type { Box } from "./geometry"
import type englishMessages from "./messages/en.json"

export type Frame = {
  picture: CanvasImageSource
  size: FrameSize
  duration?: number
}

export function MosaicPreview({
  frame,
  time,
  box,
  moving,
  blockSize,
  disabled,
  onBox,
  messages: m,
}: {
  frame: Frame
  time: number
  box: Box
  moving: boolean
  blockSize: number
  disabled: boolean
  onBox: (box: Box) => void
  messages: typeof englishMessages
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const patch = useRef<HTMLCanvasElement>(null)
  const scale = Math.min(
    1,
    1280 / Math.max(frame.size.width, frame.size.height)
  )
  const width = Math.max(1, Math.round(frame.size.width * scale))
  const height = Math.max(1, Math.round(frame.size.height * scale))

  useEffect(() => {
    const surface = canvas.current
    const context = surface?.getContext("2d")
    if (!surface || !context) return
    const region = (moving ? movingRegion : mosaicRegion)(
      box,
      frame.size,
      blockSize
    )
    const x = (region.x * width) / frame.size.width
    const y = (region.y * height) / frame.size.height
    const w = (region.width * width) / frame.size.width
    const h = (region.height * height) / frame.size.height
    context.imageSmoothingEnabled = true
    context.drawImage(frame.picture, 0, 0, width, height)
    patch.current ??= document.createElement("canvas")
    const tiles = patch.current
    tiles.width = region.columns
    tiles.height = region.rows
    const small = tiles.getContext("2d")
    if (!small) return
    small.imageSmoothingQuality = "high"
    small.drawImage(surface, x, y, w, h, 0, 0, tiles.width, tiles.height)
    context.imageSmoothingEnabled = false
    context.drawImage(tiles, x, y, w, h)
    // A native seek updates the pixels drawn from the same video element.
  }, [frame, time, width, height, box, moving, blockSize])

  return (
    <div
      dir="ltr"
      className="flex min-h-52 items-center justify-center rounded-lg border bg-muted/30 p-3"
    >
      <ImageCrop
        className={String.raw`[&_.ReactCrop\_\_crop-mask]:opacity-0`}
        crop={box}
        onChange={(_, next) => onBox(next)}
        disabled={disabled}
        keepSelection
        ariaLabels={{
          cropArea: m.area,
          nwDragHandle: m.resize,
          nDragHandle: m.resize,
          neDragHandle: m.resize,
          eDragHandle: m.resize,
          seDragHandle: m.resize,
          sDragHandle: m.resize,
          swDragHandle: m.resize,
          wDragHandle: m.resize,
        }}
      >
        <canvas
          ref={canvas}
          width={width}
          height={height}
          role="img"
          aria-label={m.frame}
          className="block h-auto max-h-[25rem] w-auto max-w-full touch-none object-contain"
        />
      </ImageCrop>
    </div>
  )
}
