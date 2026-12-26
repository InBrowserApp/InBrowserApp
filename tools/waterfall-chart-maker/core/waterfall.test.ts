import { expect, test } from "vitest"
import { analyze } from "./waterfall"

function chart(text: string, lang = "en") {
  const result = analyze(text, "", lang, "Total")
  if (result.kind !== "valid") throw Error(result.kind)
  return result
}
test("keeps input order, crosses zero and draws subtotal and custom final bars from zero", () => {
  const { rows, zero, total } = chart(
    "Start\t-3\r\nSales: Q1\t+5\nNow：=\nAgain:=\nRefund:-2\nEnd:="
  )
  expect(zero).toBe(0.6)
  expect(total).toBe("0")
  expect(rows.map((r) => [r.label, r.change, r.balance, r.from, r.to])).toEqual(
    [
      ["Start", undefined, "-3", 0.6, 0],
      ["Sales: Q1", "+5", "2", 0, 1],
      ["Now", undefined, "2", 0.6, 1],
      ["Again", undefined, "2", 0.6, 1],
      ["Refund", "-2", "0", 1, 0.6],
      ["End", undefined, "0", 0.6, 0.6],
    ]
  )
})
test("adds one final total, handles a flat series and does not round the running balance", () => {
  const { rows, zero } = chart("A:-0\nB:0")
  expect(rows.map((r) => r.to)).toEqual([0.5, 0.5, 0.5])
  expect(zero).toBe(0.5)
  expect(rows.at(-1)?.label).toBe("Total")
  expect(rows[1]?.change).toBe("0")
  expect(chart(Array(16).fill("A:999999999999.9999").join("\n")).total).toBe(
    "15999999999999.9984"
  )
  expect(chart("A:0,1\nB:0,2", "fr").total).toBe("0,3")
  expect(chart("أ:٠٫١\nب:٢", "ar").total).toBe((2.1).toLocaleString("ar"))
})
test("invalid rows report their original position and cannot silently disappear", () => {
  for (const row of [
    "A:",
    ":1",
    "A",
    "A:1:2",
    "A\t1\t",
    "A:1,234",
    "A:1e3",
    "A:1000000000000",
    "A:0.00001",
  ]) {
    expect(analyze("A:0\n  \n" + row, "", "en", "")).toEqual({
      kind: "invalid",
      line: 3,
    })
  }
  expect(analyze("A:=", "", "en", "")).toEqual({ kind: "invalid", line: 1 })
  for (const text of ["", "A:1", "A:1\nB:="])
    expect(analyze(text, "", "en", "").kind).toBe("empty")
})
test("enforces chart and data limits", () => {
  for (const text of [
    "x".repeat(5001),
    "🚆".repeat(31) + ":1",
    Array(17).fill("A:1").join("\n"),
  ]) {
    expect(analyze(text, "", "en", "")).toEqual({
      kind: "limit",
      field: "data",
    })
  }
  expect(analyze("A:1\nB:0", "🚆".repeat(45), "en", "").kind).toBe("valid")
  expect(analyze("", "x".repeat(91), "en", "")).toEqual({
    kind: "limit",
    field: "title",
  })
})
