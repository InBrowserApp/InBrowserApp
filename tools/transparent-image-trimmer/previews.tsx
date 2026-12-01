import { useEffect, useId, useRef, useState } from "react"
import type { LoadedImageSource } from "@workspace/raster-image/browser-canvas"
import { Button } from "@workspace/ui/components/ui/button"
import { cn } from "@workspace/ui/lib/utils"
import { fitPreview, paddedSize, type Crop, type Size } from "./core/geometry"
import { drawCrop, type OpenImage } from "./image"
import type { Messages } from "./messages"

const CHECKERBOARD =
  "bg-[#f7f7f7] bg-[conic-gradient(#e7e7e7_25%,transparent_0_50%,#e7e7e7_0_75%,transparent_0)] bg-size-[16px_16px]"

function Frame({
  source,
  crop,
  padding,
  label,
  dimensions,
  desktopCaption,
  className,
}: {
  source: LoadedImageSource
  crop: Crop
  padding: number
  label: string
  dimensions: string
  desktopCaption?: boolean
  className?: string
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const preview = fitPreview(paddedSize(crop, padding))
  const { x, y, width, height } = crop
  useEffect(() => {
    const context = canvas.current?.getContext("2d")
    if (context) {
      context.imageSmoothingQuality = "high"
      drawCrop(context, source, { x, y, width, height }, padding)
    }
  }, [source, x, y, width, height, padding])

  return (
    <figure className={cn("grid min-w-0 gap-2", className)}>
      <figcaption
        className={cn(
          "flex-wrap items-center justify-between gap-2 text-sm",
          desktopCaption ? "hidden sm:flex" : "flex"
        )}
      >
        <span className="font-medium">{label}</span>
        <bdo dir="ltr" className="text-muted-foreground tabular-nums">
          {dimensions}
        </bdo>
      </figcaption>
      <div className="flex h-56 items-center justify-center overflow-hidden rounded-md border bg-muted/30 p-3 sm:h-72">
        <canvas
          ref={canvas}
          width={preview.width}
          height={preview.height}
          role="img"
          aria-label={label}
          className={cn(
            "max-h-full max-w-full rounded-sm border object-contain",
            CHECKERBOARD
          )}
        />
      </div>
    </figure>
  )
}

export function Previews({
  image,
  padding,
  lang,
  compare,
  messages: m,
}: {
  image: OpenImage
  padding: number
  lang: string
  compare: boolean
  messages: Messages
}) {
  const [mobile, setMobile] = useState<"original" | "trimmed">("trimmed")
  const detailsId = useId()
  const { source } = image
  const crop = compare ? image.crop : null
  const original = { x: 0, y: 0, width: source.width, height: source.height }
  const numbers = new Intl.NumberFormat(lang)
  const labelSize = (size: Size) =>
    `${numbers.format(size.width)} × ${numbers.format(size.height)} px`
  const dimensions = {
    original: labelSize(original),
    trimmed: crop ? labelSize(paddedSize(crop, padding)) : "",
  }
  return (
    <>
      {crop && (
        <div className="grid grid-cols-2 gap-2 sm:hidden">
          {(["original", "trimmed"] as const).map((key) => (
            <Button
              key={key}
              type="button"
              variant={mobile === key ? "secondary" : "outline"}
              aria-pressed={mobile === key}
              aria-label={m[key]}
              aria-describedby={`${detailsId}-${key}`}
              className="grid h-auto min-h-11 min-w-0 justify-items-center gap-0.5 px-2 py-2 text-center whitespace-normal"
              onClick={() => setMobile(key)}
            >
              <span>{m[key]}</span>
              <bdo
                id={`${detailsId}-${key}`}
                dir="ltr"
                className="text-xs font-normal text-muted-foreground tabular-nums"
              >
                {dimensions[key]}
              </bdo>
            </Button>
          ))}
        </div>
      )}
      <div className={cn("grid gap-4", crop && "sm:grid-cols-2")}>
        <Frame
          source={source}
          crop={original}
          padding={0}
          label={m.original}
          dimensions={dimensions.original}
          desktopCaption={Boolean(crop)}
          className={
            crop && mobile === "trimmed" ? "hidden sm:grid" : undefined
          }
        />
        {crop && (
          <Frame
            source={source}
            crop={crop}
            padding={padding}
            label={m.trimmed}
            dimensions={dimensions.trimmed}
            desktopCaption
            className={mobile === "original" ? "hidden sm:grid" : undefined}
          />
        )}
      </div>
    </>
  )
}
