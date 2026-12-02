import { DEFAULT_POSITION, SQUARES } from "chess.js"
import type { Color, PieceSymbol, Square } from "chess.js"

export type PieceCode = PieceSymbol | Uppercase<PieceSymbol>
export type Castling = "K" | "Q" | "k" | "q"
export type Position = {
  squares: (PieceCode | null)[]
  turn: Color
  castling: string
  enPassant: string
  halfmove: number
  fullmove: number
}

const HOME_SQUARES: Record<Castling, [Square, Square]> = {
  K: ["e1", "h1"],
  Q: ["e1", "a1"],
  k: ["e8", "h8"],
  q: ["e8", "a8"],
}

export const CASTLING = ["K", "Q", "k", "q"] as const

export function readFen(input: string): Position | null {
  const [
    board = "",
    turn,
    castling = "",
    enPassant = "",
    halfmove = "",
    fullmove = "",
    extra,
  ] = input.trim().split(/\s+/)
  if (
    extra !== undefined ||
    (turn !== "w" && turn !== "b") ||
    !/^(?:-|K?Q?k?q?)$/.test(castling) ||
    !/^(?:-|[a-h][36])$/.test(enPassant) ||
    !/^\d+$/.test(halfmove) ||
    !/^\d+$/.test(fullmove) ||
    !Number.isSafeInteger(Number(halfmove)) ||
    !Number.isSafeInteger(Number(fullmove)) ||
    Number(fullmove) < 1
  ) {
    return null
  }
  const ranks = board
    .split("/")
    .map((rank) => rank.replace(/[1-8]/g, (count) => ".".repeat(Number(count))))
  if (
    ranks.length !== 8 ||
    ranks.some((rank) => !/^[prnbqkPRNBQK.]{8}$/.test(rank)) ||
    /\d\d|\./.test(board)
  ) {
    return null
  }

  return {
    squares: Array.from(ranks.join(""), (piece) =>
      piece === "." ? null : (piece as PieceCode)
    ),
    turn,
    castling: castling === "-" ? "" : castling,
    enPassant,
    halfmove: Number(halfmove),
    fullmove: Number(fullmove),
  }
}

export const START_POSITION = readFen(DEFAULT_POSITION)!
export const EMPTY_POSITION = readFen("8/8/8/8/8/8/8/8 w - - 0 1")!

export function writeFen(position: Position) {
  const ranks = Array.from({ length: 8 }, (_, rank) =>
    position.squares
      .slice(rank * 8, rank * 8 + 8)
      .map((piece) => piece ?? ".")
      .join("")
      .replace(/\.+/g, (empty) => String(empty.length))
  )

  return [
    ranks.join("/"),
    position.turn,
    position.castling || "-",
    position.enPassant,
    position.halfmove,
    position.fullmove,
  ].join(" ")
}

export function hasCastlingPieces(
  squares: Position["squares"],
  right: Castling
) {
  const [king, rook] = HOME_SQUARES[right]
  const white = right === "K" || right === "Q"
  return (
    squares[SQUARES.indexOf(king)] === (white ? "K" : "k") &&
    squares[SQUARES.indexOf(rook)] === (white ? "R" : "r")
  )
}

export function editSquares(
  position: Position,
  changes: Partial<Record<Square, PieceCode | null>>
): Position {
  const squares = position.squares.slice()
  for (const [square, piece] of Object.entries(changes)) {
    squares[SQUARES.indexOf(square as Square)] = piece
  }
  const castling = CASTLING.filter(
    (right) =>
      position.castling.includes(right) && hasCastlingPieces(squares, right)
  ).join("")
  return { ...position, squares, castling, enPassant: "-" }
}

export function toggleCastling(
  position: Position,
  selected: Castling
): Position {
  const castling = CASTLING.filter((right) =>
    right === selected
      ? !position.castling.includes(right)
      : position.castling.includes(right)
  ).join("")
  return { ...position, castling }
}
