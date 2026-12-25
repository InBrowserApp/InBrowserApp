import { test, expect } from "vitest"
import { analyze } from "./gantt"
const one = "Publish,2024-03-10,2024-03-10"
test("preserves row order, leap dates, DST dates and missing versus zero progress", () => {
  const result = analyze(
    one + ',0\r\n"Plan, design",2024-02-29,2024-03-11,50%\r\n' + one,
    "en"
  )
  expect(result).toMatchObject({
    kind: "valid",
    days: 12,
    tasks: [
      { duration: 1, offset: 10, progress: 0 },
      { name: "Plan, design", duration: 12, offset: 0, progress: 50 },
      { duration: 1, offset: 10, progress: null },
    ],
  })
})
test("accepts spreadsheet cells, semicolons and localized percentage digits", () => {
  expect(analyze("A, B, C\t2026-12-31\t2027-01-01\t٧٥٪", "ar")).toMatchObject({
    kind: "valid",
    days: 2,
    tasks: [{ name: "A, B, C", progress: 75 }],
  })
  expect(analyze("A;2024-01-01;2024-12-31;100", "de")).toMatchObject({
    kind: "valid",
    days: 366,
  })
})
test("reports invalid records and limits, including malformed input", () => {
  for (const text of [
    ",2024-01-01,2024-01-02",
    "A,2023-02-29,2024-01-01",
    "A",
    "A,2024-03-01",
    "A,2024-03-01,2024-02-31",
    one + ",1,2",
    one + ",101",
    one + ",%50%",
    one + ",५०",
    one + ",1.5",
    one + ",-9",
    "x".repeat(41) + one,
  ])
    expect(analyze(one + "\n" + text, "en")).toEqual({
      kind: "invalid",
      row: 2,
    })
  expect(analyze("A,2024-01-02,2024-01-01", "en")).toEqual({
    kind: "reversed",
    row: 1,
  })
  expect(analyze("  ", "en").kind).toBe("empty")
  expect(analyze("\u0000", "en").kind).toBe("format")
  for (const text of [
    "a".repeat(12001),
    "A,2024-01-01,2025-01-01",
    (one + "\n").repeat(51),
  ])
    expect(analyze(text, "en").kind).toBe("limit")
})
test("distinguishes punctuation in task names from date separators", () => {
  expect(
    analyze('"Event;2026-01-01;Italy",2026-01-01,2026-01-02', "en").kind
  ).toBe("valid")
  for (const [mark, sep] of [
    [",", ";"],
    [";", ","],
  ] as const) {
    const task = ["A" + mark + " B", "2026-09-01", "2026-09-03"].join(sep)
    expect(analyze(task + "\n" + task + sep + "%50", "tr")).toMatchObject({
      kind: "valid",
      tasks: [{ progress: null }, { progress: 50 }],
    })
  }
})
