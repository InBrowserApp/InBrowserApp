import { useEffect, useRef, useState, type PointerEvent } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Download, Eraser, Pencil, Text, Undo2 } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import {
  exportSignature,
  fonts,
  inks,
  stroke,
  typeName,
  widths,
  type Point,
} from "./signature"
import type english from "./messages/en.json"

export type Messages = typeof english
const choices =
  "h-11 w-full min-w-0 rounded-md border border-input bg-background px-2 text-base"

function point(e: PointerEvent<HTMLCanvasElement>) {
  const canvas = e.currentTarget
  const box = canvas.getBoundingClientRect()
  return {
    x: ((e.clientX - box.left) * canvas.width) / box.width,
    y: ((e.clientY - box.top) * canvas.height) / box.height,
  }
}

export default function OnlineSignatureMaker({
  messages: m,
}: {
  messages: Messages
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const pending = useRef<{ id: number; points: Point[] } | null>(null)
  const [ready, setReady] = useState(false)
  const [draw, setDraw] = useState(true)
  const [ink, setInk] = useState<keyof typeof inks>("black")
  const [width, setWidth] = useState<keyof typeof widths>("medium")
  const [font, setFont] = useState<keyof typeof fonts>("script")
  const [name, setName] = useState("")
  const [lines, setLines] = useState<Point[][]>([])
  const [drawing, setDrawing] = useState(false)
  const [error, setError] = useState(false)
  const [scriptReady, setScriptReady] = useState(false)
  const loading = !draw && font === "script" && !scriptReady
  useEffect(() => {
    if (!loading) return
    // If the bundled face is unavailable, use the browser's cursive fallback.
    const enablePreview = () => setScriptReady(true)
    void document.fonts.load(fonts.script).then(enablePreview, enablePreview)
  }, [loading])
  const empty = draw ? !lines.length : !name.trim()
  useEffect(() => setReady(true), [])
  useEffect(() => {
    const ctx = canvas.current!.getContext("2d")!
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
    ctx.fillStyle = ctx.strokeStyle = inks[ink]
    ctx.lineWidth = widths[width]
    ctx.lineCap = ctx.lineJoin = "round"
    if (draw) for (const line of lines) stroke(ctx, line)
    else if (!loading && name.trim()) typeName(ctx, name.trim(), fonts[font])
    setError(false)
  }, [draw, lines, ink, width, font, name, loading])

  function start(e: PointerEvent<HTMLCanvasElement>) {
    if (!ready || !draw || pending.current || e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    const points = [point(e)]
    pending.current = { id: e.pointerId, points }
    setDrawing(true)
    stroke(e.currentTarget.getContext("2d")!, points)
  }
  function move(e: PointerEvent<HTMLCanvasElement>) {
    const current = pending.current
    if (current?.id !== e.pointerId) return
    const last = current.points[current.points.length - 1]!
    const next = point(e)
    if (next.x === last.x && next.y === last.y) return
    current.points.push(next)
    stroke(e.currentTarget.getContext("2d")!, [last, next])
  }
  function finish(e: PointerEvent<HTMLCanvasElement>) {
    if (pending.current?.id !== e.pointerId) return
    if (e.type === "pointerup") move(e)
    const { points } = pending.current
    pending.current = null
    setLines((old) => [...old, points])
    setDrawing(false)
  }
  async function save() {
    try {
      const png = await exportSignature(canvas.current!.getContext("2d")!)
      if (!png) {
        setError(true)
        return
      }
      downloadBlob(png, "signature.png")
    } catch {
      setError(true)
    }
  }
  return (
    <div className="mx-auto grid w-full max-w-3xl min-w-0 gap-4 [overflow-wrap:anywhere]">
      <fieldset disabled={!ready || drawing} className="grid min-w-0 gap-4">
        <div
          role="group"
          aria-label={m.method}
          className="grid grid-cols-2 gap-2"
        >
          <Button
            className="h-auto min-h-11 whitespace-normal"
            aria-pressed={draw}
            variant={draw ? "default" : "outline"}
            onClick={() => setDraw(true)}
          >
            <Pencil />
            {m.draw}
          </Button>
          <Button
            className="h-auto min-h-11 whitespace-normal"
            aria-pressed={!draw}
            variant={!draw ? "default" : "outline"}
            onClick={() => setDraw(false)}
          >
            <Text />
            {m.type}
          </Button>
        </div>
        {!draw && (
          <label className="grid gap-2 text-sm font-medium">
            {m.name}
            <Input
              dir="auto"
              autoComplete="off"
              spellCheck={false}
              className="h-11 md:text-base"
              value={name}
              onChange={(e) => setName(e.currentTarget.value)}
            />
          </label>
        )}
        <div className="grid min-w-0 grid-cols-2 items-end gap-3">
          <label className="grid min-w-0 gap-2 text-sm font-medium">
            {m.ink}
            <span className="flex min-w-0 items-center gap-2">
              <span
                className="size-5 shrink-0 rounded-full border border-white/50"
                style={{ backgroundColor: inks[ink] }}
              />
              <select
                className={choices}
                value={ink}
                onChange={(e) =>
                  setInk(e.currentTarget.value as keyof typeof inks)
                }
              >
                {Object.keys(inks).map((k) => (
                  <option value={k} key={k}>
                    {m[k as keyof typeof inks]}
                  </option>
                ))}
              </select>
            </span>
          </label>
          {draw ? (
            <label className="grid min-w-0 gap-2 text-sm font-medium">
              {m.width}
              <select
                className={choices}
                value={width}
                onChange={(e) =>
                  setWidth(e.currentTarget.value as keyof typeof widths)
                }
              >
                {Object.keys(widths).map((k) => (
                  <option value={k} key={k}>
                    {m[k as keyof typeof widths]}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <label className="grid min-w-0 gap-2 text-sm font-medium">
              {m.style}
              <select
                className={choices}
                value={font}
                onChange={(e) =>
                  setFont(e.currentTarget.value as keyof typeof fonts)
                }
              >
                {Object.keys(fonts).map((k) => (
                  <option value={k} key={k}>
                    {m[k as keyof typeof fonts]}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>
      </fieldset>
      <div className="relative rounded-xl border bg-white">
        <canvas
          ref={canvas}
          width={1600}
          height={720}
          role="img"
          aria-label={draw ? m.pad : m.preview}
          className={`block h-auto w-full rounded-xl ${draw ? "cursor-crosshair touch-none select-none" : ""}`}
          onPointerDown={start}
          onPointerMove={move}
          onPointerUp={finish}
          onPointerCancel={finish}
          onLostPointerCapture={finish}
        />
        {empty && !drawing && (
          <span className="pointer-events-none absolute inset-0 flex items-center justify-center px-4 text-center text-sm text-gray-600">
            {draw ? m.hint : m.preview}
          </span>
        )}
      </div>
      <fieldset
        disabled={!ready || drawing}
        className="flex min-w-0 flex-wrap items-center gap-2 [&_button]:h-auto [&_button]:min-h-11 [&_button]:max-w-full [&_button]:whitespace-normal"
      >
        {draw && (
          <Button
            variant="outline"
            disabled={empty}
            onClick={() => setLines(lines.slice(0, -1))}
          >
            <Undo2 />
            {m.undo}
          </Button>
        )}
        <Button
          variant="outline"
          disabled={draw ? empty : !name}
          onClick={() => (draw ? setLines([]) : setName(""))}
        >
          <Eraser />
          {m.clear}
        </Button>
        <Button className="ms-auto" disabled={empty || loading} onClick={save}>
          <Download />
          {m.download}
        </Button>
      </fieldset>
      {error && (
        <p className="text-sm text-destructive" role="alert">
          {m.error}
        </p>
      )}
      <p className="text-sm text-muted-foreground">{m.note}</p>
    </div>
  )
}
