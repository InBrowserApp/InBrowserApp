import { expect, test } from "vitest"
import { analyze } from "./funnel"
import m from "../messages/en.json"

function funnel(text: string, lang = "en") {
  const chart = analyze(text, "", lang)
  if (chart.kind !== "valid") throw Error(chart.kind)
  return chart
}
test("distinguishes conversion bases and identifies the biggest losses by count and rate", () => {
  const { overall, rows } = funnel(m.sample)
  expect(overall).toBe("12%")
  expect(
    rows.map((r) => [r.first, r.previous, r.lost, r.rate, r.byCount, r.byRate])
  ).toEqual([
    ["100%", "—", "—", "—", false, false],
    ["60%", "60%", "4,000", "40%", true, false],
    ["30%", "50%", "3,000", "50%", false, false],
    ["12%", "40%", "1,800", "60%", false, true],
  ])
})
test("handles tied steps, no losses and a zero denominator", () => {
  const { rows } = funnel("A:8\nB:6\nC:4\nD:2\nE:0\nF:0")
  expect(rows.filter((r) => r.byCount).map((r) => r.name)).toEqual([
    "B",
    "C",
    "D",
    "E",
  ])
  expect(rows.filter((r) => r.byRate).map((r) => r.name)).toEqual(["E"])
  expect(rows.at(-1)).toMatchObject({
    previous: "—",
    first: "0%",
    lost: "0",
    rate: "—",
  })
  expect(funnel("A:8\nB:4\nC:2").rows.filter((r) => r.byRate)).toHaveLength(2)
  expect(funnel("A:1\nB:1").rows.some((r) => r.byCount || r.byRate)).toBe(false)
})
test("compares near-equal rates exactly even at the largest inputs and rounds half up", () => {
  const precise = funnel("A:999999999999\nB:999999999998\nC:999999999997")
  expect(precise.rows.map((r) => r.byRate)).toEqual([false, false, true])
  expect(precise.rows[1]).toMatchObject({ first: ">99.99%", rate: "<0.01%" })
  expect(funnel("A:20000\nB:1").overall).toBe("0.01%")
  expect(funnel("A:20001\nB:1").overall).toBe("<0.01%")
  expect(funnel("A:20000\nB:6667").overall).toBe("33.34%")
})
test("reads spreadsheet rows, full-width colons and local digits", () => {
  expect(funnel("A: June\t12\r\n\nB：9", "fr").overall).toBe(
    (0.75).toLocaleString("fr", { style: "percent" })
  )
  expect(funnel("أ:١٠\nب:٣", "ar").rows[1]?.share).toBe(0.3)
  expect(funnel(Array(12).fill("A:1").join("\n")).rows).toHaveLength(12)
})
test("rejects increases and malformed entries on the original line", () => {
  for (const text of ["", "A:10"])
    expect(analyze(text, "", "en").kind).toBe("empty")
  for (const text of [
    "A:0",
    ":1",
    "A",
    "A:1.2",
    "A:-1",
    "A:1,000",
    "A:1e2",
    "A:1000000000000",
    "A:1:3",
    "A\t2\t",
  ]) {
    expect(analyze("\n" + text, "", "en")).toEqual({ kind: "invalid", line: 2 })
  }
  expect(analyze("A:10\nB:0\n\nC:1", "", "en")).toEqual({
    kind: "increase",
    line: 4,
  })
})
test("enforces text, row and title bounds", () => {
  for (const text of [
    "x".repeat(5001),
    "🚆".repeat(31) + ":1",
    Array(13).fill("A:1").join("\n"),
  ])
    expect(analyze(text, "", "en")).toEqual({ kind: "limit", field: "data" })
  expect(analyze("", "x".repeat(91), "en")).toEqual({
    kind: "limit",
    field: "title",
  })
  expect(analyze(m.sample, "🚆".repeat(45), "en").kind).toBe("valid")
})
