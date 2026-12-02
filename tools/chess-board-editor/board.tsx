import { useState } from "react"
import type { KeyboardEvent } from "react"
import { SQUARES } from "chess.js"
import type { Square } from "chess.js"
import {
  ChessBishop,
  ChessKing,
  ChessKnight,
  ChessPawn,
  ChessQueen,
  ChessRook,
} from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"
import type { PieceCode, Position } from "./core/position"
import type { Messages } from "./messages"

const FILES = "abcdefgh"
const REVERSED_SQUARES = [...SQUARES].reverse()
const PIECE_ICONS = {
  p: ChessPawn,
  n: ChessKnight,
  b: ChessBishop,
  r: ChessRook,
  q: ChessQueen,
  k: ChessKing,
}

export function ChessPiece({
  piece,
  className,
}: {
  piece: PieceCode
  className?: string
}) {
  const lower = piece.toLowerCase() as Lowercase<PieceCode>
  const Icon = PIECE_ICONS[lower]
  return (
    <Icon
      aria-hidden="true"
      className={cn(
        "pointer-events-none drop-shadow-[0_1px_1px_#121b2066]",
        piece === lower
          ? "fill-[#334155] text-[#0f172a]"
          : "fill-[#fbf7e9] text-[#475569]",
        className
      )}
      strokeWidth={1.4}
    />
  )
}

type BoardProps = {
  messages: Messages
  position: Position
  flipped: boolean
  selected: Square | null
  destinations: Square[]
  lastMove?: { from: Square; to: Square }
  onSquare: (square: Square) => void
}

export function ChessBoard({
  messages,
  position,
  flipped,
  selected,
  destinations,
  lastMove,
  onSquare,
}: BoardProps) {
  const [focused, setFocused] = useState<Square>("e2")
  const squares = flipped ? REVERSED_SQUARES : SQUARES

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const [row, column] = [Math.floor(index / 8), index % 8]
    const next = {
      ArrowLeft: column > 0 ? index - 1 : index,
      ArrowRight: column < 7 ? index + 1 : index,
      ArrowUp: row > 0 ? index - 8 : index,
      ArrowDown: row < 7 ? index + 8 : index,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    event.currentTarget.parentElement
      ?.querySelector<HTMLButtonElement>(`[data-square="${squares[next]}"]`)
      ?.focus()
  }

  return (
    <div
      role="group"
      aria-label={messages.board}
      dir="ltr"
      className="grid aspect-square grid-cols-8 grid-rows-8 overflow-hidden rounded-xl border border-black/15 shadow-sm dark:border-white/15"
    >
      {squares.map((square, index) => {
        const piece = position.squares[SQUARES.indexOf(square)]
        const column = index % 8
        const row = Math.floor(index / 8)
        const dark =
          (FILES.indexOf(square.charAt(0)) + Number(square[1])) % 2 === 1
        const isSelected = square === selected
        const target = destinations.includes(square)
        const highlighted = lastMove?.from === square || lastMove?.to === square

        return (
          <button
            key={square}
            type="button"
            data-square={square}
            aria-label={
              piece ? `${square} · ${messages.pieces[piece]}` : square
            }
            aria-pressed={isSelected}
            tabIndex={focused === square ? 0 : -1}
            onClick={() => onSquare(square)}
            onFocus={() => setFocused(square)}
            onKeyDown={(event) => navigate(event, index)}
            className={cn(
              "relative grid min-w-0 cursor-pointer place-items-center focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#12483c]",
              dark
                ? "bg-[#86a394] text-[#172e26]"
                : "bg-[#eef0df] text-[#294436]",
              highlighted && (dark ? "bg-[#a6b97b]" : "bg-[#dce9a8]"),
              isSelected && "z-1 ring-2 ring-[#12483c] ring-inset"
            )}
          >
            {column === 0 && (
              <span
                aria-hidden="true"
                className="absolute top-0.5 left-1 font-mono text-[9px] leading-none font-semibold sm:text-xs"
              >
                {square[1]}
              </span>
            )}
            {row === 7 && (
              <span
                aria-hidden="true"
                className="absolute right-1 bottom-0.5 font-mono text-[9px] leading-none font-semibold sm:text-xs"
              >
                {square[0]}
              </span>
            )}
            {piece && <ChessPiece piece={piece} className="size-[68%]" />}
            {target && (
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute rounded-full",
                  piece
                    ? "inset-0.5 border-3 border-[#183d32]/60"
                    : "size-[28%] bg-[#183d32]/45"
                )}
              />
            )}
          </button>
        )
      })}
    </div>
  )
}
