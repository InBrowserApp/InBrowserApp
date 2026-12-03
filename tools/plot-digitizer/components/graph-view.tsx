import {
  Fragment,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Hand, ImageUp, Maximize2, ZoomIn, ZoomOut } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"
import { ticks, type Anchors, type Point, type Tick } from "../core/digitizer"
import type Messages from "../messages/en.json"

export type GraphImage = Readonly<{
  src: string
  name: string
  width: number
  height: number
}>

type Props = {
  image: GraphImage
  anchors: Anchors
  activeTick: Tick | null
  points: readonly Point[]
  instruction: string
  canMark: boolean
  messages: typeof Messages
  onMark: (point: Point) => void
  onChangeImage: () => void
  onHighlight: (index: number | null) => void
  highlighted: number | null
}

type Cursor = { point: Point; tick: Tick | null }

function markerStyle(point: Point, image: GraphImage) {
  return {
    left: `${(point.x / image.width) * 100}%`,
    top: `${(point.y / image.height) * 100}%`,
  }
}

function imagePixel(point: Point, image: GraphImage): Point {
  return {
    x: Math.min(image.width, Math.max(0, point.x)),
    y: Math.min(image.height, Math.max(0, point.y)),
  }
}

const arrowOffsets: Partial<Record<string, Point>> = {
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
}

export function GraphView({
  image,
  anchors,
  activeTick,
  points,
  instruction,
  canMark,
  messages: m,
  onMark,
  onChangeImage,
  onHighlight,
  highlighted,
}: Props) {
  const viewport = useRef<HTMLDivElement>(null)
  const surface = useRef<HTMLButtonElement>(null)
  const drag = useRef<Point | null>(null)
  const zoomCenter = useRef<Point | null>(null)
  const [zoom, setZoom] = useState(1)
  const [panning, setPanning] = useState(false)
  const [cursor, setCursor] = useState<Cursor | null>(null)
  const hintId = useId()
  const crosshair = (cursor?.tick === activeTick ? cursor.point : null) ??
    (activeTick ? anchors[activeTick].pixel : null) ??
    cursor?.point ?? { x: image.width / 2, y: image.height / 2 }
  const marking = canMark && !panning
  const aspectRatio = image.width / image.height
  const width = `min(calc((100cqw - 16px) * ${zoom}), calc((100cqh - 16px) * ${aspectRatio * zoom}))`

  useLayoutEffect(() => {
    const center = zoomCenter.current
    if (!center) return
    const element = viewport.current!
    const plot = surface.current!.getBoundingClientRect()
    element.scrollTo(
      center.x * plot.width - element.clientWidth / 2,
      center.y * plot.height - element.clientHeight / 2
    )
  }, [zoom])

  function changeZoom(next: number) {
    const { clientWidth, clientHeight, scrollLeft, scrollTop } =
      viewport.current!
    const plot = surface.current!.getBoundingClientRect()
    zoomCenter.current = {
      x: (scrollLeft + Math.min(clientWidth, plot.width) / 2) / plot.width,
      y: (scrollTop + Math.min(clientHeight, plot.height) / 2) / plot.height,
    }
    setZoom(next)
    if (next === 1) setPanning(false)
  }

  function moveCrosshair(event: KeyboardEvent<HTMLButtonElement>) {
    if (!marking) return
    if (event.repeat && event.key === "Enter") {
      event.preventDefault()
      return
    }
    const offset = arrowOffsets[event.key]
    if (!offset) return
    event.preventDefault()
    const step = event.shiftKey ? 10 : 1
    const next = imagePixel(
      { x: crosshair.x + offset.x * step, y: crosshair.y + offset.y * step },
      image
    )
    setCursor({ point: next, tick: activeTick })
    const element = viewport.current!
    const plot = event.currentTarget.getBoundingClientRect()
    const view = element.getBoundingClientRect()
    const x = plot.left - view.left + (next.x / image.width) * plot.width
    const y = plot.top - view.top + (next.y / image.height) * plot.height
    element.scrollBy(
      x < 12 ? x - 12 : Math.max(0, x - element.clientWidth + 12),
      y < 12 ? y - 12 : Math.max(0, y - element.clientHeight + 12)
    )
  }

  function markImage(event: MouseEvent<HTMLButtonElement>) {
    if (!marking) return
    if (event.detail === 0) {
      onMark(crosshair)
      return
    }
    const bounds = event.currentTarget.getBoundingClientRect()
    const point = imagePixel(
      {
        x: ((event.clientX - bounds.left) / bounds.width) * image.width,
        y: ((event.clientY - bounds.top) / bounds.height) * image.height,
      },
      image
    )
    setCursor({ point, tick: activeTick })
    onMark(point)
  }

  function startPan(event: PointerEvent<HTMLDivElement>) {
    if (!panning || event.button !== 0 || !event.isPrimary) return
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = { x: event.clientX, y: event.clientY }
  }

  function movePan(event: PointerEvent<HTMLDivElement>) {
    if (!drag.current || !event.isPrimary) return
    event.currentTarget.scrollBy(
      drag.current.x - event.clientX,
      drag.current.y - event.clientY
    )
    drag.current = { x: event.clientX, y: event.clientY }
  }

  const actions = [
    [m.zoomOut, ZoomOut, () => changeZoom(zoom / 2), zoom === 1],
    [m.zoomIn, ZoomIn, () => changeZoom(zoom * 2), zoom === 8],
    [m.fitImage, Maximize2, () => changeZoom(1), zoom === 1],
    [m.moveView, Hand, () => setPanning(!panning), zoom === 1, panning],
  ] as const

  return (
    <section className="min-w-0 overflow-hidden rounded-xl border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b p-2.5">
        <Button type="button" variant="outline" onClick={onChangeImage}>
          <ImageUp aria-hidden="true" />
          {m.changeImage}
        </Button>
        <bdi
          className="hidden min-w-0 flex-1 truncate text-xs text-muted-foreground sm:inline"
          title={image.name}
        >
          {image.name}
        </bdi>
        <div className="ms-auto flex shrink-0 items-center gap-0.5">
          {actions.map(([label, Icon, onClick, disabled, pressed]) => (
            <Fragment key={label}>
              <Button
                type="button"
                variant={pressed ? "secondary" : "ghost"}
                size="icon"
                title={label}
                aria-label={label}
                aria-pressed={pressed}
                disabled={disabled}
                onClick={onClick}
              >
                <Icon aria-hidden="true" />
              </Button>
              {Icon === ZoomOut && (
                <span
                  dir="ltr"
                  className="min-w-9 text-center text-xs tabular-nums"
                >
                  {zoom * 100}%
                </span>
              )}
            </Fragment>
          ))}
        </div>
      </div>
      <p
        aria-live="polite"
        className="flex min-h-12 items-center border-b bg-muted/35 px-3 py-2 text-sm sm:px-4"
      >
        {instruction}
      </p>
      <p id={hintId} className="sr-only">
        {m.graphKeyboard}
      </p>
      <div
        ref={viewport}
        dir="ltr"
        className={cn(
          "[container-type:size] h-[clamp(15rem,55vw,32rem)] overflow-auto bg-muted/70 group-data-[focus]/viewport:h-[max(320px,calc(100dvh-15rem))] lg:h-[32rem]",
          panning && "cursor-grab touch-none active:cursor-grabbing"
        )}
        onPointerDown={startPan}
        onPointerMove={movePan}
        onLostPointerCapture={() => {
          drag.current = null
        }}
      >
        <div className="grid size-max min-h-full min-w-full place-items-center">
          <button
            ref={surface}
            type="button"
            aria-label={m.graphWorkspace}
            aria-disabled={!marking}
            aria-describedby={hintId}
            className={cn(
              "group relative block shrink-0 bg-white shadow-sm outline-none select-none focus-visible:ring-2 focus-visible:ring-ring",
              marking && "cursor-crosshair"
            )}
            style={{ width, aspectRatio }}
            onKeyDown={moveCrosshair}
            onClick={markImage}
          >
            <img src={image.src} alt="" draggable={false} className="w-full" />
            {ticks.map((tick) => {
              const pixel = anchors[tick].pixel
              if (!pixel) return null
              const isY = tick.startsWith("Y")
              return (
                <span
                  key={tick}
                  aria-hidden="true"
                  style={markerStyle(pixel, image)}
                  className={cn(
                    "pointer-events-none absolute z-10 size-3 -translate-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_#253450]",
                    isY ? "bg-violet-700" : "bg-blue-700",
                    tick === activeTick &&
                      "z-20 outline-2 outline-offset-2 outline-amber-400"
                  )}
                >
                  <span
                    className={cn(
                      "absolute rounded bg-slate-900 px-1 font-mono text-[10px] leading-4 font-semibold text-white",
                      isY
                        ? "bottom-3 left-1/2 -translate-x-1/2"
                        : "top-1/2 -translate-y-1/2",
                      !isY && (pixel.x > image.width / 2 ? "right-3" : "left-3")
                    )}
                  >
                    {tick}
                  </span>
                </span>
              )
            })}
            {points.map((point, index) => (
              <span
                key={index}
                aria-hidden="true"
                style={markerStyle(point, image)}
                title={String(index + 1)}
                className={cn(
                  "absolute z-20 size-3 -translate-1/2 rounded-full border-2 border-white bg-rose-600 shadow-[0_0_0_1px_#8d2441]",
                  highlighted === index &&
                    "z-30 scale-125 outline-2 outline-offset-2 outline-rose-600"
                )}
                onPointerEnter={() => onHighlight(index)}
                onPointerLeave={() => onHighlight(null)}
              />
            ))}
            {marking && (
              <span
                aria-hidden="true"
                style={markerStyle(crosshair, image)}
                className="pointer-events-none absolute z-30 hidden size-6 -translate-1/2 rounded-full border-2 border-slate-900 bg-white/40 ring-1 ring-white group-focus-visible:grid group-focus-visible:place-items-center"
              >
                <span className="size-1 rounded-full bg-slate-900" />
              </span>
            )}
          </button>
        </div>
      </div>
    </section>
  )
}
