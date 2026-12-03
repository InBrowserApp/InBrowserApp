import { useEffect, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { ScanLine, ZoomIn, ZoomOut } from "@workspace/ui/icons"
import type { PointerEvent } from "react"
import type { Comparison, OverlayKind } from "./core/compare"
import type English from "./messages/en.json"

const order: OverlayKind[] = ["unchanged", "added", "removed"]
const tones: Record<OverlayKind, string> = {
  unchanged: "text-muted-foreground",
  added: "text-green-700 dark:text-green-400",
  removed: "text-red-700 dark:text-red-400",
}

const defaultView = { zoom: 1, x: 0, y: 0 }
const directions = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
} as const

export function Overlay({
  comparison,
  messages: m,
}: {
  comparison: Comparison
  messages: typeof English
}) {
  const [view, setView] = useState(defaultView)
  const [visible, setVisible] = useState({
    unchanged: true,
    added: true,
    removed: true,
  })
  const fit = useRef<HTMLButtonElement>(null)
  const drag = useRef<{
    clientX: number
    clientY: number
    x: number
    y: number
    scale: number
  } | null>(null)
  const [baseX, baseY, baseWidth, baseHeight] = comparison.viewBox
  const width = baseWidth / view.zoom
  const height = baseHeight / view.zoom
  const x = baseX + (baseWidth - width) / 2 + view.x
  const y = baseY + (baseHeight - height) / 2 + view.y

  useEffect(() => {
    if (document.activeElement === document.body)
      fit.current?.focus({ preventScroll: true })
  }, [])

  function zoom(multiplier: number) {
    setView((previous) => {
      const level = Math.max(1, Math.min(8, previous.zoom * multiplier))
      return level === 1 ? defaultView : { ...previous, zoom: level }
    })
  }

  function startDrag(event: PointerEvent<SVGSVGElement>) {
    if (view.zoom === 1 || event.button !== 0) return
    const matrix = event.currentTarget.getScreenCTM()
    if (!matrix) return
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = {
      clientX: event.clientX,
      clientY: event.clientY,
      x: view.x,
      y: view.y,
      scale: matrix.a,
    }
  }

  function move(event: PointerEvent<SVGSVGElement>) {
    const start = drag.current
    if (!start) return
    setView((previous) => ({
      ...previous,
      x: start.x - (event.clientX - start.clientX) / start.scale,
      y: start.y - (event.clientY - start.clientY) / start.scale,
    }))
  }

  return (
    <div className="min-w-0 overflow-hidden rounded-xl border">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b p-2">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 px-2">
          {order.map((kind) => (
            <label
              key={kind}
              className="flex min-h-10 cursor-pointer items-center gap-2 text-sm"
            >
              <input
                type="checkbox"
                checked={visible[kind]}
                className="size-4 accent-primary"
                onChange={(event) => {
                  const checked = event.currentTarget.checked
                  setVisible((previous) => ({ ...previous, [kind]: checked }))
                }}
              />
              <span
                className={`w-4 border-t-2 border-current ${kind === "removed" ? "border-dashed" : ""} ${tones[kind]}`}
                aria-hidden="true"
              />
              {m[kind]}
            </label>
          ))}
        </div>
        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-10"
            aria-label={m.zoomOut}
            aria-disabled={view.zoom === 1}
            onClick={() => zoom(0.5)}
          >
            <ZoomOut aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-10"
            aria-label={m.zoomIn}
            aria-disabled={view.zoom === 8}
            onClick={() => zoom(2)}
          >
            <ZoomIn aria-hidden="true" />
          </Button>
          <Button
            ref={fit}
            type="button"
            variant="ghost"
            className="min-h-10"
            onClick={() => setView(defaultView)}
          >
            <ScanLine data-icon="inline-start" aria-hidden="true" />
            {m.fit}
          </Button>
        </div>
      </div>
      <svg
        role="region"
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The drawing supports arrow-key panning.
        tabIndex={0}
        aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown"
        onKeyDown={(event) => {
          if (view.zoom === 1 || !(event.key in directions)) return
          event.preventDefault()
          const [dx, dy] = directions[event.key as keyof typeof directions]
          setView((previous) => ({
            ...previous,
            x: previous.x + dx * width * 0.08,
            y: previous.y + dy * height * 0.08,
          }))
        }}
        aria-label={m.preview}
        viewBox={`${x} ${y} ${width} ${height}`}
        className={`block h-72 w-full bg-muted/40 group-data-[focus]/viewport:h-[max(300px,calc(100dvh-15rem))] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring sm:h-96 ${view.zoom > 1 ? "cursor-grab touch-none active:cursor-grabbing" : ""}`}
        onPointerDown={startDrag}
        onPointerMove={move}
        onLostPointerCapture={() => {
          drag.current = null
        }}
      >
        {order
          .filter((kind) => visible[kind])
          .map((kind) => {
            const group = comparison.groups[kind]
            return (
              <g key={kind} className={tones[kind]}>
                <path
                  d={group.TRIANGLE}
                  fill="currentColor"
                  fillOpacity={kind === "unchanged" ? 0.15 : 0.45}
                />
                <path
                  d={group.POLYLINE}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={kind === "unchanged" ? 1 : 2}
                  strokeDasharray={kind === "removed" ? "6 4" : undefined}
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d={group.POINT}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </g>
            )
          })}
      </svg>
      <p className="border-t px-3 py-2 text-xs text-muted-foreground">
        {m.panHint}
      </p>
    </div>
  )
}
