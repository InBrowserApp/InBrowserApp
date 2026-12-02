import { Chess, DEFAULT_POSITION } from "chess.js"
import { expect, test } from "vitest"
import { EXAMPLE_PGN, appendMove, fenAt, readPgn, startGame } from "./game"
import { EMPTY_POSITION, START_POSITION, readFen } from "./position"

test("starts legal games from the opening board or a custom FEN", () => {
  const standard = startGame(START_POSITION)!
  expect(standard).toEqual({
    initialFen: DEFAULT_POSITION,
    moves: [],
    source: "*",
  })
  expect(appendMove(standard, new Chess().move("e4")).source).toBe("1. e4 *")
  const fen = "4k3/8/8/8/8/4p3/R7/4K3 b - - 0 9"
  const game = startGame(readFen(fen)!)!
  expect(readPgn(game.source)?.initialFen).toBe(fen)
  expect(appendMove(game, new Chess(fen).move("e2")).source).toContain(
    "9... e2 *"
  )
})

test("rejects invalid play setups while accepting them as position diagrams", () => {
  expect(startGame(EMPTY_POSITION)).toBeNull()
  expect(startGame(readFen("4k3/8/8/8/8/8/8/4K3 w K - 0 1")!)).toBeNull()
  expect(startGame(readFen("4k3/8/8/8/8/8/4K3/4r3 b - - 0 1")!)).toBeNull()
})

test.each([
  "4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1",
  "4k3/8/8/8/3Pp3/8/8/4K3 b - d3 0 1",
  "4k3/8/8/3p4/8/8/8/4K3 w - d6 0 1",
])("preserves a legal FEN en passant target in %s", (fen) => {
  const game = startGame(readFen(fen)!)!
  expect(game.initialFen).toBe(fen)
  expect(readPgn(game.source)?.initialFen).toBe(fen)
})

test.each([
  "4k3/8/8/4P3/8/8/8/4K3 w - d6 0 1",
  "4k3/8/3b4/3pP3/8/8/8/4K3 w - d6 0 1",
  "4k3/3r4/8/3pP3/8/8/8/4K3 w - d6 0 1",
])("rejects a FEN en passant target with inconsistent pieces in %s", (fen) => {
  expect(startGame(readFen(fen)!)).toBeNull()
  expect(readPgn(`[FEN "${fen}"]\n\n*`)).toBeNull()
})

test("replays the main line and produces specification-compliant FEN after a double push", () => {
  const game = readPgn(EXAMPLE_PGN)!
  expect(game.moves.map((move) => move.san)).toEqual([
    "e4",
    "e5",
    "Nf3",
    "Nc6",
    "Bc4",
    "Bc5",
  ])
  expect(fenAt(game, 0)).toBe(DEFAULT_POSITION)
  expect(fenAt(game, 1)).toBe(
    "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1"
  )
  expect(fenAt(game, 2).split(" ")[3]).toBe("e6")
  expect(fenAt(game, 3)).toBe(game.moves[2]!.after)
})

test.each([
  " ",
  "1. e5 *",
  "1. e4 *\n\n1. d4 *",
  '1. e4\n\n[Event "Another game"]\n\n1. d4 *',
  "1. e4 (1. d4 d5",
  "1. e4 ) e5 *",
  "(1. d4 d5) 1. e4 *",
  "1. e4 * (1. d4 d5)",
  '[Variant "Chess960"]\n\n1. d4 *',
  '[FEN "4k3/8/8/8/8/8/8/4K3 w - - 0x 1"]\n\n*',
  '[FEN "4k3/8/8/8/8/8/8/4K3 w K - 0 1"]\n\n*',
])("keeps the current game when a PGN cannot be read (%s)", (source) => {
  expect(readPgn(source)).toBeNull()
})

test("appending a move preserves comments, names, variations and NAGs", () => {
  const input =
    '[Event "Board 1-0"] [Result "1-0"]\r\n\r\n1. e4 $1 { note * } (1. d4 d5) e5 1-0 { end }'
  const original = readPgn(input)!
  const game = appendMove(original, new Chess(fenAt(original, 2)).move("Nf3"))
  expect(game.source).toContain('[Event "Board 1-0"] [Result "*"]')
  expect(game.source).toContain("e4 $1 { note * } (1. d4 d5) e5")
  expect(game.source).toContain("2. Nf3 * { end }")
  expect(readPgn(game.source)?.moves.map((move) => move.san)).toEqual([
    "e4",
    "e5",
    "Nf3",
  ])
})

test("adds a result marker to movetext with a trailing line comment", () => {
  const game = readPgn('[Variant "Standard"]\n\n1. e4 ; an example with *')!
  const appended = appendMove(game, new Chess(fenAt(game, 1)).move("c5"))
  expect(appended.source).toContain("; an example with *\n1... c5 *")
  expect(readPgn(appended.source)?.moves[1]?.san).toBe("c5")
})

test("replays annotated PGN while retaining source, including escaped quotes and line endings", () => {
  const source = [
    '\uFEFF% ignored line with [Result "0-1"] and (',
    String.raw`[Event "Weekend \"rapid\" C:\\Games 0-1"]`,
    '[Result "1-0"]',
    "",
    "1. e4 {[%clk 0:04:58]} {Good}",
    "% ignored line with 0-1",
    "(1. d4 {Variation note} (1. c4) d5) {Main-line note} e5 1-0 { end }",
    "",
  ].join("\r\n")

  const game = readPgn(source)!
  expect(game.source).toBe(source)
  expect(game.moves.map((move) => move.san)).toEqual(["e4", "e5"])

  const appended = appendMove(game, new Chess(fenAt(game, 2)).move("Nf3"))
  expect(appended.source).toBe(
    source
      .replace('[Result "1-0"]', '[Result "*"]')
      .replace("e5 1-0 { end }", "e5 \r\n2. Nf3 * { end }")
  )
  expect(readPgn(appended.source)?.moves.map((move) => move.san)).toEqual([
    "e4",
    "e5",
    "Nf3",
  ])
})

test("can add the first move to a game with header tags only", () => {
  const game = readPgn('[Event "New game"]')!
  const appended = appendMove(game, new Chess(game.initialFen).move("e4"))
  expect(appended.source).toBe('[Event "New game"]\n1. e4 *')
  expect(readPgn(appended.source)?.moves[0]?.san).toBe("e4")
})

test("replays a line entered without a termination marker", () => {
  const game = readPgn("1. e4 e5")!
  expect(game.moves.map((move) => move.san)).toEqual(["e4", "e5"])
})
