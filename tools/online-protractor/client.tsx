import { useEffect, useState, useRef, type PointerEvent } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, ImageIcon, RotateCcw, X } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { background, draw, exportView } from "./core/board"
import {
  angle,
  clamp,
  initial,
  keys,
  width,
  type Point,
  type Key,
} from "./core/geometry"
import type english from "./messages/en.json"
export type Messages = typeof english
const arrows: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
}
export default function OnlineProtractor({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const job = useRef(0)
  const [photo, setPhoto] = useState<Awaited<ReturnType<typeof background>>>()
  const [status, setStatus] = useState<
    "loading" | "failed" | "saveFailed" | null
  >(null)
  const [selected, select] = useState<Key>("vertex")
  const [points, setPoints] = useState(initial)
  const placing = useRef(false)
  const drag = useRef<{ key: Key; offset: Point; id: number } | null>(null)
  const height = photo?.height ?? 560
  const info = angle(points)
  const value = info
    ? info.degrees.toLocaleString(lang, { maximumFractionDigits: 1 }) + "°"
    : ""
  useEffect(() => {
    draw(canvas.current!, photo?.canvas, points, selected)
  }, [photo, points, selected])
  useEffect(
    () => () => {
      job.current++
    },
    []
  )
  function reset() {
    setPoints(initial)
    select("vertex")
    drag.current = null
    placing.current = false
  }
  async function open(file?: File) {
    const request = ++job.current
    setStatus(file ? "loading" : null)
    try {
      const next = file ? await background(file) : undefined
      if (request !== job.current) return
      setPhoto(next)
      reset()
      setStatus(null)
    } catch {
      if (request === job.current) setStatus("failed")
    }
  }
  async function save() {
    if (status === "saveFailed") setStatus(null)
    try {
      const blob = await exportView(canvas.current!, value)
      if (!blob) throw new Error("PNG")
      downloadBlob(blob, "angle.png")
    } catch {
      setStatus("saveFailed")
    }
  }
  function place(key: Key, point: Point) {
    setPoints((prev) => ({ ...prev, [key]: clamp(point, height) }))
  }
  function local(
    e: PointerEvent<HTMLCanvasElement>,
    box = e.currentTarget.getBoundingClientRect()
  ) {
    return {
      x: ((e.clientX - box.left) * width) / box.width,
      y: ((e.clientY - box.top) * height) / box.height,
    }
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[1.9fr_1fr]">
      <div className="grid min-w-0 gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div aria-live="polite" className="flex items-baseline gap-3">
            <span className="font-medium">{m.angle}</span>
            <bdi
              dir="ltr"
              className="min-w-[6ch] text-3xl font-semibold tabular-nums"
            >
              {value || "—"}
            </bdi>
          </div>
          <ToolCopyButton
            key={value}
            value={value}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.copyFailed}
            className="h-auto min-h-10 whitespace-normal"
          />
        </div>
        <canvas
          ref={canvas}
          width={width * 2}
          height={height * 2}
          role="img"
          aria-label={m.angle + " " + value}
          className="block h-auto w-full cursor-crosshair touch-none rounded-xl bg-white ring-1 ring-border dark:bg-neutral-900"
          onPointerDown={(e) => {
            if (e.button !== 0 || !e.isPrimary) return
            const box = e.currentTarget.getBoundingClientRect()
            const p = local(e, box)
            const distance = (key: Key) =>
              Math.hypot(points[key].x - p.x, points[key].y - p.y)
            const nearest = keys.reduce(
              (best, k) => (distance(k) < distance(best) ? k : best),
              selected
            )
            const hit =
              !placing.current && distance(nearest) <= (20 * width) / box.width
            placing.current = false
            const key = hit ? nearest : selected
            select(key)
            if (!hit) place(key, p)
            drag.current = {
              key,
              id: e.pointerId,
              offset: hit
                ? { x: points[key].x - p.x, y: points[key].y - p.y }
                : { x: 0, y: 0 },
            }
            e.currentTarget.setPointerCapture(e.pointerId)
          }}
          onPointerMove={(e) => {
            const d = drag.current
            if (!d || d.id !== e.pointerId) return
            const p = local(e)
            place(d.key, { x: p.x + d.offset.x, y: p.y + d.offset.y })
          }}
          onLostPointerCapture={() => {
            drag.current = null
          }}
        />
        <div className="flex flex-wrap gap-2">
          {keys.map((key) => (
            <Button
              key={key}
              variant={selected === key ? "default" : "outline"}
              aria-pressed={selected === key}
              className="h-auto min-h-11 flex-auto whitespace-normal"
              onClick={() => {
                select(key)
                placing.current = true
              }}
              onKeyDown={(e) => {
                const delta = arrows[e.key]
                if (!delta) return
                e.preventDefault()
                placing.current = false
                select(key)
                const step = e.shiftKey ? 10 : 1
                place(key, {
                  x: points[key].x + delta[0] * step,
                  y: points[key].y + delta[1] * step,
                })
              }}
            >
              {m[key]}
            </Button>
          ))}
        </div>
        <p
          className={
            info ? "text-sm text-muted-foreground" : "text-sm text-destructive"
          }
        >
          {info ? m.hint : m.overlap}
        </p>
      </div>
      <div className="grid min-w-0 gap-3">
        <FileDropPicker
          name={photo?.name ?? ""}
          compactName
          labels={m}
          icon={ImageIcon}
          accept="image/png,image/jpeg,image/webp"
          formats="PNG · JPEG · WebP"
          onFile={open}
        />
        {status && (
          <p
            role={status === "loading" ? "status" : "alert"}
            className="text-sm"
          >
            {m[status]}
          </p>
        )}
        {photo && (
          <Button variant="ghost" onClick={() => open()}>
            <X />
            {m.remove}
          </Button>
        )}
        <Button
          variant="outline"
          onClick={reset}
          className="h-auto min-h-11 whitespace-normal"
        >
          <RotateCcw />
          {m.reset}
        </Button>
        <Button
          disabled={!info || status === "loading"}
          onClick={save}
          className="h-auto min-h-11 whitespace-normal"
        >
          <Download />
          {m.save}
        </Button>
      </div>
    </div>
  )
}
