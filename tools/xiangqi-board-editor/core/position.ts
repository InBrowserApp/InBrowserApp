export const GLYPHS = {
  K: "帥",
  A: "仕",
  B: "相",
  N: "馬",
  R: "車",
  C: "炮",
  P: "兵",
  k: "將",
  a: "士",
  b: "象",
  n: "馬",
  r: "車",
  c: "砲",
  p: "卒",
} as const

export type Piece = keyof typeof GLYPHS
export type Side = "red" | "black"
export type Position = {
  squares: (Piece | null)[]
  side: Side
  halfmove: number
  fullmove: number
}

const ALIASES: Readonly<Record<string, string>> = {
  E: "B",
  e: "b",
  H: "N",
  h: "n",
}
const INITIAL_FEN =
  "rnbakabnr/9/1c5c1/p1p1p1p1p/9/9/P1P1P1P1P/1C5C1/9/RNBAKABNR w - - 0 1"

export function readFen(input: string): Position | null {
  const [
    board = "",
    turn = "w",
    flagOne = "-",
    flagTwo = "-",
    half = "0",
    full = "1",
    extra,
  ] = input.trim().split(/\s+/)
  if (
    extra !== undefined ||
    (turn !== "w" && turn !== "r" && turn !== "b") ||
    flagOne !== "-" ||
    flagTwo !== "-" ||
    !/^\d+$/.test(half) ||
    !/^\d+$/.test(full) ||
    !Number.isSafeInteger(Number(half)) ||
    !Number.isSafeInteger(Number(full)) ||
    Number(full) < 1
  )
    return null
  const ranks = board.split("/")
  if (ranks.length !== 10 || /\d\d/.test(board)) return null

  const squares: Position["squares"] = []
  for (const rank of ranks) {
    const row: Position["squares"] = []
    for (const symbol of rank) {
      if (/^[1-9]$/.test(symbol)) {
        for (let count = Number(symbol); count > 0; count--) row.push(null)
      } else {
        const piece = ALIASES[symbol] ?? symbol
        if (!Object.hasOwn(GLYPHS, piece)) return null
        row.push(piece as Piece)
      }
    }
    if (row.length !== 9) return null
    squares.push(...row)
  }
  return {
    squares,
    side: turn === "b" ? "black" : "red",
    halfmove: Number(half),
    fullmove: Number(full),
  }
}

export const START = readFen(INITIAL_FEN)!
export const EMPTY = readFen("9/9/9/9/9/9/9/9/9/9")!

export function writeFen(position: Position) {
  const ranks = Array.from({ length: 10 }, (_, row) =>
    position.squares
      .slice(row * 9, row * 9 + 9)
      .map((piece) => piece ?? ".")
      .join("")
      .replace(/\.+/g, (empty) => String(empty.length))
  )
  return `${ranks.join("/")} ${position.side === "red" ? "w" : "b"} - - ${position.halfmove} ${position.fullmove}`
}

export function place(
  position: Position,
  destination: number,
  piece: Piece | null,
  origin?: number
): Position {
  if (origin === undefined && position.squares[destination] === piece)
    return position
  const squares = position.squares.slice()
  if (origin !== undefined) squares[origin] = null
  squares[destination] = piece
  return { ...position, squares }
}
