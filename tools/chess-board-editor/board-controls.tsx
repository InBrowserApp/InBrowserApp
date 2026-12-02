import type { Color, Move } from "chess.js"
import { Button } from "@workspace/ui/components/ui/button"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "@workspace/ui/icons"
import { ChessPiece } from "./board"
import type { PieceCode } from "./core/position"
import type { Messages } from "./messages"

type Props = {
  messages: Messages
  currentFen: string
  turn: Color
  cursor: number
  totalMoves: number
  promotion: Move[]
  navigate: (cursor: number) => void
  playMove: (move: Move) => void
  cancelPromotion: () => void
}

export function BoardControls({
  messages,
  currentFen,
  turn,
  cursor,
  totalMoves,
  promotion,
  navigate,
  playMove,
  cancelPromotion,
}: Props) {
  const navigation = [
    {
      Icon: ChevronsLeft,
      text: messages.first,
      step: 0,
      disabled: cursor === 0,
    },
    {
      Icon: ChevronLeft,
      text: messages.previous,
      step: cursor - 1,
      disabled: cursor === 0,
    },
    {
      Icon: ChevronRight,
      text: messages.next,
      step: cursor + 1,
      disabled: cursor === totalMoves,
    },
    {
      Icon: ChevronsRight,
      text: messages.last,
      step: totalMoves,
      disabled: cursor === totalMoves,
    },
  ]

  return (
    <div className="grid gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1" dir="ltr">
          {navigation.map(({ Icon, text, step, disabled }) => (
            <Button
              key={text}
              type="button"
              variant="outline"
              size="icon"
              className="size-11 sm:size-8"
              aria-label={text}
              title={text}
              disabled={disabled}
              onClick={() => navigate(step)}
            >
              <Icon aria-hidden="true" />
            </Button>
          ))}
        </div>
        <ToolCopyButton
          value={currentFen}
          copyLabel={messages.copyFen}
          copiedLabel={messages.copied}
          failedLabel={messages.copyFailed}
        />
      </div>
      <div
        className="flex flex-wrap justify-between gap-x-4 gap-y-1 text-xs text-muted-foreground"
        aria-live="polite"
      >
        <span>
          {messages.side} ·{" "}
          <strong className="font-medium text-foreground">
            {turn === "w" ? messages.white : messages.black}
          </strong>
        </span>
        <span>
          {cursor === 0
            ? messages.start
            : messages.moveStatus
                .replace("{current}", String(cursor))
                .replace("{total}", String(totalMoves))}
        </span>
      </div>
      {promotion.length > 0 && (
        <fieldset>
          <legend className="mb-1.5 text-sm font-medium">
            {messages.promotion}
          </legend>
          <div className="flex flex-wrap gap-2">
            {promotion.map((move) => {
              const symbol = move.promotion!
              const piece = (
                move.color === "w" ? symbol.toUpperCase() : symbol
              ) as PieceCode
              return (
                <Button
                  key={symbol}
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label={messages.pieces[piece]}
                  onClick={() => playMove(move)}
                >
                  <ChessPiece piece={piece} className="size-6" />
                </Button>
              )
            })}
            <Button type="button" variant="ghost" onClick={cancelPromotion}>
              {messages.cancel}
            </Button>
          </div>
        </fieldset>
      )}
    </div>
  )
}
