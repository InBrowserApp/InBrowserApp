import { describe, expect, test } from "vitest"

import {
  assess,
  cycleOrbital,
  emptyDiagram,
  formatConfiguration,
  groundState,
  nextChallenge,
  symbols,
  totalElectrons,
} from "./diagram"

describe("neutral ground-state orbital diagrams", () => {
  test("places the full electron count for every element from H through Kr", () => {
    expect(symbols).toHaveLength(36)
    expect(symbols[0]).toBe("H")
    expect(symbols.at(-1)).toBe("Kr")
    for (let atomicNumber = 1; atomicNumber <= symbols.length; atomicNumber++) {
      expect(totalElectrons(groundState(atomicNumber))).toBe(atomicNumber)
    }
  })

  test("fills degenerate orbitals singly before pairing", () => {
    expect(groundState(7)[2]).toEqual([1, 1, 1])
    expect(groundState(8)[2]).toEqual([2, 1, 1])
    expect(groundState(10)[2]).toEqual([2, 2, 2])
  })

  test("uses the observed ground states of chromium and copper", () => {
    expect(groundState(23).slice(5, 7)).toEqual([[2], [1, 1, 1, 0, 0]])
    expect(groundState(24).slice(5, 7)).toEqual([[1], [1, 1, 1, 1, 1]])
    expect(groundState(29).slice(5, 7)).toEqual([[1], [2, 2, 2, 2, 2]])
    expect(groundState(30).slice(5, 7)).toEqual([[2], [2, 2, 2, 2, 2]])
    expect(formatConfiguration(groundState(10))).toBe("1s² 2s² 2p⁶")
    expect(formatConfiguration(groundState(29))).toBe(
      "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s¹"
    )
  })
})

test("cycles only the chosen orbital and leaves the original diagram unchanged", () => {
  const empty = emptyDiagram()
  const single = cycleOrbital(empty, 2, 1)
  const pair = cycleOrbital(single, 2, 1)
  expect(empty[2]).toEqual([0, 0, 0])
  expect(single[2]).toEqual([0, 1, 0])
  expect(pair[2]).toEqual([0, 2, 0])
  expect(cycleOrbital(pair, 2, 1)).toEqual(empty)
  expect(single[0]).toBe(empty[0])
})

test("grades counts, subshells and Hund's rule while accepting equivalent orbitals", () => {
  const answer = groundState(8)
  const wrongSubshell = answer.slice()
  wrongSubshell[1] = [1]
  wrongSubshell[3] = [1]
  const wrongPairing = answer.slice()
  wrongPairing[2] = [2, 2, 0]
  const equivalent = answer.slice()
  equivalent[2] = [1, 1, 2]
  expect(assess(groundState(7), answer)).toEqual({ kind: "count" })
  expect(assess(wrongSubshell, answer)).toEqual({
    kind: "subshell",
    subshell: "2s",
  })
  expect(assess(wrongPairing, answer)).toEqual({
    kind: "pairing",
    subshell: "2p",
  })
  expect(assess(equivalent, answer)).toEqual({ kind: "correct" })
})

test("picks a different challenge throughout the full range", () => {
  expect(nextChallenge(1, 0)).toBe(2)
  expect(nextChallenge(2, 0)).toBe(1)
  expect(nextChallenge(36, 0.9999)).toBe(35)
  expect(nextChallenge(35, 0.9999)).toBe(36)
})
