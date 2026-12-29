import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import { blank, calculate, examples } from "./core/book"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
function run(price: string, book: string, lang = "en") {
  return calculate({ ...blank, price, book }, "share", lang)
}
test("matches both approaches and labels the absolute premium or discount", () => {
  expect(calculate(examples.total, "total", "en").result).toEqual(
    run("30", "20").result
  )
  expect(run("30", "20").result).toEqual({
    ratio: "1.5×",
    book: "20",
    kind: "premium",
    difference: "50%",
  })
  expect(run("15", "20").result).toEqual({
    ratio: "0.75×",
    book: "20",
    kind: "discount",
    difference: "25%",
  })
  expect(run("2,5", "２", "de").result?.ratio).toBe("1,25×")
})
test("accepts scaled share counts and preserves the ratio across reporting units", () => {
  const scaled = calculate(
    { ...examples.total, equity: "12,5", shares: "0,625" },
    "total",
    "de"
  )
  const whole = calculate(
    { ...examples.total, equity: "12500000", shares: "625000" },
    "total",
    "de"
  )
  expect(scaled.result).toEqual(run("30", "20", "de").result)
  expect(whole).toEqual(scaled)
})
test("accepts a four-digit book value copied from the balance sheet", () => {
  for (const lang of ["en", "de", "fr"]) {
    const total = calculate(
      { ...examples.total, price: "2501", equity: "12505", shares: "10" },
      "total",
      lang
    )
    expect(total.result?.ratio).toBe("2×")
    expect(run("2501", total.result!.book, lang)).toEqual(total)
  }
})
test("preserves parity and small differences before rounding", () => {
  expect(run("20", "20").result).toMatchObject({
    ratio: "1×",
    kind: "difference",
    difference: "0%",
  })
  expect(run("99999", "100000").result).toMatchObject({
    ratio: "<1×",
    kind: "discount",
    difference: "0.001%",
  })
  expect(run("100001", "100000").result).toMatchObject({
    ratio: ">1×",
    kind: "premium",
    difference: "0.001%",
  })
  expect(run("1", "1000000").result).toMatchObject({
    ratio: "0.000001×",
    difference: "<100%",
  })
  expect(
    calculate(
      {
        ...examples.total,
        price: "3.33333333333333",
        equity: "10",
        shares: "3",
      },
      "total",
      "en"
    ).result?.kind
  ).toBe("discount")
})
test("preserves the book value deduction across widely different scales", () => {
  const amount = "1" + "0".repeat(22)
  const equity = "0." + "0".repeat(21) + "1"
  const { result } = calculate(
    { ...blank, price: amount, shares: amount, equity },
    "total",
    "en"
  )
  expect(result?.difference?.replaceAll(",", "")).toBe(
    (10n ** 68n - 100n).toString() + "%"
  )
})
test("distinguishes a doubled price from nearby premiums", () => {
  expect(run("19.9999", "10").result?.difference).toBe("<100%")
  expect(run("20", "10").result?.difference).toBe("100%")
  expect(run("20.0001", "10").result?.difference).toBe(">100%")
})
test("keeps two significant digits for small ratios and percentage gaps", () => {
  expect(run("49", "10000").result?.ratio).toBe("0.0049×")
  expect(run("50", "10000").result?.ratio).toBe("0.005×")
  expect(run("51", "10000").result?.ratio).toBe("0.0051×")
  expect(run("20001", "20000").result?.difference).toBe("0.005%")
  expect(run("19999", "20000").result?.difference).toBe("0.005%")
  expect(run("1", "10").result?.ratio).toBe("0.1×")
  expect(run("1001", "1000").result?.difference).toBe("0.1%")
})
test("distinguishes undefined multiples from negative common equity", () => {
  expect(run("2", "0").result).toEqual({ book: "0", note: "zero" })
  expect(
    calculate({ ...examples.total, equity: "−10" }, "total", "en").result
  ).toEqual({ book: "-2", note: "negative" })
})
test("rejects malformed inputs and nonpositive prices or counts", () => {
  expect(
    calculate({ ...examples.total, price: "-1", shares: "0" }, "total", "en")
  ).toEqual({ errors: { price: "positive", shares: "positive" } })
  for (const book of ["1e5", "1,000", "9".repeat(16), "1".repeat(49)])
    expect(run("30", book).errors.book).toBe("invalid")
  expect(run("", "5").result).toBeUndefined()
  expect(run("30", "").result).toBeUndefined()
  expect(
    calculate({ ...examples.total, shares: "" }, "total", "en").result
  ).toBeUndefined()
})
test("keeps independent drafts, copies valid amounts and clears stale results", async () => {
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Client lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const edit = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  click(m.example)
  edit(m.price, "15")
  screen.getByText("25%")
  click(m.total)
  screen.getByText(m.empty)
  click(m.example)
  click(m.copy)
  await screen.findByText(m.copied)
  expect(copy).toHaveBeenLastCalledWith(expect.stringContaining("1.5×"))
  edit(m.shares, "0")
  screen.getByText(m.positive)
  expect(screen.queryByText("1.5×")).toBeNull()
  click(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(m.price))
  click(m.share)
  screen.getByText("25%")
  edit(m.book, "-5")
  screen.getByText(m.negative)
  click(m.copy)
  await screen.findByText(m.copied)
  expect(copy).toHaveBeenLastCalledWith(
    [m.share, `${m.book}: -5`, m.negative].join("\n")
  )
})
test("isolates copied amounts in right-to-left text", async () => {
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Client lang="he" messages={m} />)
  for (const name of [m.example, m.copy])
    fireEvent.click(screen.getByRole("button", { name }))
  await screen.findByText(m.copied)
  expect(copy).toHaveBeenLastCalledWith(
    expect.stringContaining("\u20661.5×\u2069")
  )
})

test("accepts the displayed book value in the per-share form", () => {
  for (const [equity, shares, expected] of [
    ["3000000", "2000", "1500"],
    ["1", "3", "0.333333333333333"],
    ["1", "200000000000000", "0.000000000000005"],
  ] as const) {
    const result = calculate(
      { ...examples.total, equity, shares },
      "total",
      "en"
    ).result!
    expect(result.book).toBe(expected)
    expect(run("30", result.book).result?.book).toBe(expected)
  }
})
