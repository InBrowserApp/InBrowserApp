import { useDeferredValue, useEffect, useRef } from "react"
import {
  fitSize,
  warpPerspective,
  type Pixels,
  type Quad,
  type Size,
} from "../core/perspective"
import { drawPixels, type Format } from "../render"

export function ResultPreview({
  source,
  quad,
  size,
  format,
}: {
  source: Pixels
  quad: Quad
  size: Size
  format: Format
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const deferredQuad = useDeferredValue(quad)
  const fitted = fitSize(size, 520)
  const { width, height } = fitted

  useEffect(() => {
    const context = canvas.current?.getContext("2d")
    if (context)
      drawPixels(
        context,
        warpPerspective(source, deferredQuad, { width, height })
      )
  }, [source, deferredQuad, width, height])

  return (
    <div className="flex justify-center rounded-lg bg-muted/50 p-4">
      <canvas
        ref={canvas}
        width={width}
        height={height}
        aria-hidden="true"
        className="block h-auto max-w-full rounded-sm shadow-sm"
        style={{
          width: `min(100%, ${(340 * width) / height}px)`,
          background:
            format === "jpg"
              ? "white"
              : "repeating-conic-gradient(#d4d4d8 0% 25%, #f4f4f5 0% 50%) 50% / 16px 16px",
        }}
      />
    </div>
  )
}
