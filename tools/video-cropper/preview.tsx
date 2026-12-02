import { useEffect, useRef } from "react"
import { ImageCrop } from "@workspace/ui/components/ui/image-crop"
import { rotatedSize } from "./geometry"
import type { Crop, Rotation, Size } from "./geometry"
import type englishMessages from "./messages/en.json"

export type Frame = {
  picture: CanvasImageSource
  size: Size
  duration?: number
}

export function CropPreview({
  frame,
  time,
  rotation,
  crop,
  aspect,
  disabled,
  onCrop,
  messages: m,
}: {
  frame: Frame
  time: number
  rotation: Rotation
  crop: Crop
  aspect?: number
  disabled: boolean
  onCrop: (next: Crop) => void
  messages: typeof englishMessages
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const size = rotatedSize(frame.size, rotation)
  const scale = Math.min(1, 1280 / Math.max(size.width, size.height))
  const width = Math.max(1, Math.round(size.width * scale))
  const height = Math.max(1, Math.round(size.height * scale))

  useEffect(() => {
    const ctx = canvas.current?.getContext("2d")
    if (!ctx) return
    const drawn = rotatedSize({ width, height }, rotation)
    ctx.resetTransform()
    ctx.clearRect(0, 0, width, height)
    ctx.translate(width / 2, height / 2)
    ctx.rotate((rotation * Math.PI) / 180)
    ctx.drawImage(
      frame.picture,
      -drawn.width / 2,
      -drawn.height / 2,
      drawn.width,
      drawn.height
    )
    // Time invalidates the canvas after a native video seek has finished.
  }, [frame, time, rotation, width, height])

  return (
    <div
      dir="ltr"
      className="flex min-h-52 items-center justify-center rounded-lg border bg-muted/30 p-3"
    >
      <ImageCrop
        crop={crop}
        aspect={aspect}
        onChange={(_, next) => onCrop(next)}
        disabled={disabled}
        keepSelection
        ruleOfThirds
        ariaLabels={{
          cropArea: m.cropArea,
          nwDragHandle: m.cropHandle,
          nDragHandle: m.cropHandle,
          neDragHandle: m.cropHandle,
          eDragHandle: m.cropHandle,
          seDragHandle: m.cropHandle,
          sDragHandle: m.cropHandle,
          swDragHandle: m.cropHandle,
          wDragHandle: m.cropHandle,
        }}
      >
        <canvas
          ref={canvas}
          width={width}
          height={height}
          role="img"
          aria-label={m.preview}
          className="block h-auto max-h-[25rem] w-auto max-w-full touch-none object-contain"
        />
      </ImageCrop>
    </div>
  )
}
