import { it, expect } from "vitest"
import { calculate, mileageCsv } from "./mileage"
import m from "../messages/en.json"
const trip = { distance: "1", date: "", note: "", round: false }
it("rounds half up before summing and counts both legs", () => {
  expect(calculate([trip, trip], "0.005", "en").total).toEqual({
    covered: 200,
    cents: 2,
  })
  expect(calculate([{ ...trip, round: true }], "0.005", "en").total).toEqual({
    covered: 200,
    cents: 1,
  })
  expect(calculate([trip], "0.0049", "en").total?.cents).toBe(0)
})
it("parses localized rates and decimal distances", () => {
  expect(
    calculate(
      [
        { ...trip, distance: "12,5", round: true },
        { ...trip, distance: "8" },
      ],
      "0,65",
      "de"
    ).total
  ).toEqual({ covered: 3300, cents: 2145 })
  expect(
    calculate([{ ...trip, distance: "١٢٫٥", round: true }], "٠٫٦٥", "ar").total
      ?.cents
  ).toBe(1625)
})
it("withholds totals and CSV when a row is incomplete", () => {
  for (const distance of ["", "0", "1e3", "-1", "2.001", "1,000", "100000"]) {
    const claim = calculate([trip, { ...trip, distance }], "1", "en")
    expect(claim.total).toBeNull()
    expect(mileageCsv(claim, "mi", m)).toBeUndefined()
  }
  for (const rate of ["", "-1", "0", "0.00001", "10000", "abc"])
    expect(calculate([trip], rate, "en").total).toBeNull()
})
it("escapes spreadsheet formulas, quotes and commas in the log", () => {
  const csv = mileageCsv(
    calculate(
      [
        { ...trip, note: "  =SUM(1,2)", round: true },
        { ...trip, note: 'North, "A"' },
      ],
      "0.625",
      "en"
    ),
    "km",
    m
  )
  expect(csv).toContain(`"'  =SUM(1,2)",1,Yes,2,0.625,1.25`)
  expect(csv).toContain('"North, ""A""",1,No,1,0.625,0.63')
  expect(csv).toContain("Total reimbursement,,,3,,1.88")
})
