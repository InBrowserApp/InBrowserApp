import { DEFAULT_POSITION, SQUARES } from "chess.js"
import { expect, test } from "vitest"
import {
  EMPTY_POSITION,
  START_POSITION,
  editSquares,
  hasCastlingPieces,
  readFen,
  toggleCastling,
  writeFen,
} from "./position"

const emptyBoard = "8/8/8/8/8/8/8/8"

test("turns a full FEN into an editable diagram without losing fields", () => {
  const fen = "4k3/8/8/3pP3/8/8/8/4K3 w - d6 7 15"
  const position = readFen(` ${fen.replaceAll(" ", "\t")}\n`)!
  expect(position.squares[SQUARES.indexOf("e5")]).toBe("P")
  expect(writeFen(position)).toBe(fen)
  expect(writeFen(START_POSITION)).toBe(DEFAULT_POSITION)
  expect(writeFen(EMPTY_POSITION)).toBe(`${emptyBoard} w - - 0 1`)
})

test.each([
  "",
  `${emptyBoard} w - - 0 1 extra`,
  `${emptyBoard} x - - 0 1`,
  `${emptyBoard} w QK - 0 1`,
  `${emptyBoard} w - e4 0 1`,
  `${emptyBoard} w - - -1 1`,
  `${emptyBoard} w - - 0 1x`,
  `${emptyBoard} w - - 9007199254740992 1`,
  `${emptyBoard} w - - 0 9007199254740992`,
  `${emptyBoard} w - - 0 0`,
  "8/8/8/8/8/8/8 w - - 0 1",
  "8/8/8/8/8/8/8/7 w - - 0 1",
  "8/8/8/8/8/8/8/44 w - - 0 1",
  "8/8/8/8/8/8/8/.7 w - - 0 1",
])("rejects malformed FEN %s before it can replace the board", (fen) => {
  expect(readFen(fen)).toBeNull()
})

test("updates the board and drops castling rights for moved kings or rooks", () => {
  const edited = editSquares(
    { ...START_POSITION, enPassant: "e3" },
    { a1: null, h8: null, a3: "R" }
  )
  expect(edited.castling).toBe("Kq")
  expect(edited.enPassant).toBe("-")
  expect(START_POSITION.squares[SQUARES.indexOf("a1")]).toBe("R")
  expect(hasCastlingPieces(edited.squares, "K")).toBe(true)
  expect(hasCastlingPieces(edited.squares, "q")).toBe(true)
  expect(hasCastlingPieces(edited.squares, "k")).toBe(false)
  expect(
    hasCastlingPieces(editSquares(edited, { e1: null }).squares, "K")
  ).toBe(false)
  expect(toggleCastling(edited, "K").castling).toBe("q")
  expect(toggleCastling(toggleCastling(edited, "q"), "q").castling).toBe("Kq")
})
