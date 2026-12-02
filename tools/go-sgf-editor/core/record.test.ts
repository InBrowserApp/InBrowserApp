import sgf from "@sabaki/sgf"
import { expect, test, vi } from "vitest"
import {
  EXAMPLE_SGF,
  appendMove,
  lastPosition,
  newRecord,
  readRecord,
  updateComment,
  writeRecord,
} from "./record"

test("keeps both continuations, comments, and SGF properties on export", () => {
  const game = readRecord(EXAMPLE_SGF)!
  expect(game.size).toBe(9)
  expect(game.nodes[1]!.children).toEqual([2, 3])
  const firstBranch = updateComment(game, 2, "East side ] \\ shapes")
  const extended = appendMove(firstBranch, 1, { color: -1, point: [2, 2] })
  const reopened = readRecord(writeRecord(extended.record))!
  expect(reopened.nodes.slice(2).map((node) => node.move?.point)).toEqual([
    [6, 4],
    [4, 6],
    [2, 2],
  ])
  expect(reopened.nodes[2]!.data.C).toEqual(["East side ] \\ shapes"])
  expect(
    readRecord(writeRecord(updateComment(firstBranch, 2, "")))?.nodes[2]?.data.C
  ).toBeUndefined()
  expect(lastPosition(game, 0)).toBe(2)
  expect(lastPosition(game, 3)).toBe(3)
})

test("loads byte-encoded files and rewrites their charset for UTF-8 downloads", () => {
  const prefix = new TextEncoder().encode("(;FF[4]CA[Shift_JIS]SZ[13:13]C[")
  const buffer = new Uint8Array([...prefix, 0x88, 0xcd, 0x8c, 0xe9, 0x5d, 0x29])
    .buffer
  const opened = readRecord(buffer)!
  expect(opened.size).toBe(13)
  expect(opened.nodes[0]!.data.C).toEqual(["囲碁"])
  expect(writeRecord(opened)).toContain("CA[UTF-8]")
  expect(writeRecord(opened)).toContain("C[囲碁]")
})

test("handles passes, compressed setup, turn overrides, and an empty new record", () => {
  expect(readRecord(writeRecord(newRecord(19)))).toMatchObject({ size: 19 })
  const game = readRecord("(;AB[aa:bb]AW[cc]AE[ab]PL[W]N[example];W[tt];B[]) ")!
  expect(game.size).toBe(19)
  expect(game.nodes[0]!.setup).toHaveLength(6)
  expect(game.nodes[0]!.nextColor).toBe(-1)
  expect(game.nodes[0]!.data.N).toEqual(["example"])
  expect(game.nodes[1]!.move).toEqual({ color: -1, point: null })
  expect(game.nodes[2]!.move).toEqual({ color: 1, point: null })
  expect(appendMove(game, 0, { color: -1, point: null })).toEqual({
    record: game,
    cursor: 1,
  })
  expect(appendMove(game, 0, { color: 1, point: null }).cursor).toBe(3)
  expect(readRecord("(;SZ[25]PL[B];B[tt])")?.nodes[1]?.move?.point).toEqual([
    19, 19,
  ])
})

test.each([
  "",
  ";B[aa])",
  "(;) trailing",
  "(;SZ[9];B[aa]",
  "(;;B[aa]))",
  "((;))",
  "(;GM[1])(;GM[1])",
  "(;GM[2])",
  "(;SZ[abc])",
  "(;SZ[1])",
  "(;SZ[26])",
  "(;SZ[9:9:9])",
  "(;SZ[9:13])",
  "(;C)",
  "(;C[missing bracket)",
  "(;SZ[9];B[aa]W[ab])",
  "(;B[aa][bb])",
  "(;SZ[9];W[ij])",
  "(;W[q])",
  "(;AB[i])",
  "(;AB[aa:qq:rr])",
  "(;SZ[9]AB[aa:ss])",
  "(;AB[ab:aa])",
  "(;AB[ba:aa])",
])("rejects malformed or unsupported records %s", (source) => {
  expect(readRecord(source)).toBeNull()
})

test("contains parser failures at the import boundary", () => {
  const parse = vi.spyOn(sgf, "parseTokens")
  try {
    parse.mockImplementationOnce(() => {
      throw new Error("invalid record")
    })
    expect(readRecord("(;GM[1])")).toBeNull()
    parse.mockReturnValueOnce([])
    expect(readRecord("(;GM[1])")).toBeNull()
  } finally {
    parse.mockRestore()
  }
})
