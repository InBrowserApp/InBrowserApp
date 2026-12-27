import { it, expect } from "vitest"
import { calculate, example, positions } from "./payoff"
it("reverses the buyer's net result for the unhedged seller", () => {
  const expected = [
    ["600", "104", null, "400"],
    ["-400", "96", "9600", "400"],
    ["-600", "104", "400", null],
    ["400", "96", "400", "9600"],
  ]
  for (const [i, p] of positions.entries()) {
    const r = calculate(example, p, "en").result!
    expect(
      [r.net, r.breakEven, r.gain, r.loss].map((n) => n?.toFixed() ?? null)
    ).toEqual(expected[i])
  }
})
it("distinguishes intrinsic value from net profit and handles exact break-even", () => {
  for (const [spot, net] of [
    ["102", -200],
    ["104", 0],
    ["100", -400],
    ["0", -400],
  ] as const)
    expect(
      calculate({ ...example, spot }, "longCall", "en").result!.net.toNumber()
    ).toBe(net)
  const r = calculate({ ...example, spot: "0" }, "shortPut", "en").result!
  expect(r.net.toFixed()).toBe("-9600")
  expect(r.chart.spot).toBe(0)
  expect(r.chart.net).toBe(1)
})
it("bounds a put at zero and never draws a non-finite chart when the premium covers the strike", () => {
  const r = calculate(
    { ...example, premium: "101", spot: "0" },
    "longPut",
    "en"
  ).result!
  expect(r.breakEven).toBeNull()
  expect(r.gain?.isZero()).toBe(true)
  expect(r.chart.zero).toBe(0)
  const short = calculate(
    { ...example, premium: "100", spot: "0" },
    "shortPut",
    "en"
  ).result!
  expect(short.breakEven?.isZero()).toBe(true)
  expect(short.loss?.isZero()).toBe(true)
  expect(short.chart.zero).toBe(1)
})
it("preserves localized prices and scales per-share results exactly", () => {
  const r = calculate(
    {
      ...example,
      strike: "１００",
      premium: "0,1234",
      contracts: "3",
      size: "25",
      spot: "100,1235",
    },
    "longCall",
    "fr"
  ).result!
  expect(r.net.toFixed()).toBe("0.0075")
  expect(r.cost.toFixed()).toBe("9.255")
  expect(r.chart.spot).toBeCloseTo(0.5030875)
})
it("rejects invalid prices and counts, and leaves blanks incomplete", () => {
  const bad = calculate(
    {
      strike: "0",
      premium: "2.12345",
      contracts: "1.2",
      size: "1000001",
      spot: "-1",
    },
    "longCall",
    "en"
  )
  expect(bad.errors.size).toBe(5)
  expect(bad.result).toBeUndefined()
  for (const key of Object.keys(example))
    expect(
      calculate({ ...example, [key]: "" }, "shortCall", "en").result
    ).toBeUndefined()
})

it("accepts displayed prices and contract counts with valid local grouping", () => {
  for (const lang of ["en", "de", "fr", "hi", "ar"]) {
    const price = new Intl.NumberFormat(lang, {
      minimumFractionDigits: 2,
    }).format(1004)
    const contracts = new Intl.NumberFormat(lang).format(1000000)
    const r = calculate(
      { ...example, strike: "1000", spot: price, contracts },
      "longCall",
      lang
    ).result!
    expect(r.net.isZero()).toBe(true)
    expect(r.cost.toFixed()).toBe("400000000")
  }
  expect(
    calculate({ ...example, spot: "1,00.00" }, "longCall", "en").errors.get(
      "spot"
    )
  ).toBe("spotError")
})
