import { expect, test } from "vitest"
import { readNames, makeTeams, planTeams } from "./teams"

test("preserves full names and duplicates in a pasted column", () => {
  expect(readNames("  吕 华\r\n Doe, Jane  \rSam\n  \nSam\n")).toEqual([
    "吕 华",
    "Doe, Jane",
    "Sam",
    "Sam",
  ])
})

test("plans balanced teams and avoids a leftover team of one", () => {
  expect(planTeams(10, "count", "3")).toEqual({
    count: 3,
    smallest: 3,
    largest: 4,
  })
  expect(planTeams(9, "size", "4")).toEqual({
    count: 3,
    smallest: 3,
    largest: 3,
  })
  expect(planTeams(9, "size", "20")).toEqual({
    count: 1,
    smallest: 9,
    largest: 9,
  })
  expect(planTeams(5, "count", "5")).toEqual({
    count: 5,
    smallest: 1,
    largest: 1,
  })
})

test("prevents empty groups and nonsensical sizes", () => {
  expect(planTeams(1, "size", "2").error).toBe("needNames")
  expect(planTeams(4, "count", "5").error).toBe("invalidCount")
  for (const invalid of ["-1", "1.2", "", "1e2", "0", "9007199254740992"]) {
    expect(planTeams(4, "size", invalid).error).toBe("invalidSize")
  }
})

test("shuffles without mutating the original order", () => {
  const names = ["A", "B", "C", "D", "E"]
  expect(makeTeams(names, 2, () => 0)).toEqual([
    ["B", "D", "A"],
    ["C", "E"],
  ])
  expect(names).toEqual(["A", "B", "C", "D", "E"])
})

test("assigns every entry once and keeps all teams within one member of each other", () => {
  const names = Array.from({ length: 31 }, (_, i) => String(i % 23))
  for (let count = 1; count <= names.length; count++) {
    const groups = makeTeams(names, count)
    expect(groups).toHaveLength(count)
    expect(groups.flat().sort()).toEqual([...names].sort())
    const sizes = groups.map((team) => team.length)
    expect(Math.max(...sizes) - Math.min(...sizes)).toBeLessThanOrEqual(1)
  }
})
