import { expect, test } from "vitest"
import { clause, defaults } from "./core/clause"
const integers = { ...defaults, kind: "integer" } as const
test("quotes literal lines, preserving apostrophes, commas, backslashes and text NULL", () => {
  const result = clause(
    " 0012\r\n\r\nO'Brien\rACME, West\nNULL\n0012\n雪\\月",
    defaults
  )
  expect(result).toEqual({
    count: 5,
    sql: "IN ('0012', 'O''Brien', 'ACME, West', 'NULL', '雪\\月')",
  })
  expect(clause("   \n\n", defaults)).toEqual({ count: 0, sql: "" })
})
test("keeps spaces and duplicate rows on request", () => {
  expect(
    clause(" x \nx\nx", {
      ...defaults,
      operator: "NOT IN",
      unique: false,
      trim: false,
      multiline: true,
    }).sql
  ).toBe("NOT IN (\n  ' x ',\n  'x',\n  'x'\n)")
})
test("does not round long integers and deduplicates normalized values", () => {
  expect(
    clause("+09007199254740993\n-01\n-000\n+000\n0\n1", integers).sql
  ).toBe("IN (9007199254740993, -1, 0, 1)")
  for (const value of ["1e3", "1+1", "5.2", "--1", "0,1", "NULL", "x"]) {
    expect(clause("42\n\n" + value, integers)).toEqual({
      error: "invalid",
      line: 3,
    })
  }
})
test("rejects NUL and oversized columns without partial SQL", () => {
  expect(clause("a\n\0", defaults)).toEqual({ error: "nul", line: 2 })
  expect(clause("1\n".repeat(1000), defaults).sql).toBe("IN ('1')")
  expect(clause("1\n".repeat(1001), defaults).error).toBe("limit")
  expect(clause("a".repeat(100001), defaults).error).toBe("limit")
})
