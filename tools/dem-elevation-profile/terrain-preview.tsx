import { useEffect, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import type { RasterPreview } from "@workspace/geospatial/geotiff"
import type { PointerEvent } from "react"
import type { Pixel, Transect } from "./profile"
import type { Messages } from "./messages"

export const exampleLine = (width: number, height: number): Transect => [
  [Math.floor(width * 0.15), Math.floor(height * 0.68)],
  [Math.floor(width * 0.85), Math.floor(height * 0.32)],
]

function moved(
  event: PointerEvent<HTMLDivElement>,
  start: { x: number; y: number }
) {
  return Math.hypot(event.clientX - start.x, event.clientY - start.y) >= 4
}

export function TerrainPreview({
  preview,
  line,
  messages: m,
  onLine,
}: {
  preview: RasterPreview
  line?: Transect
  messages: Messages
  onLine: (line: Transect) => void
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const coordinates = useRef<HTMLFormElement>(null)
  const gesture = useRef<{
    pointer: number
    point: Pixel
    x: number
    y: number
  } | null>(null)
  const [start, setStart] = useState<Pixel>()
  const [draft, setDraft] = useState<Transect>()
  const { width, height, pixels } = preview
  const { width: cols, height: rows } = preview.details
  useEffect(() => {
    canvas.current
      ?.getContext("2d")
      ?.putImageData(new ImageData(pixels, width, height), 0, 0)
  }, [pixels, width, height])

  function position(event: PointerEvent<HTMLDivElement>): Pixel {
    const box = event.currentTarget.getBoundingClientRect()
    return [
      Math.max(
        0,
        Math.min(
          cols - 1,
          Math.floor(((event.clientX - box.left) * cols) / box.width)
        )
      ),
      Math.max(
        0,
        Math.min(
          rows - 1,
          Math.floor(((event.clientY - box.top) * rows) / box.height)
        )
      ),
    ]
  }

  function commit(next: Transect) {
    setStart(undefined)
    setDraft(undefined)
    onLine(next)
  }

  const shown = draft ?? (start ? undefined : line)
  const markers = shown ?? (start ? [start] : undefined)
  const percentages = ([column, row]: Pixel) => [
    ((column + 0.5) * 100) / cols,
    ((row + 0.5) * 100) / rows,
  ]
  const [from, to] = shown?.map(percentages) ?? []
  const [first, last] = line ?? exampleLine(cols, rows)
  const fields = [
    { label: m.startColumn, value: first[0], max: cols },
    { label: m.startRow, value: first[1], max: rows },
    { label: m.endColumn, value: last[0], max: cols },
    { label: m.endRow, value: last[1], max: rows },
  ]

  useEffect(() => coordinates.current?.reset(), [line])

  return (
    <section className="min-w-0 space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-x-2">
        <h2 className="text-base font-semibold">{m.terrain}</h2>
        <span dir="ltr" className="text-xs text-muted-foreground">
          {cols} × {rows}
          {preview.details.crs && ` · ${preview.details.crs}`}
        </span>
      </div>
      <p className="text-sm text-muted-foreground" role="status">
        {start ? m.chooseEnd : m.draw}
      </p>
      <div className="flex justify-center rounded-lg border bg-muted p-1">
        <div
          className="relative w-full cursor-crosshair touch-none"
          style={{ maxWidth: `${(26 * width) / height}rem` }}
          onPointerDown={(event) => {
            if (event.button !== 0 || gesture.current) return
            event.currentTarget.setPointerCapture(event.pointerId)
            gesture.current = {
              pointer: event.pointerId,
              point: position(event),
              x: event.clientX,
              y: event.clientY,
            }
          }}
          onPointerMove={(event) => {
            const down = gesture.current
            if (down?.pointer === event.pointerId && moved(event, down)) {
              setDraft([down.point, position(event)])
            }
          }}
          onPointerUp={(event) => {
            const down = gesture.current
            if (down?.pointer !== event.pointerId) return
            gesture.current = null
            const end = position(event)
            if (moved(event, down)) {
              commit([down.point, end])
            } else if (start) {
              commit([start, end])
            } else {
              setStart(end)
              setDraft(undefined)
            }
          }}
          onLostPointerCapture={() => {
            gesture.current = null
            setDraft(undefined)
          }}
        >
          <canvas
            ref={canvas}
            width={width}
            height={height}
            role="img"
            aria-label={m.terrain}
            className="block h-auto w-full rounded-md"
          />
          {from && to && (
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 size-full overflow-visible"
            >
              {[
                { stroke: "#092c2c", width: 5 },
                { stroke: "#63f0cf", width: 2 },
              ].map(({ stroke, width }) => (
                <line
                  key={stroke}
                  x1={from[0]}
                  y1={from[1]}
                  x2={to[0]}
                  y2={to[1]}
                  stroke={stroke}
                  strokeWidth={width}
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </svg>
          )}
          {markers?.map(percentages).map(([left, top], index) => (
            <span
              key={index}
              aria-hidden="true"
              className="pointer-events-none absolute grid size-5 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#092c2c] bg-[#63f0cf] text-[10px] font-semibold text-[#092c2c]"
              style={{ left: `${left}%`, top: `${top}%` }}
            >
              {index === 0 ? "A" : "B"}
            </span>
          ))}
        </div>
      </div>
      <details className="text-sm">
        <summary className="w-fit cursor-pointer text-muted-foreground">
          {m.endpoints}
        </summary>
        <form
          ref={coordinates}
          className="mt-3 grid grid-cols-2 gap-2"
          onSubmit={(event) => {
            event.preventDefault()
            const values = new FormData(event.currentTarget)
            const pixel = (index: number) =>
              Number(values.get(String(index))) - 1
            commit([
              [pixel(0), pixel(1)],
              [pixel(2), pixel(3)],
            ])
          }}
        >
          {fields.map(({ label, value, max }, index) => (
            <label key={label} className="space-y-1">
              <span>{label}</span>
              <Input
                type="number"
                name={String(index)}
                dir="ltr"
                required
                min={1}
                max={max}
                defaultValue={value + 1}
              />
            </label>
          ))}
          <Button
            variant="outline"
            type="submit"
            className="col-span-2 justify-self-start"
          >
            {m.apply}
          </Button>
        </form>
      </details>
    </section>
  )
}
