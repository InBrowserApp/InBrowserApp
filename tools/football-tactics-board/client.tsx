import { useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import {
  CircleDot,
  Download,
  Eraser,
  Goal,
  MousePointer2,
  Trash2,
  Undo2,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { BoardView } from "./board-view"
import {
  BOARD_HEIGHT,
  BOARD_WIDTH,
  EMPTY,
  EXAMPLE,
  addArrow,
  moveMarker,
  placeMarker,
  removeItem,
} from "./core/board"
import type { Board, Mode } from "./core/board"
import type { Messages } from "./messages"
import { EXPORT_SCALE, TEAM_COLORS, drawBoard } from "./render"

const MODES = ["move", "home", "away", "ball", "run", "pass"] as const

function ModeIcon({ mode }: { mode: Mode }) {
  if (mode === "move") return <MousePointer2 aria-hidden="true" />
  if (mode === "ball") return <CircleDot aria-hidden="true" />
  if (mode === "home" || mode === "away")
    return (
      <span
        aria-hidden="true"
        className={`size-3 ring-1 ring-white/70 ring-inset ${mode === "home" ? "rounded-full" : "rounded-[3px]"}`}
        style={{ backgroundColor: TEAM_COLORS[mode] }}
      />
    )
  return (
    <span
      aria-hidden="true"
      dir="ltr"
      className="relative flex w-4 items-center justify-end text-[#735313] group-aria-pressed:text-[#ffd27a] dark:text-[#ffd27a]"
      style={mode === "pass" ? { color: "currentColor" } : undefined}
    >
      <span
        className="absolute start-0 end-0.5 border-t-2 border-current"
        style={{ borderTopStyle: mode === "pass" ? "dashed" : "solid" }}
      />
      <span className="size-1.5 rotate-45 border-t-2 border-r-2 border-current" />
    </span>
  )
}

export default function FootballTacticsBoard({
  messages: m,
}: {
  messages: Messages
}) {
  const [history, setHistory] = useState([EXAMPLE])
  const [mode, setMode] = useState<Mode>("move")
  const [selected, select] = useState<number | null>(null)
  const [error, setError] = useState(false)
  const nextId = useRef(26)
  const board = history.at(-1)!
  const selectedItem =
    selected !== null &&
    (board.markers.some((marker) => marker.id === selected) ||
      board.arrows.some((arrow) => arrow.id === selected))

  function commit(edit: (current: Board) => Board) {
    setHistory((past) => {
      const current = past.at(-1)!
      const next = edit(current)
      return next === current ? past : [...past, next]
    })
    setError(false)
  }

  function replace(next: Board) {
    commit(() => next)
    select(null)
    setMode("move")
  }

  function remove(id: number) {
    commit((current) => removeItem(current, id))
    select(null)
  }

  function download() {
    setError(false)
    const canvas = document.createElement("canvas")
    canvas.width = BOARD_WIDTH * EXPORT_SCALE
    canvas.height = BOARD_HEIGHT * EXPORT_SCALE
    const context = canvas.getContext("2d")
    if (!context) {
      setError(true)
      return
    }
    drawBoard(context, board)
    canvas.toBlob((blob) => {
      if (blob) downloadBlob(blob, "football-tactics-board.png")
      else setError(true)
    }, "image/png")
  }

  return (
    <div className="mx-auto grid max-w-5xl min-w-0 gap-4 rounded-2xl border bg-card p-3 shadow-sm sm:p-5">
      <div className="flex flex-wrap gap-2">
        {MODES.map((kind) => (
          <Button
            key={kind}
            type="button"
            size="sm"
            aria-pressed={mode === kind}
            variant={mode === kind ? "default" : "outline"}
            className="group min-h-9"
            onClick={() => {
              setMode(kind)
              select(null)
            }}
          >
            <ModeIcon mode={kind} />
            {m[kind]}
          </Button>
        ))}
      </div>
      <BoardView
        board={board}
        selected={selected}
        mode={mode}
        messages={m}
        select={select}
        onMove={(id, point) =>
          commit((current) => moveMarker(current, id, point))
        }
        onPlace={(kind, point) => {
          const id = nextId.current++
          commit((current) => placeMarker(current, id, kind, point))
        }}
        onArrow={(path) => {
          const id = nextId.current++
          commit((current) => addArrow(current, { id, ...path }))
        }}
        onRemove={remove}
      />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="min-h-9"
            onClick={() => replace(EXAMPLE)}
          >
            <Goal aria-hidden="true" />
            {m.example}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="min-h-9"
            disabled={!selectedItem}
            onClick={() => {
              if (selected !== null) remove(selected)
            }}
          >
            <Eraser aria-hidden="true" />
            {m.remove}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="min-h-9"
            disabled={history.length === 1}
            onClick={() => {
              setHistory((past) => (past.length > 1 ? past.slice(0, -1) : past))
              select(null)
              setError(false)
            }}
          >
            <Undo2 aria-hidden="true" />
            {m.undo}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="min-h-9"
            onClick={() => replace(EMPTY)}
          >
            <Trash2 aria-hidden="true" />
            {m.clear}
          </Button>
        </div>
        <Button type="button" className="min-h-9" onClick={download}>
          <Download aria-hidden="true" />
          {m.download}
        </Button>
      </div>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {m.exportError}
        </p>
      )}
    </div>
  )
}
