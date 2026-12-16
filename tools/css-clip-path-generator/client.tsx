import { useEffect, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { percent, polygon, presets, type Point } from "./core/polygon"
import type english from "./messages/en.json"
export type Messages = typeof english

const shapes = (Object.keys(presets) as (keyof typeof presets)[]).map(
  (key) => ({
    key,
    shape: presets[key],
    path: polygon(presets[key]),
  })
)

const arrows: Record<string, Point> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
}

export default function CssClipPathGenerator({
  messages: m,
}: Readonly<{ messages: Messages }>) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [points, setPoints] = useState<Point[]>(presets.hexagon)
  const [index, select] = useState(0)
  const current = points[index]!
  const path = polygon(points)
  const css = "clip-path: " + path + ";"
  const name = (i: number) => m.point.replace("{n}", String(i + 1))
  const offset = useRef<Point>([0, 0])
  function move(i: number, x: number, y: number) {
    const point: Point = [percent(x), percent(y)]
    if (points[i]![0] === point[0] && points[i]![1] === point[1]) return
    const next = points.slice()
    next[i] = point
    setPoints(next)
  }
  function add() {
    const [x, y] = points[(index + 1) % points.length]!
    const next = points.slice()
    next.splice(index + 1, 0, [
      percent((x + current[0]) / 2),
      percent((y + current[1]) / 2),
    ])
    setPoints(next)
    select(index + 1)
  }
  function remove() {
    setPoints(points.filter((_, i) => i !== index))
    select(Math.min(index, points.length - 2))
  }
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <div className="grid min-w-0 content-center gap-4 rounded-xl border p-4">
        <div className="mx-auto w-full max-w-96 p-4">
          <div
            role="group"
            aria-label={m.preview}
            dir="ltr"
            className="relative aspect-square bg-muted outline outline-border select-none"
            style={{
              backgroundImage:
                "linear-gradient(to right, var(--border) 1px, transparent 1px),linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
              backgroundSize: "10% 10%",
            }}
          >
            <div
              className="absolute inset-0 bg-linear-to-br from-violet-600 via-blue-500 to-teal-400"
              style={{ clipPath: path }}
            />
            {points.map(([x, y], i) => (
              <button
                type="button"
                key={i}
                disabled={!ready}
                aria-label={name(i)}
                aria-pressed={index === i}
                className={
                  "absolute grid size-9 -translate-x-1/2 -translate-y-1/2 cursor-grab touch-none place-items-center rounded-full focus-visible:z-20 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 active:cursor-grabbing " +
                  (index === i ? "z-10" : "")
                }
                style={{ left: x + "%", top: y + "%" }}
                onClick={() => select(i)}
                onPointerDown={(e) => {
                  if (e.button !== 0 || !e.isPrimary) return
                  const handle = e.currentTarget
                  const rect = handle.getBoundingClientRect()
                  offset.current = [
                    e.clientX - rect.left - rect.width / 2,
                    e.clientY - rect.top - rect.height / 2,
                  ]
                  handle.setPointerCapture(e.pointerId)
                  select(i)
                }}
                onPointerMove={(e) => {
                  const handle = e.currentTarget
                  if (!e.isPrimary || !handle.hasPointerCapture(e.pointerId))
                    return
                  const rect = handle.parentElement!.getBoundingClientRect()
                  move(
                    i,
                    (100 * (e.clientX - offset.current[0] - rect.left)) /
                      rect.width,
                    (100 * (e.clientY - offset.current[1] - rect.top)) /
                      rect.height
                  )
                }}
                onKeyDown={(e) => {
                  const delta = arrows[e.key]
                  if (!delta || e.altKey || e.ctrlKey || e.metaKey) return
                  e.preventDefault()
                  select(i)
                  move(i, x + delta[0], y + delta[1])
                }}
              >
                <span
                  className={
                    "grid size-7 place-items-center rounded-full border-2 border-white text-xs font-semibold shadow-md " +
                    (index === i
                      ? "bg-slate-950 text-white ring-2 ring-slate-950"
                      : "bg-white text-slate-950 ring-1 ring-slate-500")
                  }
                >
                  {i + 1}
                </span>
              </button>
            ))}
          </div>
        </div>
        <p className="text-center text-sm text-muted-foreground">{m.drag}</p>
      </div>
      <fieldset
        disabled={!ready}
        className="grid min-w-0 content-center gap-4 rounded-xl border p-4 sm:p-5"
      >
        <fieldset className="min-w-0">
          <legend className="mb-2 font-medium">{m.shapes}</legend>
          <div className="flex flex-wrap gap-2">
            {shapes.map(({ key, shape, path: shapePath }) => {
              const active = path === shapePath
              return (
                <Button
                  type="button"
                  className="h-auto min-h-10 max-w-full whitespace-normal"
                  key={key}
                  aria-pressed={active}
                  variant={active ? "default" : "outline"}
                  onClick={() => {
                    setPoints(shape)
                    select(0)
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="size-4 shrink-0 bg-current"
                    style={{ clipPath: shapePath }}
                  />
                  {m[key]}
                </Button>
              )
            })}
          </div>
        </fieldset>
        <label className="flex flex-wrap items-center justify-between gap-2 font-medium">
          {m.selected}
          <select
            className="h-10 max-w-full rounded-lg border bg-background px-3 text-base"
            value={index}
            onChange={(e) => select(Number(e.currentTarget.value))}
          >
            {points.map((_, i) => (
              <option key={i} value={i}>
                {name(i)}
              </option>
            ))}
          </select>
        </label>
        {(["X", "Y"] as const).map((axis, i) => (
          <label
            key={axis}
            className="flex min-w-0 items-center gap-3 font-mono"
            dir="ltr"
          >
            {axis}
            <input
              aria-label={axis}
              type="range"
              min="0"
              max="100"
              step="0.1"
              className="h-9 min-w-0 grow cursor-pointer accent-primary"
              value={current[i]}
              aria-valuetext={current[i] + "%"}
              onChange={(e) => {
                const next: Point = [...current]
                next[i] = e.currentTarget.valueAsNumber
                move(index, ...next)
              }}
            />
            <span className="w-16 text-end">{current[i]}%</span>
          </label>
        ))}
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            className="h-auto min-h-10 max-w-full whitespace-normal"
            onClick={add}
          >
            {m.add}
          </Button>
          <Button
            type="button"
            variant="outline"
            className="h-auto min-h-10 max-w-full whitespace-normal"
            onClick={remove}
            disabled={points.length === 3}
          >
            {m.remove}
          </Button>
        </div>
      </fieldset>
      <div className="grid min-w-0 content-start gap-3 rounded-xl border bg-muted/40 p-4 md:col-span-2">
        <div className="flex items-center justify-between gap-2">
          <span className="font-medium">CSS</span>
          <ToolCopyButton
            key={css}
            variant="default"
            value={css}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <code dir="ltr" className="text-sm leading-6">
          {css}
        </code>
      </div>
    </div>
  )
}
