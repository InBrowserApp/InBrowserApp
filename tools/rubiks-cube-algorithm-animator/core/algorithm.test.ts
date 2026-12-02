import { expect, test } from "vitest"
import { EXAMPLE, readAlgorithm } from "./algorithm"

test("reads common cube turns, normalizing primes, pasted spacing, and wide aliases", async () => {
  const result = await readAlgorithm(
    "R\u00a0U\tR′\r\nU’ Rw 2Uw′ M E2 S′ x y z2"
  )
  expect(result).toEqual({
    type: "ready",
    moves: [...EXAMPLE, "Rw", "Uw'", "M", "E2", "S'", "x", "y", "z2"],
  })
})

test("expands grouped notation while ignoring comments and line breaks", async () => {
  expect(await readAlgorithm("(R U)2\n// again\n[R, U]")).toEqual({
    type: "ready",
    moves: ["R", "U", "R", "U", ...EXAMPLE],
  })
  expect(await readAlgorithm("[F: (R U)2]")).toEqual({
    type: "ready",
    moves: ["F", "R", "U", "R", "U", "F'"],
  })
  expect(await readAlgorithm("\n\t ")).toEqual({ type: "ready", moves: [] })
})

test("distinguishes syntax errors, unsupported moves, and oversized expansions", async () => {
  expect(await readAlgorithm("(R U")).toEqual({ type: "invalid" })
  expect(await readAlgorithm("R Q2")).toEqual({
    type: "unsupported",
    move: "Q2",
  })
  expect(await readAlgorithm("(R U)500000")).toEqual({ type: "long" })
  expect(await readAlgorithm("R (()1000)1000")).toEqual({ type: "long" })
})

test("bounds repeated empty operations while keeping the ordinary move allowance", async () => {
  let empty = "[,]"
  for (let level = 0; level < 10; level++) empty = `[${empty},]`
  expect(await readAlgorithm(empty)).toEqual({ type: "long" })
  const omittedMoves = Array(11).fill("(R)0").join(" ")
  expect(await readAlgorithm(`(${omittedMoves})100`)).toEqual({ type: "long" })
  expect(await readAlgorithm("(R)1000")).toEqual({
    type: "ready",
    moves: Array(1000).fill("R"),
  })
})
