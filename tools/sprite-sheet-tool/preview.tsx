import { useEffect, useRef, useState } from "react"
import { loadImageSource } from "@workspace/raster-image/browser-canvas"
import { cn } from "@workspace/ui/lib/utils"
import type { Frame, Layout, Size } from "./core/layout"
import { paintAtlas, type SpriteFile } from "./images"
import type { Messages } from "./messages"

const checkerboard =
  "bg-[#f7f7f7] bg-[conic-gradient(#e7e7e7_25%,transparent_0_50%,#e7e7e7_0_75%,transparent_0)] bg-size-[16px_16px]"

type Preview =
  | { kind: "pack"; sprites: SpriteFile[]; layout: Layout }
  | { kind: "split"; sheet: SpriteFile; frames: Frame[] }

function drawBoxes(
  context: CanvasRenderingContext2D,
  size: Size,
  frames: Frame[]
) {
  const xScale = context.canvas.width / size.width
  const yScale = context.canvas.height / size.height
  context.lineWidth = 1
  for (const frame of frames) {
    const x = frame.x * xScale + 0.5
    const y = frame.y * yScale + 0.5
    const w = Math.max(0, frame.width * xScale - 1)
    const h = Math.max(0, frame.height * yScale - 1)
    context.strokeStyle = "#18242a"
    context.strokeRect(x, y, w, h)
    context.strokeStyle = "#74f7df"
    context.strokeRect(x + 1, y + 1, Math.max(0, w - 2), Math.max(0, h - 2))
  }
}

export function SheetPreview({
  preview,
  messages: m,
  lang,
}: {
  preview: Preview
  messages: Messages
  lang: string
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [failed, setFailed] = useState(false)
  const size = preview.kind === "pack" ? preview.layout : preview.sheet
  const frames =
    preview.kind === "pack" ? preview.layout.frames : preview.frames
  const scale = 720 / Math.max(size.width, size.height)
  const width = Math.max(1, Math.round(size.width * scale))
  const height = Math.max(1, Math.round(size.height * scale))
  const number = new Intl.NumberFormat(lang)
  useEffect(() => {
    const context = canvas.current?.getContext("2d")
    if (!context) return
    const controller = new AbortController()
    setFailed(false)
    context.clearRect(0, 0, width, height)
    context.imageSmoothingEnabled = false
    async function paint(context: CanvasRenderingContext2D) {
      if (preview.kind === "pack") {
        await paintAtlas(
          context,
          preview.sprites,
          preview.layout,
          controller.signal
        )
      } else {
        const source = await loadImageSource(preview.sheet.file)
        try {
          if (controller.signal.aborted) return
          context.drawImage(source.image, 0, 0, width, height)
          drawBoxes(context, preview.sheet, preview.frames)
        } finally {
          source.cleanup?.()
        }
      }
    }
    void paint(context).catch(() => {
      if (!controller.signal.aborted) setFailed(true)
    })
    return () => controller.abort()
  }, [preview, width, height])

  return (
    <figure className="grid min-w-0 gap-2">
      <figcaption className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <span className="font-medium">{m.atlas}</span>
        <bdo dir="ltr" className="text-muted-foreground tabular-nums">
          {number.format(size.width)} × {number.format(size.height)} px
        </bdo>
      </figcaption>
      <div className="flex h-56 items-center justify-center overflow-hidden rounded-md border bg-muted/30 p-3 sm:h-76">
        <canvas
          ref={canvas}
          width={width}
          height={height}
          role="img"
          aria-label={m.atlas}
          className={cn(
            "max-h-full max-w-full rounded border object-contain [image-rendering:pixelated]",
            checkerboard
          )}
        />
      </div>
      {preview.kind === "split" && frames.length > 0 && (
        <p className="text-sm text-muted-foreground">
          {m.frameCount.replace("{count}", number.format(frames.length))}
        </p>
      )}
      {failed && (
        <p role="alert" className="text-sm text-destructive">
          {m.loadError}
        </p>
      )}
    </figure>
  )
}
