import { afterEach, expect, test, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import Calculator from "./client"
import { blank, calculate, example, type Offers } from "./offers"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function offers(
  a: Partial<Offers["a"]>,
  b: Partial<Offers["b"]> = { base: "0" }
) {
  return { a: { ...blank.a, ...a }, b: { ...blank.b, ...b } }
}

test("separates annual compensation from personal costs and signing bonuses", () => {
  const { a, b, match } = calculate(example, "en").result!
  expect(a.compensation.toNumber()).toBe(90000)
  expect(b.compensation.toNumber()).toBe(91000)
  expect(a.recurring.toNumber()).toBe(89000)
  expect(b.recurring.toNumber()).toBe(87000)
  expect(b.first.minus(a.first).toNumber()).toBe(3000)
  expect(match.toNumber()).toBe(86000)
  const adjusted = calculate(
    { ...example, b: { ...example.b, base: match.toString() } },
    "en"
  ).result!
  expect(adjusted.b.recurring.eq(adjusted.a.recurring)).toBe(true)
})

test("matches ongoing value, even if the other components alone exceed A", () => {
  const { b, match } = calculate(
    offers({ base: "80", signing: "500" }, { base: "0", benefits: "100" }),
    "en"
  ).result!
  expect(b.recurring.toNumber()).toBe(100)
  expect(match.toNumber()).toBe(0)
  const result = calculate(
    offers({ base: "10.25", costs: "11" }, { base: "10", costs: "15.55" }),
    "en"
  ).result!
  expect(result.a.recurring.toString()).toBe("-0.75")
  expect(result.match.toString()).toBe("14.8")
})

test("treats optional blanks as zero, keeps cent precision and requires both base salaries", () => {
  expect(calculate(blank, "en").result).toBeUndefined()
  expect(
    calculate(offers({ base: "", equity: "2" }), "en").result
  ).toBeUndefined()
  expect(
    calculate(
      offers({ base: "0.1", bonus: "0.2" }, { base: ".3" }),
      "en"
    ).result!.match.toString()
  ).toBe("0.3")
  const high = "999999999999.99"
  const result = calculate(
    offers(
      { base: high, bonus: high, equity: high, benefits: high },
      { base: "0", costs: high }
    ),
    "en"
  ).result!
  expect(result.match.toFixed(2)).toBe("4999999999999.95")
})

test("accepts localized grouping, decimal marks and digits", () => {
  for (const [lang, base] of [
    ["de", "10.500,25"],
    ["fr", "10 500,25"],
    ["ar", "١٠٬٥٠٠٫٢٥"],
    ["ja", "１０５００．２５"],
    ["hi", "१०५००.२५"],
  ] as const) {
    expect(
      calculate(offers({ base }), lang).result!.a.recurring.toString()
    ).toBe("10500.25")
  }
})

test("accepts pasted salaries from the guide but rejects malformed groups", () => {
  for (const lang of ["es", "fr", "no", "pl", "ru", "sv"]) {
    const result = calculate(offers({ base: "80 000,25" }), lang).result
    expect(result?.a.recurring.toString()).toBe("80000.25")
    expect(calculate(offers({ base: "80 00" }), lang).result).toBeUndefined()
  }
  for (const [lang, base] of [
    ["de", "0.125"],
    ["en", "0,125"],
    ["ar", "٠٬١٢٥"],
  ] as const) {
    expect(calculate(offers({ base }), lang).result).toBeUndefined()
  }
})

test("rejects negative amounts, percentages, exponents and excess precision on either side", () => {
  for (const bad of [
    "-5",
    "10%",
    "1.234",
    "12,34",
    "1e3",
    "1000000000000",
    "$100",
  ]) {
    const r = calculate(offers({ base: "1", equity: bad }, { base: bad }), "en")
    expect(r.errors).toEqual(new Set(["aequity", "bbase"]))
    expect(r.result).toBeUndefined()
  }
})

test("swaps all six amounts, copies the comparison and hides stale results on error", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const input = (name: string) =>
    screen.getByRole<HTMLInputElement>("textbox", { name })
  const field = input(m.a + " " + m.base)
  expect(screen.getByText(m.prompt)).toBeDefined()
  click(m.example)
  expect(document.activeElement).not.toBe(field)
  expect(field.value).toBe("80000")
  expect(screen.getByText("86,000")).toBeDefined()
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Offer B is higher by 3,000")
  )
  click(m.swap)
  expect(field.value).toBe("84000")
  expect(input(m.a + " " + m.signing).value).toBe("5000")
  expect(screen.getByText("78,000")).toBeDefined()
  fireEvent.change(field, { target: { value: "-1" } })
  expect(screen.getByRole("alert").textContent).toBe(m.amountError)
  expect(screen.queryByText(m.copy)).toBeNull()
  fireEvent.change(field, { target: { value: "86000" } })
  expect(screen.getByText(m.equal)).toBeDefined()
  click(m.clear)
  expect(document.activeElement).toBe(field)
  expect(field.value).toBe("")
  expect(screen.getByText(m.prompt)).toBeDefined()
})
