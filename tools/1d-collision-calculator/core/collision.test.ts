import { expect, it } from "vitest"
import { calculate, example, blank } from "./collision"

it.each([
  ["elastic", 1, 4, 9, 0],
  ["stick", 2, 2, 6, 3],
  ["custom", 1.5, 3, 6.75, 2.25],
] as const)(
  "checks the two-cart example for %s",
  (mode, v1, v2, after, lost) => {
    const { result } = calculate(example, mode, "en")
    expect(
      [
        result!.v1,
        result!.v2,
        result!.momentum,
        result!.before,
        result!.after,
        result!.lost,
      ].map((x) => x.toNumber())
    ).toEqual([v1, v2, 6, 9, after, lost])
  }
)

it("exchanges equal masses' velocities in a head-on impact", () => {
  const result = calculate(
    { ...example, m1: "１", u2: "−２,５" },
    "elastic",
    "de"
  ).result!
  expect(result.v1.toString()).toBe("-2.5")
  expect(result.v2.toString()).toBe("3")
  expect(result.momentum.toString()).toBe("0.5")
})

it("allows overtaking while traveling left and accepts restitution endpoints", () => {
  const input = { ...example, u1: "-1", u2: "-4" }
  for (const [e, mode] of [
    ["0", "stick"],
    ["1", "elastic"],
  ] as const)
    expect(calculate({ ...input, e }, "custom", "en")).toEqual(
      calculate(input, mode, "en")
    )
})

it("keeps residual energy when opposing momenta cancel", () => {
  const result = calculate(
    { ...example, u2: "-6", e: "0.000000000000000001" },
    "custom",
    "en"
  ).result!
  expect(result.after.eq("2.7e-35")).toBe(true)
  expect(result.momentum.isZero()).toBe(true)
})

it("ignores hidden drafts and rejects invalid or incomplete fields", () => {
  expect(calculate(blank, "custom", "en")).toEqual({ errors: {} })
  expect(
    calculate(
      { m1: "0", m2: "−1", u1: "oops", u2: "1e8", e: "1.1" },
      "custom",
      "en"
    ).errors
  ).toEqual({
    m1: "positive",
    m2: "positive",
    u1: "invalid",
    u2: "invalid",
    e: "range",
  })
  expect(calculate({ ...example, e: "-0.1" }, "custom", "en").errors.e).toBe(
    "range"
  )
  expect(
    calculate({ ...example, e: "x" }, "elastic", "en").result
  ).toBeDefined()
  for (const u2 of ["3", "4"])
    expect(calculate({ ...example, u2 }, "elastic", "en").apart).toBe(true)
})

it("retains tiny energy losses even with a large common velocity", () => {
  const r = calculate(
    {
      ...example,
      u1: "100000000000000001",
      u2: "100000000000000000",
      e: "0,5",
    },
    "custom",
    "de"
  ).result!
  expect(r.lost.toFixed()).toBe("0.25")
  expect(r.v2.minus(r.v1).eq("0.5")).toBe(true)
})
it("explains the input length limit without truncating the value", () => {
  expect(
    calculate({ ...example, m1: "9".repeat(25) }, "elastic", "en").errors.m1
  ).toBe("tooLong")
})
