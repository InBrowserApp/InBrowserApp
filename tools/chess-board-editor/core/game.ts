import { Chess, DEFAULT_POSITION, SQUARES, validateFen } from "chess.js"
import type { Move, Square } from "chess.js"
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
  if (position.enPassant !== "-") {
    const target = SQUARES.indexOf(position.enPassant as Square)
    const direction = position.turn === "w" ? 8 : -8
    const pawn = position.turn === "w" ? "p" : "P"
    if (
      position.squares[target] ||
      position.squares[target + direction] !== pawn ||
      position.squares[target - direction]
    )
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

// Keep source spans for export and give the rules engine only the main line.
const PGN_STRUCTURE =
  /\[\s*([A-Za-z0-9_]+)\s*"((?:\\["\\]|[^"\\\r\n])*)"\s*\]|(?:^\uFEFF?%|;)[^\r\n]*|\{[^}]*\}|([()])|(1\/2-1\/2|1-0|0-1|\*)/gm

function scanPgn(source: string) {
  const tags = new Map<string, { value: string; start: number }>()
  const mainLine: string[] = []
  let result: { start: number; end: number } | undefined
  let depth = 0
  let offset = 0

  for (const token of source.matchAll(PGN_STRUCTURE)) {
    const [literal, name, value, parenthesis, marker] = token
    const start = token.index
    const text = source.slice(offset, start).trim()
    if (!depth && text) mainLine.push(text)
    offset = start + literal.length

    if (parenthesis === "(") {
      if (!mainLine.length || result) return null
      depth++
    } else if (parenthesis === ")") {
      if (!depth) return null
      depth--
    } else if (!depth) {
      if (name) {
        if (mainLine.length) return null
        tags.set(name.toLowerCase(), {
          value: value!,
          start: start + literal.indexOf('"') + 1,
        })
      } else if (marker) {
        mainLine.push(marker)
        result = { start, end: offset }
      }
    }
  }

  if (depth) return null
  const tail = source.slice(offset).trim()
  if (tail) mainLine.push(tail)
  return { tags, mainLine: mainLine.join(" "), result }
}

export function readPgn(source: string): Game | null {
  const parsed = scanPgn(source)
  if (!parsed || (!parsed.mainLine && !parsed.tags.size)) return null

  const variant = parsed.tags.get("variant")?.value
  if (variant && !/^(?:standard|chess)$/i.test(variant)) return null

  const position = readFen(parsed.tags.get("fen")?.value ?? DEFAULT_POSITION)
  if (!position || !isPlayable(position)) return null

  const initialFen = writeFen(position)
  const chess = new Chess()
  try {
    chess.loadPgn(`[FEN "${initialFen}"]\n${parsed.mainLine}`)
  } catch {
    return null
  }

  return { initialFen, moves: chess.history({ verbose: true }), source }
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

export function appendMove(game: Game, move: Move): Game {
  const number = move.before.split(" ")[5]
  const prefix = move.color === "w" ? `${number}.` : `${number}...`
  const { tags, result } = scanPgn(game.source)!
  const before = game.source.slice(0, result?.start ?? game.source.length)
  const after = game.source.slice(result?.end ?? game.source.length)
  // A newline also keeps a move added after a semicolon comment out of that comment.
  const newline = game.source.includes("\r\n") ? "\r\n" : "\n"
  const nextMove = `${before ? newline : ""}${prefix} ${move.san} *`
  const tag = tags.get("result")
  const header = tag
    ? before.slice(0, tag.start) +
      "*" +
      before.slice(tag.start + tag.value.length)
    : before
  return {
    ...game,
    moves: [...game.moves, move],
    source: header + nextMove + after,
  }
}
