import { expect, it } from "vitest"
import { convert } from "./convert"

it("matches the ADAG Table 2 point estimates", () => {
  const rows = [
    [5, "97", "5.4"],
    [6, "126", "7.0"],
    [7, "154", "8.6"],
    [8, "183", "10.2"],
    [9, "212", "11.8"],
    [10, "240", "13.4"],
    [11, "269", "14.9"],
    [12, "298", "16.5"],
  ] as const
  for (const [percent, mg, mmol] of rows)
    expect(convert(String(percent), "percent", "en")?.glucose).toEqual({
      mg,
      mmol,
    })
})
it("uses the unrounded percentage from the NGSP equation", () => {
  expect(convert("48", "ifcc", "en")).toEqual({
    percent: "6.5",
    ifcc: "48",
    glucose: { mg: "141", mmol: "7.8" },
  })
  expect(convert("6.5", "percent", "en")).toEqual({
    percent: "6.5",
    ifcc: "48",
    glucose: { mg: "140", mmol: "7.8" },
  })
  expect(convert("７", "percent", "ja")?.ifcc).toBe("53")
  expect(convert("6,5", "percent", "de")?.glucose?.mmol).toBe("7,8")
  expect(convert("٥٣", "ifcc", "ar")?.percent).toBe(
    (7).toLocaleString("ar", { minimumFractionDigits: 1 })
  )
})
it("limits estimates by displayed percent while still converting the HbA1c", () => {
  for (const text of ["4.95", "12.049"])
    expect(convert(text, "percent", "en")?.glucose).toBeTruthy()
  for (const text of ["3", "4.949", "12.05", "20"])
    expect(convert(text, "percent", "en")?.glucose).toBeNull()
  expect(convert("9", "ifcc", "en")?.percent).toBe("3.0")
  expect(convert("195", "ifcc", "en")?.percent).toBe("20.0")
})
it("does not interpret groups, out-of-range numbers or exponent notation", () => {
  expect(convert(" ", "percent", "en")).toBeUndefined()
  for (const s of ["2.9", "53", "7e0", "6,500", "7".repeat(33)])
    expect(convert(s, "percent", "en")).toBeNull()
  for (const s of ["7", "196", "-1", "abc"])
    expect(convert(s, "ifcc", "en")).toBeNull()
})
