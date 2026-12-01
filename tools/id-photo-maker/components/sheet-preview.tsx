import { useEffect, useRef } from "react"
import type { LoadedImageSource } from "@workspace/raster-image/browser-canvas"
import { paintSheet } from "../export"
import type { Rect, Size } from "../core/layout"

export function SheetPreview({
  paper,
  photos,
  source,
  crop,
}: {
  paper: Size
  photos: Rect[]
  source: LoadedImageSource
  crop: Rect
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  const width = 380
  const height = Math.round((width * paper.height) / paper.width)

  useEffect(() => {
    const context = ref.current?.getContext("2d")
    if (!context) return
    context.imageSmoothingQuality = "high"
    paintSheet(context, { width, height }, paper, photos, source, crop)
  }, [crop, height, paper, photos, source])

  return (
    <div className="flex justify-center rounded-lg bg-muted/50 p-4">
      <canvas
        ref={ref}
        width={width}
        height={height}
        aria-hidden="true"
        className="block h-auto w-full max-w-48 bg-white shadow-sm ring-1 ring-black/10"
      />
    </div>
  )
}
