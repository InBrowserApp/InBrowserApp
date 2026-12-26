import { expect, test } from "vitest"
import { schedule } from "./schedule"
import m from "../messages/en.json"

function plan(text: string, lang = "en") {
  const result = schedule(text, lang)
  if (result.kind !== "valid") throw Error(result.kind)
  return result
}

test("distinguishes shared total float from the free float of immediate successors", () => {
  const { finish, paths, pathAt, tasks } = plan(m.sample)
  expect(finish).toBe(9000)
  expect(paths).toBe(1n)
  expect(pathAt(0n)).toEqual(["Plan", "Design", "Build", "Launch"])
  expect(
    tasks.map((t) => [
      t.earlyStart,
      t.earlyFinish,
      t.lateStart,
      t.lateFinish,
      t.total,
      t.free,
    ])
  ).toEqual([
    [0, 2000, 0, 2000, 0, 0],
    [2000, 6000, 2000, 6000, 0, 0],
    [2000, 4000, 3000, 5000, 1000, 0],
    [4000, 5000, 5000, 6000, 1000, 1000],
    [6000, 9000, 6000, 9000, 0, 0],
    [9000, 9000, 9000, 9000, 0, 0],
  ])
})
test("accepts unsorted rows and repeated references, with exact ties in decimal time", () => {
  const s = plan("End\t0\tB,C,B\r\n\r\nC\t0,3\r\nB\t0,2\tA\r\nA\t0,1", "de")
  expect(s.paths).toBe(2n)
  expect(s.pathAt(0n)).toEqual(["A", "B", "End"])
  expect(s.pathAt(1n)).toEqual(["C", "End"])
  expect(s.finish).toBe(300)
  expect(plan("أ;١٫٢٥\nب;٠;أ", "ar").finish).toBe(1250)
  expect(plan("甲;1\n乙;2\n丙;1;甲､乙", "ja").finish).toBe(3000)
  expect(plan("甲；1\n乙；.5\n丙；1；甲，乙", "zh-CN").finish).toBe(2000)
})
test("uses a common finish and ignores nonbinding edges between critical tasks", () => {
  const s = plan("A;1\nB;1;A\nC;1;A,B\nD;2\nE;3")
  expect(s.paths).toBe(2n)
  expect(s.pathAt(0n)).toEqual(["A", "B", "C"])
  expect(s.pathAt(1n)).toEqual(["E"])
  expect(s.tasks[3]).toMatchObject({ total: 1000, free: 1000 })
})
test("indexes exponentially many milestone paths without enumerating them", () => {
  const names = Array.from({ length: 100 }, (_, i) => String(i + 1))
  const s = plan(
    names.map((n, i) => n + ";0;" + names.slice(0, i).join(",")).join("\n")
  )
  expect(s.finish).toBe(0)
  expect(s.paths).toBe(2n ** 98n)
  expect(s.pathAt(0n)).toEqual(names)
  expect(s.pathAt(s.paths - 1n)).toEqual(["1", "100"])
})
test("reports malformed or ambiguous rows without silently dropping a dependency", () => {
  expect(schedule(" ", "en")).toEqual({ kind: "empty" })
  for (const row of [
    "A",
    "A;",
    ";1",
    "X;1;A;B",
    "X;1;A,",
    "=1;1",
    "A,B;1",
    "甲、乙;2",
    "甲､乙;2",
    "甲，乙;2",
    "A;2;A,,B",
    "A\u0000;1",
    "\t2",
  ]) {
    expect(schedule("\n" + row, "en")).toEqual({ kind: "format", line: 2 })
  }
  for (const value of ["-1", "1e4", "0.0001", "1,000", "1000000.001", "x"]) {
    expect(schedule("A;" + value, "en")).toEqual({
      kind: "durationError",
      line: 1,
    })
  }
  expect(plan("A;1000000\nB;0.001;A").finish).toBe(1000000001)
  expect(schedule("A;1\n\nA;2", "en")).toEqual({
    kind: "duplicate",
    line: 3,
    name: "A",
  })
  expect(schedule("A;1;C", "en")).toEqual({
    kind: "unknown",
    line: 1,
    name: "C",
  })
  expect(schedule("A;1;B\nB;1;C\nC;1;B", "en")).toEqual({
    kind: "cycle",
    line: 2,
    name: "B",
  })
  expect(schedule("A;0;A", "en")).toEqual({ kind: "cycle", line: 1, name: "A" })
})
test("bounds work at the input boundary", () => {
  for (const s of [
    "x".repeat(30001),
    "a".repeat(61) + ";2",
    Array.from({ length: 101 }, (_, i) => i + ";1").join("\n"),
  ]) {
    expect(schedule(s, "en")).toEqual({ kind: "limit" })
  }
})
