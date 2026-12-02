import { useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Download,
  RotateCcw,
  RotateCw,
  Trash2,
  Undo2,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { Board } from "./board"
import { EMPTY, START, place, readFen, writeFen } from "./core/position"
import type { Position } from "./core/position"
import { HEIGHT, PIECE_FONT, WIDTH, drawBoard } from "./draw-board"
import type { Messages } from "./messages"
import { PositionPanel } from "./position-panel"
import type { SetupTool } from "./position-panel"

export default function XiangqiBoardEditor({
  messages,
}: {
  messages: Messages
}) {
  const [history, setHistory] = useState([START])
  const [tool, setTool] = useState<SetupTool>("move")
  const [selected, setSelected] = useState<number | null>(null)
  const [flipped, setFlipped] = useState(false)
  const [draft, setDraft] = useState<string | null>(null)
  const [fenError, setFenError] = useState(false)
  const [pngError, setPngError] = useState(false)
  const position = history.at(-1)!
  const fen = writeFen(position)

  function edit(next: Position) {
    if (position !== next) setHistory((past) => [...past, next])
    setSelected(null)
    setPngError(false)
  }

  function select(square: number) {
    const occupant = position.squares[square]
    if (tool !== "move") {
      edit(place(position, square, tool === "erase" ? null : tool))
    } else if (selected !== null && selected !== square) {
      edit(place(position, square, position.squares[selected]!, selected))
    } else {
      setSelected(occupant && selected !== square ? square : null)
    }
  }

  function discardDraft() {
    setDraft(null)
    setFenError(false)
  }

  function load(value: string) {
    const next = readFen(value)
    if (!next) {
      setFenError(true)
      return
    }
    edit(next)
    discardDraft()
  }

  function undo() {
    setHistory((past) => past.slice(0, -1))
    setSelected(null)
    setPngError(false)
  }

  async function exportPng() {
    setPngError(false)
    try {
      await document.fonts.load(PIECE_FONT, "車楚")
      const canvas = document.createElement("canvas")
      canvas.width = WIDTH
      canvas.height = HEIGHT
      const ctx = canvas.getContext("2d")
      if (!ctx) throw new Error("Canvas context unavailable")
      drawBoard(ctx, position, flipped)
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/png")
      )
      if (!blob) throw new Error("PNG encoding failed")
      downloadBlob(blob, "xiangqi-position.png")
    } catch {
      setPngError(true)
    }
  }

  return (
    <div className="grid min-w-0 gap-4 rounded-2xl border bg-card p-3 shadow-sm sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => edit(START)}
          >
            <RotateCcw aria-hidden="true" />
            {messages.start}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => edit(EMPTY)}
          >
            <Trash2 aria-hidden="true" />
            {messages.clear}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={history.length === 1}
            onClick={undo}
          >
            <Undo2 aria-hidden="true" />
            {messages.undo}
          </Button>
        </div>
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => setFlipped((value) => !value)}
        >
          <RotateCw aria-hidden="true" />
          {messages.flip}
        </Button>
      </div>

      <div className="grid min-w-0 items-start gap-5 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] lg:gap-6">
        <div className="mx-auto grid w-full max-w-[32rem] min-w-0 gap-3">
          <Board
            messages={messages}
            position={position}
            selected={selected}
            flipped={flipped}
            onSelect={select}
          />
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              onClick={() => {
                void exportPng()
              }}
            >
              <Download aria-hidden="true" />
              {messages.downloadPng}
            </Button>
            {pngError && (
              <p role="alert" className="text-sm text-destructive">
                {messages.pngError}
              </p>
            )}
          </div>
        </div>
        <PositionPanel
          messages={messages}
          tool={tool}
          side={position.side}
          fen={fen}
          draft={draft}
          error={fenError}
          onTool={(next) => {
            setTool(next)
            setSelected(null)
          }}
          onSide={(side) =>
            edit(side === position.side ? position : { ...position, side })
          }
          onEdit={(value) => {
            setDraft(value)
            setFenError(false)
          }}
          onLoad={load}
          onDiscard={discardDraft}
        />
      </div>
    </div>
  )
}
