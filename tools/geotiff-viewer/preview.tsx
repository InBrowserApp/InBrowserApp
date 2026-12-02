import { useLayoutEffect, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type english from "./messages/en.json"
import type { RasterPreview } from "@workspace/geospatial/geotiff"

type PreviewMessages = Pick<
  typeof english,
  "preview" | "pngDimensions" | "downloadPng" | "pngError"
>

export function Preview({
  data,
  filename,
  messages: m,
  lang,
  zoom,
}: {
  data: RasterPreview
  filename: string
  messages: PreviewMessages
  lang: string
  zoom: number
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [exportError, setExportError] = useState(false)
  useLayoutEffect(() => {
    canvas.current
      ?.getContext("2d")
      ?.putImageData(new ImageData(data.pixels, data.width, data.height), 0, 0)
  }, [data])

  function downloadPng() {
    setExportError(false)
    canvas.current?.toBlob((png) => {
      if (!png) {
        setExportError(true)
        return
      }
      const name = filename.replace(/\.tiff?$/i, "") || "raster"
      downloadBlob(png, `${name}.png`)
    }, "image/png")
  }

  const number = new Intl.NumberFormat(lang)
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex flex-wrap gap-x-2 text-sm text-muted-foreground">
          <span>{m.pngDimensions}</span>
          <bdi dir="ltr" className="font-medium text-foreground tabular-nums">
            {number.format(data.width)} × {number.format(data.height)} px
          </bdi>
        </p>
        <Button
          type="button"
          className="min-h-11 w-full sm:min-h-0 sm:w-auto"
          onClick={downloadPng}
        >
          <Download aria-hidden="true" />
          {m.downloadPng}
        </Button>
      </div>
      {exportError && (
        <p role="alert" className="text-sm text-destructive">
          {m.pngError}
        </p>
      )}
      <div
        role="region"
        aria-label={m.preview}
        // Allow keyboard scrolling when the raster is zoomed.
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        dir="ltr"
        className="max-h-[min(58vh,34rem)] min-w-0 overflow-auto rounded-lg bg-muted p-2 focus-visible:outline-2 focus-visible:outline-ring"
      >
        <canvas
          ref={canvas}
          aria-hidden="true"
          width={data.width}
          height={data.height}
          className="mx-auto block h-auto max-w-none rounded-sm object-contain"
          style={{
            width: `${zoom * 100}%`,
            maxHeight: `calc((min(58vh, 34rem) - 1rem) * ${zoom})`,
          }}
        />
      </div>
    </>
  )
}
