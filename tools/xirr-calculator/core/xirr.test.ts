import { expect, test } from "vitest"
import { calculate } from "./xirr"

test("matches the Microsoft XIRR example regardless of row order", () => {
  const data =
    "2008-03-01 2750\n2009-02-15 3250\n2008-01-01 -10000\n2008-10-30 4250\n2009-04-01 2750"
  expect(calculate(data, "en")).toEqual({
    kind: "valid",
    rate: "37.3363%",
    days: "456",
    paid: "10,000.00",
    received: "13,000.00",
    net: "3,000.00",
  })
})
test("nets the same day for the rate but sums original payments for totals", () => {
  expect(
    calculate(
      "2024-01-01 5\n2024-01-01 -5\n2025-01-01,-120\n2025-01-01\t20\n2026-01-01 90\n2027-01-01 0",
      "en"
    )
  ).toMatchObject({
    rate: "-10%",
    days: "365",
    paid: "125.00",
    received: "115.00",
    net: "-10.00",
  })
})
test("uses 365 as the basis in leap years and accepts localized decimals", () => {
  expect(
    calculate("2024-01-01;−100,50\r\n2025-01-01;110,55", "de")
  ).toMatchObject({
    rate: "9,9714 %",
    days: "366",
    net: "10,05",
  })
  expect(calculate("2024-02-29 -100\n2025-02-28 100", "en")).toMatchObject({
    rate: "0%",
  })
})
test("bounds extreme or almost zero returns", () => {
  const two = (end: string) => calculate("2025-01-01 -1000000\n" + end, "en")
  expect(two("2025-01-02 2000000")).toMatchObject({ rate: "XIRR > 1,000,000%" })
  expect(two("2025-01-02 500000")).toMatchObject({ rate: "XIRR < -99.9999%" })
  expect(two("2026-01-01 1000000.01")).toMatchObject({
    rate: "0% < XIRR < 0.0001%",
  })
  expect(two("2026-01-01 999999.99")).toMatchObject({
    rate: "-0.0001% < XIRR < 0%",
  })
})
test("requires outflows followed by inflows after netting", () => {
  for (const input of [
    "2025-01-01 -100",
    "2025-01-01 100",
    "2025-01-01 -100\n2025-01-01 100",
  ])
    expect(calculate(input, "en").kind).toBe("missing")
  expect(
    calculate("2025-01-01 -100\n2026-01-01 230\n2027-01-01 -132", "en").kind
  ).toBe("multiple")
})
test("handles empty, oversized and invalid rows", () => {
  expect(calculate(" ", "en").kind).toBe("empty")
  for (const input of ["2025-01-01 1\n".repeat(501), "a".repeat(20001)])
    expect(calculate(input, "en").kind).toBe("limit")
  for (const line of [
    "2025-02-29 10",
    "bad",
    "",
    "2025-01-01 1,000",
    "2025-01-01 1.234",
    "2025-01-01 1\t4",
  ])
    expect(
      calculate("2025-01-01 -1\n" + line + "\n2026-01-01 1", "en")
    ).toEqual({ kind: "lineError", line: 2 })
})

test("rounds exact half units away from zero for a 365-day investment", () => {
  const oneYear = (amount: string) =>
    calculate("2025-01-01 -20000\n2026-01-01 " + amount, "en")
  expect(oneYear("20000.01")).toMatchObject({ rate: "0.0001%" })
  expect(oneYear("19999.99")).toMatchObject({ rate: "-0.0001%" })
  expect(oneYear("200020000.01")).toMatchObject({ rate: "XIRR > 1,000,000%" })
})

test("resolves a midpoint across multiple annual payments", () => {
  expect(
    calculate(
      "2025-01-01 -20000\n2026-01-01 -17999.97\n2027-01-01 44000.06",
      "en"
    )
  ).toMatchObject({ rate: "10.0002%" })
})
