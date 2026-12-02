import { expect, test } from "vitest"
import { EMPTY, START, place, readFen, writeFen } from "./position"

const emptyBoard = "9/9/9/9/9/9/9/9/9/9"
const opening =
  "rnbakabnr/9/1c5c1/p1p1p1p1p/9/9/P1P1P1P1P/1C5C1/9/RNBAKABNR w - - 0 1"

test("preserves valid fields and canonicalizes the horse and elephant aliases", () => {
  expect(writeFen(START)).toBe(opening)
  expect(writeFen(EMPTY)).toBe(`${emptyBoard} w - - 0 1`)
  const aliased =
    "rheakaehr/9/1c5c1/p1p1p1p1p/9/9/P1P1P1P1P/1C5C1/9/RHEAKAEHR b - - 12 20"
  const canonical = readFen(`\n  ${aliased.replaceAll(" ", "\t")}  `)!
  expect(writeFen(canonical)).toBe(opening.replace("w - - 0 1", "b - - 12 20"))
  expect(writeFen(readFen(`${emptyBoard} r`)!)).toBe(`${emptyBoard} w - - 0 1`)
})

test.each([
  "rnbakabnr/9/1c5c1/p1p1p1p1p/9/9/P1P1P1P1P/1C5C1/9/RNBAKABNR w - - 0 0",
  "9/n3a3P/1P1a1k1c1/2N3n2/9/P3P1BcP/1r1C2C2/2p3RR1/1p1K2p2/p3r1B2 w - - 0 0",
])("round-trips a zero fullmove count from a CCBridge FEN", (fen) => {
  expect(writeFen(readFen(fen)!)).toBe(fen)
})

test.each([
  "",
  `${emptyBoard} w - - 0 1 extra`,
  `${emptyBoard} x - - 0 1`,
  `${emptyBoard} w u - 0 1`,
  `${emptyBoard} w - e4 0 1`,
  `${emptyBoard} w - - -1 1`,
  `${emptyBoard} w - - 0 1x`,
  `${emptyBoard} w - - 9007199254740992 1`,
  `${emptyBoard} w - - 0 9007199254740992`,
  `${emptyBoard} w - - 0 -1`,
  "9/9/9/9/9/9/9/9/99/9",
  "9/9/9/9/9/9/9/9/9/8",
  "9/9/9/9/9/9/9/9/9/8Q",
])("rejects malformed Xiangqi FEN %s", (fen) => {
  expect(readFen(fen)).toBeNull()
})

test("places and moves pieces without mutating the previous drawing", () => {
  expect(place(EMPTY, 0, null)).toBe(EMPTY)
  const placed = place(EMPTY, 85, "K")
  const moved = place(placed, 86, "K", 85)
  expect(placed.squares[85]).toBe("K")
  expect(moved.squares[85]).toBeNull()
  expect(moved.squares[86]).toBe("K")
  expect(writeFen(place(moved, 86, null))).toBe(writeFen(EMPTY))
})
