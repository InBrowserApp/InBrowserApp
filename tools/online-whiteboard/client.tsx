import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type KeyboardEvent,
} from "react"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Undo2,
  Redo2,
  Trash2,
  Maximize2,
  Minimize2,
  Download,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useFullscreenDialog } from "@workspace/ui/lib/use-fullscreen-dialog"
import { canvasBlob } from "@workspace/raster-image/browser-canvas"
import {
  Board,
  clamp,
  extend,
  inks,
  sizes,
  width,
  height,
  type Point,
  type Mark,
} from "./core/board"
import type english from "./messages/en.json"
export type Messages = typeof english
import { BrushControls, type Brush } from "./brush"
const directions: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
}
const center = { x: width / 2, y: height / 2 }
function point(e: PointerEvent<HTMLCanvasElement>) {
  const box = e.currentTarget.getBoundingClientRect()
  return clamp(
    ((e.clientX - box.left) * width) / box.width,
    ((e.clientY - box.top) * height) / box.height
  )
}
export default function OnlineWhiteboard({
  messages: m,
}: {
  messages: Messages
}) {
  const full = useFullscreenDialog()
  const normal = useRef<HTMLCanvasElement>(null)
  const large = useRef<HTMLCanvasElement>(null)
  const draft = useRef<{ id?: number; mark: Mark } | null>(null)
  const [board, setBoard] = useState<Board>()
  const [brush, setBrush] = useState<Brush>({
    tool: "pen",
    ink: "black",
    size: "medium",
  })
  const { tool, ink, size } = brush
  const [cursor, setCursor] = useState<Point>()
  const [status, setStatus] = useState<"busy" | "failed" | null>(null)
  const [, refresh] = useState(0)
  useEffect(() => {
    const b = new Board()
    b.preview(normal.current!)
    setBoard(b)
  }, [])
  function canvas() {
    return full.dialog.current?.open ? large.current! : normal.current!
  }
  function sync() {
    board!.preview(canvas())
    if (status === "failed") setStatus(null)
    refresh((n) => n + 1)
  }
  function start(p: Point, id?: number) {
    if (tool === "eraser" && board!.blank) return
    draft.current = {
      id,
      mark: { tool, color: inks[ink], size: sizes[size], points: [p] },
    }
    board!.preview(canvas(), draft.current.mark)
  }
  function finish(commit: boolean) {
    if (!draft.current) return
    const { mark } = draft.current
    if (commit) board!.commit(mark)
    draft.current = null
    sync()
  }
  function move(p: Point) {
    if (!draft.current) return
    extend(draft.current.mark, p)
    board!.preview(canvas(), draft.current.mark)
  }
  function action(key: "undo" | "redo" | "clear") {
    draft.current = null
    if (key === "clear") board!.commit(null)
    else board![key]()
    sync()
  }
  function keyDown(e: KeyboardEvent<HTMLCanvasElement>) {
    if (e.key === "Escape" && draft.current) {
      e.preventDefault()
      finish(false)
      return
    }
    if (!board || draft.current?.id !== undefined) return
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
      e.preventDefault()
      action(e.shiftKey ? "redo" : "undo")
      return
    }
    const p = cursor ?? center
    if (e.key === "Enter") {
      e.preventDefault()
      if (e.repeat) return
      setCursor(p)
      if (draft.current) finish(true)
      else start(p)
      return
    }
    const offset = directions[e.key]
    if (!offset) return
    e.preventDefault()
    const step = e.shiftKey ? 50 : 5
    const next = clamp(p.x + offset[0] * step, p.y + offset[1] * step)
    setCursor(next)
    move(next)
  }
  async function save() {
    setStatus("busy")
    try {
      const blob = await canvasBlob(board!.image, "image/png", 1)
      if (!blob) throw new Error("PNG")
      downloadBlob(blob, "whiteboard.png")
      setStatus(null)
    } catch {
      setStatus("failed")
    }
  }
  function view(expanded: boolean) {
    return (
      <div
        className={
          expanded
            ? "flex h-full min-h-60 flex-col gap-2"
            : "grid min-w-0 gap-3"
        }
      >
        <fieldset
          disabled={!board}
          className="flex min-w-0 flex-wrap items-center gap-2 rounded-xl border bg-card p-2"
        >
          <BrushControls m={m} brush={brush} set={setBrush} />
          <div className="ms-auto flex flex-wrap justify-end gap-0.5">
            {(
              [
                ["undo", Undo2, !board?.canUndo],
                ["redo", Redo2, !board?.canRedo],
                ["clear", Trash2, board?.blank],
              ] as const
            ).map(([k, Icon, disabled]) => (
              <Button
                key={k}
                size="icon"
                className="size-10"
                title={m[k]}
                aria-label={m[k]}
                variant="ghost"
                disabled={disabled}
                onClick={() => action(k)}
              >
                <Icon />
              </Button>
            ))}
            <Button
              size="icon"
              className="size-10"
              title={expanded ? m.close : m.expand}
              aria-label={expanded ? m.close : m.expand}
              variant="ghost"
              onClick={(e) => {
                if (expanded) full.close()
                else {
                  full.open(e.currentTarget)
                  board!.preview(large.current!)
                }
              }}
            >
              {expanded ? <Minimize2 /> : <Maximize2 />}
            </Button>
            <Button
              disabled={status === "busy" || board?.blank}
              className="h-auto min-h-10 max-w-full whitespace-normal"
              onClick={save}
            >
              <Download />
              {m.download}
            </Button>
          </div>
        </fieldset>
        {status === "failed" && (
          <p role="alert" className="text-sm text-destructive">
            {m.failed}
          </p>
        )}
        <div
          className={
            expanded
              ? "[container-type:size] grid min-h-0 flex-1 place-items-center"
              : "grid min-w-0"
          }
        >
          <div
            className={
              "relative overflow-hidden rounded-xl border border-neutral-300 bg-white focus-within:ring-2 focus-within:ring-ring " +
              (expanded ? "w-[min(100cqw,160cqh)]" : "w-full")
            }
          >
            <canvas
              width={width}
              height={height}
              ref={expanded ? large : normal}
              role="img"
              tabIndex={0}
              aria-label={m.board + ". " + m.keyboard}
              className="block h-auto w-full cursor-crosshair touch-none outline-none select-none"
              onPointerDown={(e) => {
                if (!board || draft.current || e.button !== 0) return
                e.currentTarget.focus({ preventScroll: true })
                setCursor(undefined)
                e.currentTarget.setPointerCapture(e.pointerId)
                start(point(e), e.pointerId)
              }}
              onPointerMove={(e) => {
                if (draft.current?.id === e.pointerId) move(point(e))
              }}
              onPointerUp={(e) => {
                if (draft.current?.id === e.pointerId) {
                  extend(draft.current.mark, point(e))
                  finish(true)
                }
              }}
              onLostPointerCapture={(e) => {
                if (draft.current?.id === e.pointerId) finish(false)
              }}
              onKeyDown={keyDown}
              onFocus={(e) => {
                if (e.currentTarget.matches(":focus-visible")) setCursor(center)
              }}
              onBlur={() => {
                setCursor(undefined)
                finish(draft.current?.id === undefined)
              }}
            />
            {cursor && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-black ring-2 ring-white"
                style={{
                  left: (cursor.x / width) * 100 + "%",
                  top: (cursor.y / height) * 100 + "%",
                }}
              />
            )}
          </div>
        </div>
      </div>
    )
  }
  return (
    <div className="grid min-w-0 gap-3 [overflow-wrap:anywhere]">
      <p className="text-sm text-muted-foreground">{m.hint}</p>
      {view(false)}
      <dialog
        ref={full.dialog}
        onClose={() => {
          finish(false)
          board?.preview(normal.current!)
        }}
        onCancel={full.cancel}
        aria-label={m.board}
        className="fixed inset-0 m-0 h-dvh max-h-none w-dvw max-w-none border-0 bg-background p-0 text-foreground"
      >
        <div
          ref={full.surface}
          className="size-full overflow-auto bg-background p-2 text-foreground"
        >
          {view(true)}
        </div>
      </dialog>
    </div>
  )
}
