import { Chess, DEFAULT_POSITION, SQUARES, validateFen } from "chess.js"
import type { Move } from "chess.js"
import { CASTLING, hasCastlingPieces, readFen, writeFen } from "./position"
import type { Position } from "./position"

export type Game = {
  initialFen: string
  moves: Move[]
  source: string
}

export const EXAMPLE_PGN = `[Event "Italian Game"]
[White "White"]
[Black "Black"]
[Result "*"]

1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 { Both bishops are developed. } *`

function isPlayable(position: Position) {
  const fen = writeFen(position)
  if (
    !validateFen(fen).ok ||
    CASTLING.some(
      (right) =>
        position.castling.includes(right) &&
        !hasCastlingPieces(position.squares, right)
    )
  ) {
    return false
  }
  const oppositeKing =
    SQUARES[position.squares.indexOf(position.turn === "w" ? "k" : "K")]!
  return !new Chess(fen).isAttacked(oppositeKing, position.turn)
}

export function startGame(position: Position): Game | null {
  if (!isPlayable(position)) return null
  const initialFen = writeFen(position)
  return {
    initialFen,
    moves: [],
    source:
      initialFen === DEFAULT_POSITION
        ? "*"
        : `[SetUp "1"]\n[FEN "${initialFen}"]\n\n*`,
  }
}

export function readPgn(input: string): Game | null {
  const source = input.trim().replace(/\r\n?/g, "\n")
  if (!source) return null

  const chess = new Chess()
  try {
    chess.loadPgn(source)
  } catch {
    return null
  }
  const headers = chess.getHeaders()
  const variant = Object.entries(headers).find(
    ([key]) => key.toLowerCase() === "variant"
  )?.[1]
  if (variant && !/^(?:standard|chess)$/i.test(variant)) return null

  const initialFen =
    Object.entries(headers).find(([key]) => key.toLowerCase() === "fen")?.[1] ??
    DEFAULT_POSITION
  const position = readFen(initialFen)
  if (!position || !isPlayable(position)) return null

  return {
    initialFen: writeFen(position),
    moves: chess.history({ verbose: true }),
    source,
  }
}

export function fenAt(game: Game, cursor: number) {
  if (!cursor) return game.initialFen
  const move = game.moves[cursor - 1]!
  if (!move.isBigPawn()) return move.after

  // FEN records the target after every double pawn push, even without a capture.
  const fields = move.after.split(" ")
  fields[3] = `${move.to[0]}${move.color === "w" ? 3 : 6}`
  return fields.join(" ")
}

// The input has already parsed as a single game. Skip headers and comments so
// tokens such as "1-0" within them cannot be mistaken for the game result.
const PGN_TOKENS =
  /\[\s*([A-Za-z]+)\s*"[^"]*"\s*\]|\{[^}]*\}|;[^\n]*|(1\/2-1\/2|1-0|0-1|\*)/g

export function appendMove(game: Game, move: Move): Game {
  const number = move.before.split(" ")[5]
  const prefix = move.color === "w" ? `${number}.` : `${number}...`
  // A newline also keeps a move added after a semicolon comment out of that comment.
  const nextMove = `\n${prefix} ${move.san} *`
  let inserted = false
  const updated = game.source.replace(
    PGN_TOKENS,
    (token, tag: string | undefined, result: string | undefined) => {
      if (tag?.toLowerCase() === "result")
        return token.replace(/"[^"]*"/, '"*"')
      if (!result) return token
      inserted = true
      return nextMove
    }
  )
  return {
    ...game,
    moves: [...game.moves, move],
    source: (inserted ? updated : updated + nextMove).trim(),
  }
}
