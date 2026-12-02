import { useEffect, useRef } from "react"

import { ArrowLeftRight, Split } from "@workspace/ui/icons"

import { blendGrade } from "./cube"
import type English from "./messages/en.json"

export function Comparison({
  photo,
  pixels,
  strength,
  split,
  onSplit,
  formatPercent,
  status,
  messages: m,
}: {
  photo: ImageData | null
  pixels: Float32Array | null
  strength: number
  split: number
  onSplit: (value: number) => void
  formatPercent: (value: number) => string
  status: string
  messages: Omit<typeof English, "article">
}) {
  const original = useRef<HTMLCanvasElement>(null)
  const after = useRef<HTMLCanvasElement>(null)
  const output = useRef<ImageData | null>(null)

  useEffect(() => {
    if (photo) original.current?.getContext("2d")?.putImageData(photo, 0, 0)
  }, [photo])

  useEffect(() => {
    const context = after.current?.getContext("2d")
    if (!photo || !pixels || !context) return

    const frame = requestAnimationFrame(() => {
      if (
        output.current?.width !== photo.width ||
        output.current?.height !== photo.height
      )
        output.current = context.createImageData(photo.width, photo.height)
      blendGrade(photo.data, pixels, strength / 100, output.current.data)
      context.putImageData(output.current, 0, 0)
    })
    return () => cancelAnimationFrame(frame)
  }, [photo, pixels, strength])

  return (
    <figure className="min-w-0 overflow-hidden rounded-xl border bg-card">
      <figcaption className="flex items-center gap-2 border-b px-4 py-3 text-sm font-semibold">
        <Split className="size-4 shrink-0" aria-hidden="true" />
        {m.preview}
      </figcaption>
      {photo ? (
        <div className="flex min-w-0 justify-center bg-muted/50 p-2 sm:p-3">
          <div
            className="group relative overflow-hidden rounded-md bg-[repeating-conic-gradient(var(--muted)_0%_25%,var(--background)_0%_50%)] bg-size-[20px_20px]"
            style={{
              aspectRatio: `${photo.width} / ${photo.height}`,
              width: `min(100%, ${photo.width}px, ${(photo.width / photo.height) * 62}svh)`,
            }}
          >
            <canvas
              ref={original}
              width={photo.width}
              height={photo.height}
              aria-hidden="true"
              data-view="original"
              className="absolute inset-0 size-full"
              style={
                pixels
                  ? { clipPath: `inset(0 ${100 - split}% 0 0)` }
                  : undefined
              }
            />
            {pixels && (
              <>
                <canvas
                  ref={after}
                  width={photo.width}
                  height={photo.height}
                  aria-hidden="true"
                  data-view="graded"
                  className="absolute inset-0 size-full"
                  style={{ clipPath: `inset(0 0 0 ${split}%)` }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 w-px -translate-x-1/2 bg-white shadow-[0_0_3px_1px_#0008]"
                  style={{ left: `${split}%` }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/80 bg-black/70 text-white group-focus-within:ring-2 group-focus-within:ring-ring group-focus-within:ring-offset-2"
                  style={{ left: `${Math.max(3, Math.min(97, split))}%` }}
                >
                  <ArrowLeftRight className="size-4" />
                </span>
                <input
                  aria-label={m.split}
                  aria-valuetext={formatPercent(split)}
                  type="range"
                  min={0}
                  max={100}
                  value={split}
                  dir="ltr"
                  className="absolute inset-0 z-10 m-0 size-full cursor-ew-resize touch-pan-y opacity-0"
                  onChange={(event) =>
                    onSplit(Number(event.currentTarget.value))
                  }
                />
              </>
            )}
            <div
              className="pointer-events-none absolute inset-x-2 top-2 flex items-start justify-between gap-2"
              dir="ltr"
            >
              <span
                dir="auto"
                className="rounded-md bg-black/75 px-2 py-1 text-xs text-white"
              >
                {m.original}
              </span>
              {pixels && (
                <span
                  dir="auto"
                  className="rounded-md bg-black/75 px-2 py-1 text-xs text-white"
                >
                  {m.graded}
                </span>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid min-h-56 place-items-center bg-muted/35 p-5 text-center text-sm text-muted-foreground">
          {m.empty}
        </div>
      )}
      <div role="status">
        {status && (
          <p className="border-t px-4 py-3 text-sm text-muted-foreground">
            {status}
          </p>
        )}
      </div>
    </figure>
  )
}
