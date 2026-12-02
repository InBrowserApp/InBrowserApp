import { useId } from "react"
import type { Color } from "chess.js"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Eraser, MousePointer2, Play, RotateCcw } from "@workspace/ui/icons"
import { ChessPiece } from "./board"
import { CASTLING, hasCastlingPieces, writeFen } from "./core/position"
import type { Castling, PieceCode, Position } from "./core/position"
import type { Messages } from "./messages"

const PALETTE = [
  "K",
  "Q",
  "R",
  "B",
  "N",
  "P",
  "k",
  "q",
  "r",
  "b",
  "n",
  "p",
] as const
export type SetupTool = PieceCode | "move" | "erase"

type Props = {
  messages: Messages
  position: Position
  tool: SetupTool
  fenDraft: string | null
  error: string | null
  onTool: (tool: SetupTool) => void
  onTurn: (turn: Color) => void
  onCastling: (right: Castling) => void
  onReset: (clear: boolean) => void
  onFen: (value: string) => void
  onLoad: () => void
  onPlay: () => void
}

export function SetupPanel({
  messages,
  position,
  tool,
  fenDraft,
  error,
  onTool,
  onTurn,
  onCastling,
  onReset,
  onFen,
  onLoad,
  onPlay,
}: Props) {
  const fen = writeFen(position)
  const fenId = useId()
  return (
    <div className="grid min-w-0 gap-5">
      <div className="grid gap-2.5">
        <div className="grid grid-cols-6 gap-1.5" dir="ltr">
          {PALETTE.map((piece) => (
            <Button
              key={piece}
              variant={tool === piece ? "secondary" : "outline"}
              className="h-10 px-0 aria-pressed:ring-2 aria-pressed:ring-primary"
              type="button"
              aria-label={messages.pieces[piece]}
              title={messages.pieces[piece]}
              aria-pressed={tool === piece}
              onClick={() => onTool(piece)}
            >
              <ChessPiece piece={piece} className="size-7" />
            </Button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            size="sm"
            variant={tool === "move" ? "secondary" : "outline"}
            aria-pressed={tool === "move"}
            onClick={() => onTool("move")}
          >
            <MousePointer2 aria-hidden="true" />
            {messages.movePieces}
          </Button>
          <Button
            type="button"
            size="sm"
            variant={tool === "erase" ? "secondary" : "outline"}
            aria-pressed={tool === "erase"}
            onClick={() => onTool("erase")}
          >
            <Eraser aria-hidden="true" />
            {messages.erase}
          </Button>
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">
          {messages.setupHint}
        </p>
      </div>

      <fieldset className="grid gap-2">
        <legend className="mb-2 text-sm font-medium">{messages.side}</legend>
        <div className="flex flex-wrap gap-2">
          {(["w", "b"] as const).map((color) => (
            <Button
              type="button"
              key={color}
              size="sm"
              variant={position.turn === color ? "secondary" : "outline"}
              aria-pressed={position.turn === color}
              onClick={() => onTurn(color)}
            >
              <span
                aria-hidden="true"
                className={
                  color === "w"
                    ? "size-3 rounded-full border border-slate-400 bg-white"
                    : "size-3 rounded-full border border-slate-500 bg-slate-900"
                }
              />
              {color === "w" ? messages.white : messages.black}
            </Button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2 text-sm font-medium">
          {messages.castling}
        </legend>
        <div className="grid grid-cols-2 gap-2">
          {CASTLING.map((right) => (
            <label
              key={right}
              className="flex min-w-0 items-start gap-2 text-sm has-disabled:text-muted-foreground"
            >
              <input
                type="checkbox"
                className="mt-1 accent-primary"
                checked={position.castling.includes(right)}
                disabled={
                  !position.castling.includes(right) &&
                  !hasCastlingPieces(position.squares, right)
                }
                onChange={() => onCastling(right)}
              />
              <span>
                {right === "K" || right === "Q"
                  ? messages.white
                  : messages.black}{" "}
                ·{" "}
                {right === "K" || right === "k"
                  ? messages.kingside
                  : messages.queenside}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-2.5 border-t pt-4">
        <Label htmlFor={fenId}>FEN</Label>
        <Textarea
          id={fenId}
          dir="ltr"
          spellCheck={false}
          className="min-h-14 resize-y font-mono text-xs break-all"
          value={fenDraft ?? fen}
          onChange={(event) => onFen(event.target.value)}
          aria-describedby={`${fenId}-hint`}
        />
        <p id={`${fenId}-hint`} className="text-xs text-muted-foreground">
          {messages.fenHint}
        </p>
        <div className="flex flex-wrap gap-2">
          <Button type="button" size="sm" variant="outline" onClick={onLoad}>
            {messages.loadFen}
          </Button>
          <ToolCopyButton
            value={fen}
            copyLabel={messages.copyFen}
            copiedLabel={messages.copied}
            failedLabel={messages.copyFailed}
          />
        </div>
      </div>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={onPlay}>
          <Play aria-hidden="true" />
          {messages.playPosition}
        </Button>
        <Button type="button" variant="ghost" onClick={() => onReset(false)}>
          <RotateCcw aria-hidden="true" />
          {messages.start}
        </Button>
        <Button type="button" variant="ghost" onClick={() => onReset(true)}>
          {messages.clear}
        </Button>
      </div>
    </div>
  )
}
