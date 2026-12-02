import { useState } from "react"
import { Chess, SQUARES } from "chess.js"
import type { Color, Move, Square } from "chess.js"
import { Button } from "@workspace/ui/components/ui/button"
import { FilePenLine, LayoutGrid, RotateCw } from "@workspace/ui/icons"
import { ChessBoard } from "./board"
import { BoardControls } from "./board-controls"
import { EXAMPLE_PGN, appendMove, fenAt, readPgn, startGame } from "./core/game"
import type { Game } from "./core/game"
import {
  EMPTY_POSITION,
  START_POSITION,
  editSquares,
  readFen,
  toggleCastling,
  writeFen,
} from "./core/position"
import type { Castling, Position } from "./core/position"
import { GamePanel } from "./game-panel"
import { SetupPanel } from "./setup-panel"
import type { SetupTool } from "./setup-panel"

export type Messages = typeof import("./messages/en.json")

export default function ChessBoardEditor({ messages }: { messages: Messages }) {
  const [mode, setMode] = useState<"game" | "setup">("game")
  const [flipped, setFlipped] = useState(false)
  const [selected, setSelected] = useState<Square | null>(null)
  const [game, setGame] = useState(() => startGame(START_POSITION)!)
  const [cursor, setCursor] = useState(0)
  const [setup, setSetup] = useState(START_POSITION)
  const [setupOrigin, setSetupOrigin] = useState(game.initialFen)
  const [tool, setTool] = useState<SetupTool>("move")
  const [fenDraft, setFenDraft] = useState<string | null>(null)
  const [pgnDraft, setPgnDraft] = useState<string | null>(null)
  const [fenError, setFenError] = useState<string | null>(null)
  const [pgnError, setPgnError] = useState<string | null>(null)
  const [promotion, setPromotion] = useState<Move[]>([])

  const editing = mode === "setup"
  const currentFen = fenAt(game, cursor)
  const position = editing ? setup : readFen(currentFen)!
  const canPlay = !editing && cursor === game.moves.length
  const choices =
    canPlay && selected
      ? new Chess(currentFen).moves({ square: selected, verbose: true })
      : []

  function updateSetup(next: Position) {
    setSetup(next)
    setFenDraft(null)
    setFenError(null)
  }

  function showMode(next: "game" | "setup") {
    if (next === "setup" && currentFen !== setupOrigin) {
      updateSetup(readFen(currentFen)!)
      setSetupOrigin(currentFen)
      setTool("move")
    }
    setSelected(null)
    setPromotion([])
    setMode(next)
  }

  function navigate(next: number) {
    setSelected(null)
    setPromotion([])
    setCursor(next)
  }

  function resetGame(next: Game) {
    setGame(next)
    navigate(0)
    setPgnDraft(null)
    setPgnError(null)
    setMode("game")
  }

  function importGame(source: string) {
    const imported = readPgn(source)
    if (imported) {
      resetGame(imported)
    } else {
      setPgnDraft(source)
      setPgnError(messages.invalidPgn)
    }
  }

  async function openFile(file: File) {
    try {
      importGame(await file.text())
    } catch {
      setPgnError(messages.fileError)
    }
  }

  function playMove(move: Move) {
    setGame(appendMove(game, move))
    navigate(cursor + 1)
  }

  function selectSquare(square: Square) {
    const occupant = position.squares[SQUARES.indexOf(square)]
    if (editing) {
      if (tool === "move") {
        if (selected && selected !== square) {
          updateSetup(
            editSquares(setup, {
              [selected]: null,
              [square]: setup.squares[SQUARES.indexOf(selected)],
            })
          )
          setSelected(null)
        } else {
          setSelected(occupant && selected !== square ? square : null)
        }
      } else {
        updateSetup(
          editSquares(setup, { [square]: tool === "erase" ? null : tool })
        )
      }
      return
    }
    if (!canPlay || promotion.length) return

    const matches = choices.filter((move) => move.to === square)
    if (matches.length > 1) {
      setPromotion(matches)
    } else if (matches.length === 1) {
      playMove(matches[0]!)
    } else {
      const ownPiece =
        occupant &&
        (position.turn === "w"
          ? occupant === occupant.toUpperCase()
          : occupant === occupant.toLowerCase())
      setSelected(ownPiece && selected !== square ? square : null)
    }
  }

  function loadFen() {
    const imported = readFen(fenDraft ?? writeFen(setup))
    if (imported) {
      updateSetup(imported)
      setSelected(null)
    } else {
      setFenError(messages.invalidFen)
    }
  }

  function playSetup() {
    const next = startGame(setup)
    if (next) resetGame(next)
    else setFenError(messages.invalidPosition)
  }

  function changeTurn(turn: Color) {
    updateSetup({
      ...setup,
      turn,
      enPassant: turn === setup.turn ? setup.enPassant : "-",
    })
  }

  const pgn = pgnDraft ?? game.source

  return (
    <div className="grid min-w-0 gap-4 rounded-2xl border bg-card p-3 shadow-sm sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-muted p-1">
          <Button
            type="button"
            size="sm"
            variant={editing ? "ghost" : "outline"}
            aria-pressed={!editing}
            onClick={() => showMode("game")}
          >
            <FilePenLine aria-hidden="true" />
            {messages.game}
          </Button>
          <Button
            type="button"
            size="sm"
            variant={editing ? "outline" : "ghost"}
            aria-pressed={editing}
            onClick={() => showMode("setup")}
          >
            <LayoutGrid aria-hidden="true" />
            {messages.setup}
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
        <div className="mx-auto grid w-full max-w-[34rem] min-w-0 gap-3">
          <ChessBoard
            messages={messages}
            position={position}
            flipped={flipped}
            selected={selected}
            destinations={choices.map((move) => move.to)}
            lastMove={editing ? undefined : game.moves[cursor - 1]}
            onSquare={selectSquare}
          />
          {!editing && (
            <BoardControls
              messages={messages}
              currentFen={currentFen}
              turn={position.turn}
              cursor={cursor}
              totalMoves={game.moves.length}
              promotion={promotion}
              navigate={navigate}
              playMove={playMove}
              cancelPromotion={() => setPromotion([])}
            />
          )}
        </div>

        {editing ? (
          <SetupPanel
            messages={messages}
            position={setup}
            tool={tool}
            fenDraft={fenDraft}
            error={fenError}
            onTool={(next) => {
              setTool(next)
              setSelected(null)
            }}
            onTurn={changeTurn}
            onCastling={(right: Castling) =>
              updateSetup(toggleCastling(setup, right))
            }
            onReset={(clear) => {
              updateSetup(clear ? EMPTY_POSITION : START_POSITION)
              setSelected(null)
            }}
            onFen={(value) => {
              setFenDraft(value)
              setFenError(null)
            }}
            onLoad={loadFen}
            onPlay={playSetup}
          />
        ) : (
          <GamePanel
            messages={messages}
            game={game}
            cursor={cursor}
            pgn={pgn}
            error={pgnError}
            onNavigate={navigate}
            onPgn={(value) => {
              setPgnDraft(value)
              setPgnError(null)
            }}
            onLoad={() => importGame(pgn)}
            onOpen={(file) => {
              void openFile(file)
            }}
            onExample={() => importGame(EXAMPLE_PGN)}
            onReset={() => resetGame(startGame(START_POSITION)!)}
          />
        )}
      </div>
    </div>
  )
}
