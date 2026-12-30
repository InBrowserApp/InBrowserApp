import { it, expect } from "vitest"
import { calculate, blank, example } from "./steps"
it("replaces the last tread with the full landing depth", () => {
  const r = calculate(example, "en").result!
  expect(r).toMatchObject({ height: "0.45", run: "1.3", bags: "25" })
  expect(r.rows[0]).toMatchObject({ net: "0.45", order: "0.495" })
  const equal = calculate({ ...example, top: "", yield: "" }, "en").result!
  expect(equal.bags).toBeUndefined()
  expect(equal.rows[0]!.net).toBe("0.27")
})
it("uses unrounded mixed-unit volume at a whole-bag boundary", () => {
  const units = {
    ...example.units,
    rise: "in",
    width: "ft",
    top: "yd",
    yield: "ft³",
  } as const
  const input = {
    ...example,
    units,
    count: "1",
    rise: "6",
    width: "2",
    tread: "",
    top: "1",
    extra: "0",
    yield: "0,5",
  }
  const r = calculate(input, "de").result!
  expect(r.rows[2]!.net).toBe("3")
  expect(r.bags).toBe("6")
  expect(calculate({ ...input, width: "2,000001" }, "de").result?.bags).toBe(
    "7"
  )
  expect(
    calculate({ ...example, width: "０.１", count: "100", extra: "100" }, "en")
      .result
  ).toBeTruthy()
})
it("rejects invalid optional entries and incomplete dimensions", () => {
  for (const k of ["count", "width", "rise", "tread", "extra"])
    expect(calculate({ ...example, [k]: "" }, "en").result).toBeNull()
  expect(
    calculate({ ...blank, count: "1", width: "1", rise: "1" }, "en").result
  ).toBeNull()
  for (const count of ["0", "101", "1.2"])
    expect(calculate({ ...example, count }, "en").errors.count).toBe("integer")
  for (const top of ["x", "1e1", "1".repeat(13)])
    expect(calculate({ ...example, top }, "en").errors.top).toBe("invalid")
  for (const extra of ["-1", "101"])
    expect(calculate({ ...example, extra }, "en").errors.extra).toBe("percent")
  expect(calculate({ ...example, yield: "0" }, "en").errors.yield).toBe(
    "positive"
  )
  expect(calculate({ ...example, top: "0" }, "en").result).toBeNull()
})
it("retains small volumes", () => {
  expect(
    calculate({ ...example, width: "0.01" }, "en").result?.rows[0]?.net
  ).toBe("0.000045")
})
