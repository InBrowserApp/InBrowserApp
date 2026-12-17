import { useEffect, useId, useRef, useState, type PointerEvent } from "react"
import type { Photo, Messages } from "./client"
import { Input } from "@workspace/ui/components/ui/input"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, Undo2, Redo2 } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import {
  exportPng,
  draw,
  clamp,
  type Mark,
  type Point,
  type Tool,
} from "./core/draw"
const offsets: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
}
const tools: Tool[] = ["arrow", "box", "step", "text"]
export default function Editor({
  image,
  lang,
  m,
}: {
  image: Photo
  lang: string
  m: Messages
}) {
  const { source } = image
  const { width, height } = source
  const scale = Math.min(1, 1440 / Math.max(width, height))
  const id = useId()
  const canvas = useRef<HTMLCanvasElement>(null)
  const [tool, setTool] = useState<Tool>("arrow")
  const [label, setLabel] = useState("")
  const [color, setColor] = useState("#dc2626")
  const [marks, setMarks] = useState<Mark[]>([])
  const [redo, setRedo] = useState<Mark[]>([])
  const [cursor, setCursor] = useState<Point>()
  const [draft, setDraft] = useState<{ mark: Mark; pointer?: number }>()
  const [status, setStatus] = useState<
    "saving" | "saveError" | "failed" | null
  >(null)
  const saving = status === "saving"
  const line = tool === "arrow" || tool === "box"
  const needsLabel = tool === "text" && !label.trim()
  const center = { x: width / 2, y: height / 2 }
  useEffect(() => {
    try {
      draw(
        canvas.current!,
        source,
        draft ? [...marks, draft.mark] : marks,
        cursor
      )
    } catch {
      setStatus("failed")
    }
  }, [source, marks, draft, cursor])
  function create(point: Point): Mark {
    return {
      tool,
      from: point,
      to: point,
      color,
      label:
        tool === "step"
          ? (
              1 + marks.filter((mark) => mark.tool === "step").length
            ).toLocaleString(lang)
          : label.trim(),
    }
  }
  function commit(mark: Mark) {
    setDraft(undefined)
    const dx = mark.to.x - mark.from.x,
      dy = mark.to.y - mark.from.y
    if (
      (mark.tool === "arrow" && !dx && !dy) ||
      (mark.tool === "box" && (!dx || !dy))
    )
      return
    setMarks([...marks, mark])
    setRedo([])
    setStatus(null)
  }
  function point(e: PointerEvent<HTMLCanvasElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    return {
      x: clamp(((e.clientX - rect.left) * width) / rect.width, width),
      y: clamp(((e.clientY - rect.top) * height) / rect.height, height),
    }
  }
  async function save() {
    setStatus("saving")
    try {
      const blob = await exportPng(source, marks)
      if (canvas.current) downloadBlob(blob, image.filename + "-annotated.png")
      setStatus(null)
    } catch {
      setStatus("saveError")
    }
  }
  if (status === "failed")
    return (
      <p role="alert" className="text-sm text-destructive">
        {m.failed}
      </p>
    )
  return (
    <fieldset
      disabled={saving}
      className="grid min-w-0 gap-3 [&_button]:h-auto [&_button]:min-h-11 [&_button]:max-w-full [&_button]:whitespace-normal"
    >
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex min-w-0 flex-wrap gap-1 rounded-xl bg-muted p-1">
          {tools.map((key) => (
            <Button
              key={key}
              aria-pressed={tool === key}
              variant={tool === key ? "outline" : "ghost"}
              onClick={() => {
                setTool(key)
                setDraft(undefined)
              }}
            >
              {m[key]}
            </Button>
          ))}
        </div>
        <label className="flex min-h-11 items-center gap-2 px-1 text-sm">
          {m.color}
          <input
            type="color"
            className="h-9 w-11 cursor-pointer"
            value={color}
            onChange={(e) => setColor(e.target.value)}
          />
        </label>
        <div className="flex flex-wrap gap-1">
          <Button
            variant="outline"
            disabled={!marks.length}
            onClick={() => {
              setDraft(undefined)
              setRedo([...redo, marks.at(-1)!])
              setMarks(marks.slice(0, -1))
            }}
          >
            <Undo2 />
            {m.undo}
          </Button>
          <Button
            variant="outline"
            disabled={!redo.length}
            onClick={() => {
              setDraft(undefined)
              setMarks([...marks, redo.at(-1)!])
              setRedo(redo.slice(0, -1))
            }}
          >
            <Redo2 />
            {m.redo}
          </Button>
        </div>
      </div>
      {tool === "text" && (
        <Input
          aria-label={m.label}
          placeholder={m.label}
          dir="auto"
          value={label}
          maxLength={64}
          className="h-11"
          onChange={(e) => setLabel(e.target.value)}
        />
      )}
      <p id={id} className="text-sm text-muted-foreground">
        {line ? m.drag : tool === "text" ? m.type : m.place}
        <span className="sr-only"> {m.keyboard}</span>
      </p>
      <div className="grid min-w-0 justify-items-center overflow-hidden rounded-xl border bg-muted p-2">
        <canvas
          ref={canvas}
          role="img"
          tabIndex={0}
          aria-label={m.canvas}
          aria-describedby={id}
          width={Math.max(1, Math.round(width * scale))}
          height={Math.max(1, Math.round(height * scale))}
          className="block max-w-full cursor-crosshair touch-none bg-white focus-visible:outline-2 focus-visible:outline-ring"
          style={{
            width: "min(100%, " + (60 * width) / height + "svh)",
            aspectRatio: width + "/" + height,
          }}
          onPointerDown={(e) => {
            if (saving || !e.isPrimary || e.button !== 0 || needsLabel) return
            e.preventDefault()
            e.currentTarget.setPointerCapture(e.pointerId)
            setCursor(undefined)
            setDraft({ mark: create(point(e)), pointer: e.pointerId })
          }}
          onPointerMove={(e) => {
            if (draft && draft.pointer === e.pointerId)
              setDraft({ ...draft, mark: { ...draft.mark, to: point(e) } })
          }}
          onPointerUp={(e) => {
            if (draft && draft.pointer === e.pointerId)
              commit({ ...draft.mark, to: point(e) })
          }}
          onLostPointerCapture={(e) => {
            if (draft?.pointer === e.pointerId) setDraft(undefined)
          }}
          onFocus={() => setCursor(center)}
          onBlur={() => {
            setCursor(undefined)
            setDraft(undefined)
          }}
          onKeyDown={(e) => {
            if (
              saving ||
              e.metaKey ||
              e.ctrlKey ||
              e.altKey ||
              draft?.pointer !== undefined
            )
              return
            const pos = cursor ?? center
            const delta = offsets[e.key]
            if (delta) {
              e.preventDefault()
              const step = e.shiftKey ? 10 : 1
              const next = {
                x: clamp(pos.x + delta[0] * step, width),
                y: clamp(pos.y + delta[1] * step, height),
              }
              setCursor(next)
              if (draft) setDraft({ mark: { ...draft.mark, to: next } })
            } else if (e.key === "Escape") {
              setDraft(undefined)
            } else if (e.key === "Enter" && !e.repeat && !needsLabel) {
              e.preventDefault()
              if (draft) commit(draft.mark)
              else if (line) setDraft({ mark: create(pos) })
              else commit(create(pos))
            }
          }}
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span dir="ltr" className="text-sm text-muted-foreground">
          {width} × {height} px
        </span>
        <Button disabled={!marks.length || !!draft} onClick={save}>
          <Download />
          {saving ? m.saving : m.download}
        </Button>
      </div>
      {status === "saveError" && (
        <p role="alert" className="text-sm text-destructive">
          {m.saveError}
        </p>
      )}
    </fieldset>
  )
}
