import { expect, test } from "vitest"
import { EXAMPLE, readAlgorithm } from "./algorithm"

test("reads common cube turns, normalizing primes and pasted spacing", async () => {
  const result = await readAlgorithm("R\u00a0U\tR′\r\nU’ Rw M E2 S′ x y z2")
  expect(result).toEqual({
    type: "ready",
    moves: [...EXAMPLE, "Rw", "M", "E2", "S'", "x", "y", "z2"],
  })
})

test("expands grouped notation while ignoring comments and line breaks", async () => {
  expect(await readAlgorithm("(R U)2\n// again\n[R, U]")).toEqual({
    type: "ready",
    moves: ["R", "U", "R", "U", ...EXAMPLE],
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
})
