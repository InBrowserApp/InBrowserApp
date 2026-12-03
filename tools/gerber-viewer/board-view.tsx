import { useEffect, useId, useRef, useState } from "react"
import type { KeyboardEvent, PointerEvent } from "react"
import { DocumentIconButton } from "@workspace/ui/components/tool/document-icon-button"
import { Button } from "@workspace/ui/components/ui/button"
import {
  FlipHorizontal2,
  Layers,
  Scan,
  ZoomIn,
  ZoomOut,
} from "@workspace/ui/icons"
import { combinedBox } from "./layers"
import type { ViewBox } from "./layers"
import type { Layer } from "./open-board"
import type Messages from "./messages/en.json"

type Camera = { x: number; y: number; zoom: number }

const initialCamera = { x: 0, y: 0, zoom: 1 }

export function BoardView({
  layers,
  messages: m,
  lang,
}: {
  layers: Layer[]
  messages: typeof Messages
  lang: string
}) {
  const [hidden, setHidden] = useState(new Set<number>())
  const [mirrored, setMirrored] = useState(false)
  const [camera, setCamera] = useState<Camera>(initialCamera)
  const [images, setImages] = useState<string[]>([])
  const layerId = useId()
  const drag = useRef<{
    id: number
    x: number
    y: number
    scale: number
  } | null>(null)

  useEffect(() => {
    const urls = layers.map(({ svg }) =>
      URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }))
    )
    setImages(urls)
    return () => urls.forEach((url) => URL.revokeObjectURL(url))
  }, [layers])

  const [left, top, width, height] = combinedBox(layers.map(({ box }) => box))
  const pad = Math.max(width, height) * 0.06
  const viewWidth = (width + 2 * pad) / camera.zoom
  const viewHeight = (height + 2 * pad) / camera.zoom
  const viewBox: ViewBox = [
    left + width / 2 - viewWidth / 2 + camera.x,
    top + height / 2 - viewHeight / 2 + camera.y,
    viewWidth,
    viewHeight,
  ]
  const outlines = layers.filter(({ kind }) => kind === "outline")
  const [, , boardWidth, boardHeight] = outlines.length
    ? combinedBox(outlines.map(({ box }) => box))
    : [left, top, width, height]
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 })
  const dimensions = `${number.format(boardWidth)} × ${number.format(boardHeight)} mm`

  function zoomBy(factor: number) {
    setCamera((current) => ({
      ...current,
      zoom: Math.min(64, Math.max(0.5, current.zoom * factor)),
    }))
  }

  function moveBy(x: number, y: number) {
    setCamera((current) => ({ ...current, x: current.x + x, y: current.y + y }))
  }

  function keyDown(event: KeyboardEvent<SVGSVGElement>) {
    const step = viewWidth / 18
    switch (event.key) {
      case "ArrowLeft":
        moveBy(-step, 0)
        break
      case "ArrowRight":
        moveBy(step, 0)
        break
      case "ArrowUp":
        moveBy(0, -step)
        break
      case "ArrowDown":
        moveBy(0, step)
        break
      case "+":
      case "=":
        zoomBy(1.25)
        break
      case "-":
        zoomBy(0.8)
        break
      case "Home":
        setCamera(initialCamera)
        break
      default:
        return
    }
    event.preventDefault()
  }

  function startDrag(event: PointerEvent<SVGSVGElement>) {
    if (event.button !== 0 || drag.current) return
    const scale = event.currentTarget.getScreenCTM()?.a
    if (!scale) return
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      scale,
    }
  }

  function moveDrag(event: PointerEvent<SVGSVGElement>) {
    const previous = drag.current
    if (!previous || event.pointerId !== previous.id) return
    moveBy(
      (previous.x - event.clientX) / previous.scale,
      (previous.y - event.clientY) / previous.scale
    )
    drag.current = { ...previous, x: event.clientX, y: event.clientY }
  }

  function toggle(id: number) {
    setHidden((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <section
      className="grid min-w-0 overflow-hidden rounded-xl border bg-card md:grid-cols-[minmax(0,1fr)_minmax(13rem,28%)]"
      aria-label={m.preview}
    >
      <div className="flex min-w-0 flex-col">
        <div className="flex flex-wrap items-center gap-1 border-b px-2 py-1.5">
          <DocumentIconButton
            label={m.fit}
            onClick={() => setCamera(initialCamera)}
          >
            <Scan aria-hidden="true" />
          </DocumentIconButton>
          <DocumentIconButton label={m.zoomOut} onClick={() => zoomBy(0.8)}>
            <ZoomOut aria-hidden="true" />
          </DocumentIconButton>
          <DocumentIconButton label={m.zoomIn} onClick={() => zoomBy(1.25)}>
            <ZoomIn aria-hidden="true" />
          </DocumentIconButton>
          <DocumentIconButton
            label={m.flip}
            variant={mirrored ? "secondary" : "ghost"}
            aria-pressed={mirrored}
            onClick={() => setMirrored((value) => !value)}
          >
            <FlipHorizontal2 aria-hidden="true" />
          </DocumentIconButton>
          <p className="ms-auto px-2 text-xs text-muted-foreground">
            {outlines.length ? m.outlineSize : m.layerSize}{" "}
            <bdi className="font-mono text-foreground">{dimensions}</bdi>
          </p>
        </div>
        <div className="relative flex min-h-64 flex-1 bg-[#101821] bg-[radial-gradient(#344251_1px,transparent_1px)] bg-size-[16px_16px] sm:min-h-88">
          <svg
            aria-label={m.preview}
            role="application"
            className="absolute inset-0 size-full cursor-grab touch-none outline-offset-[-3px] active:cursor-grabbing"
            viewBox={viewBox.join(" ")}
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The board preview supports keyboard pan and zoom.
            tabIndex={0}
            onKeyDown={keyDown}
            onPointerDown={startDrag}
            onPointerMove={moveDrag}
            onLostPointerCapture={() => {
              drag.current = null
            }}
          >
            <g
              transform={
                mirrored
                  ? `translate(${2 * left + width} 0) scale(-1 1)`
                  : undefined
              }
            >
              {layers.map((layer, index) => {
                const [x, y, imageWidth, imageHeight] = layer.box
                if (hidden.has(layer.id) || !images[index]) return null
                return (
                  <image
                    key={layer.id}
                    href={images[index]}
                    x={x}
                    y={y}
                    width={imageWidth}
                    height={imageHeight}
                    opacity={layer.kind === "solderMask" ? 0.58 : 1}
                  />
                )
              })}
            </g>
          </svg>
          {hidden.size === layers.length && (
            <p className="pointer-events-none absolute inset-0 grid place-items-center p-4 text-center text-sm text-white">
              {m.allHidden}
            </p>
          )}
        </div>
      </div>
      <div className="flex min-w-0 flex-col border-t md:border-s md:border-t-0">
        <div className="flex flex-wrap items-center justify-between gap-1 border-b px-3 py-1.5">
          <h2 className="flex items-center gap-2 text-sm font-medium">
            <Layers className="size-4" aria-hidden="true" />
            {m.layers}
          </h2>
          <Button
            variant="ghost"
            size="sm"
            type="button"
            onClick={() =>
              setHidden(
                hidden.size ? new Set() : new Set(layers.map(({ id }) => id))
              )
            }
          >
            {hidden.size ? m.showAll : m.hideAll}
          </Button>
        </div>
        <ul className="min-h-0 divide-y overflow-y-auto md:max-h-112">
          {layers.map(({ id, kind, side, color, name }) => (
            <li key={id}>
              <label
                aria-label={[m[kind], side && m[side], name]
                  .filter(Boolean)
                  .join(" · ")}
                htmlFor={layerId + id}
                className="flex cursor-pointer items-center gap-2.5 px-3 py-2.5 text-sm hover:bg-muted/60"
              >
                <input
                  type="checkbox"
                  id={layerId + id}
                  className="size-4 shrink-0 accent-primary"
                  checked={!hidden.has(id)}
                  onChange={() => toggle(id)}
                />
                <span
                  className="size-3 shrink-0 rounded-sm border border-black/20"
                  style={{ backgroundColor: color }}
                  aria-hidden="true"
                />
                <span className="min-w-0">
                  <span className="block font-medium">
                    {m[kind]}
                    {side ? ` · ${m[side]}` : ""}
                  </span>
                  <bdi className="block text-xs wrap-anywhere text-muted-foreground">
                    {name}
                  </bdi>
                </span>
              </label>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
