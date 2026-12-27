import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import Client from "./client"
import m from "./messages/en.json"
import { calculate, blank, example, type Basis } from "./core/leverage"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function solve(
  input: Partial<typeof blank> = {},
  basis: Basis = "total",
  lang = "en"
) {
  return calculate({ ...example, ...input }, basis, lang)
}

test("distinguishes interest-bearing debt from all liabilities", () => {
  const expected = {
    multiple: "0.75×",
    percent: "75%",
    debt: "60,000",
    equity: "80,000",
  }
  expect(solve().result).toEqual(expected)
  expect(solve({ total: "bad" }, "split").result).toEqual(expected)
  expect(solve({}, "liabilities").result).toMatchObject({
    multiple: "1.25×",
    percent: "125%",
    debt: "100,000",
  })
})
test("requires both maturities and equity but accepts explicit zeros", () => {
  expect(calculate(blank, "total", "en").result).toBeUndefined()
  for (const key of ["short", "long", "equity"])
    expect(solve({ [key]: "" }, "split").result).toBeUndefined()
  expect(solve({ short: "-0", long: "0" }, "split").result?.multiple).toBe("0×")
})
test("rejects invalid balances and explains zero and negative equity", () => {
  expect(
    solve({ short: "-1", long: "1e6", equity: "0" }, "split").errors
  ).toEqual({ short: "negative", long: "invalid", equity: "zero" })
  expect(solve({ total: "a", equity: "-1" }).errors).toEqual({
    total: "invalid",
    equity: "deficit",
  })
  expect(
    solve({ short: "1".repeat(16), long: "a".repeat(49) }, "split").errors
  ).toEqual({ short: "invalid", long: "invalid" })
})
test("sums exactly and rounds each display independently", () => {
  expect(
    solve({ short: "0.1", long: "0.2", equity: "0.9" }, "split").result
  ).toMatchObject({ debt: "0.3", multiple: "0.3333×", percent: "33.3333%" })
  expect(solve({ total: "1", equity: "2000000" }).result).toMatchObject({
    multiple: "<0.0001×",
    percent: "<0.0001%",
  })
})
test("accepts financial statement formats in the active locale", () => {
  expect(
    solve({ liabilities: "1,00,000", equity: "80,000" }, "liabilities", "hi")
      .result?.multiple
  ).toBe("1.25×")
  expect(
    solve({ total: "１．０００，５０", equity: "2001" }, "total", "de").result
      ?.multiple
  ).toBe("0,5×")
  expect(
    solve({ total: "1 000", equity: "2 000" }, "total", "fr").result?.multiple
  ).toBe("0,5×")
  expect(
    solve({ total: "١٠٠", equity: "٢٠٠" }, "total", "ar").result?.multiple
  ).toBe(new Intl.NumberFormat("ar").format(0.5) + "×")
})
test("keeps inputs across switches, clears hidden fields and restores focus", () => {
  render(<Client lang="en" messages={m} />)
  const radio = (name: string) =>
    fireEvent.click(screen.getByRole("radio", { name }))
  fireEvent.click(screen.getByText(m.example))
  screen.getByText("0.75×")
  radio(m.split)
  fireEvent.change(screen.getByLabelText(m.short), { target: { value: "-2" } })
  screen.getByText(m.negative)
  expect(screen.getByText(m.copy).closest("button")?.disabled).toBe(true)
  radio(m.liabilities)
  expect(screen.getAllByRole("textbox")[0]).toHaveProperty("value", "")
  expect(screen.getByText(m.copy).closest("button")?.disabled).toBe(true)
  radio(m.split)
  expect(screen.getByLabelText(m.short)).toHaveProperty("value", "-2")
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.short))
  radio(m.total)
  expect(screen.getAllByRole("textbox")[0]).toHaveProperty("value", "")
})
test.each(["en", "he"])(
  "copies the basis and calculation in %s",
  async (lang) => {
    const writeText = vi.fn()
    vi.stubGlobal("navigator", { clipboard: { writeText } })
    render(<Client lang={lang} messages={m} />)
    fireEvent.click(screen.getByRole("radio", { name: m.liabilities }))
    fireEvent.click(screen.getByText(m.example))
    fireEvent.click(screen.getByText(m.copy))
    await screen.findByText(m.copied)
    const text = writeText.mock.calls[0]![0]
    expect(text).toContain(m.liabilities + " ÷ " + m.equity)
    expect(text).toContain(
      lang === "he" ? "\u2066100,000 ÷ 80,000\u2069" : "100,000 ÷ 80,000"
    )
  }
)

test("does not mix hidden example debts with an edited balance sheet", () => {
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  fireEvent.change(screen.getByLabelText(m.equity), {
    target: { value: "50000" },
  })
  screen.getByText("1.2×")
  fireEvent.click(screen.getByRole("radio", { name: m.split }))
  expect(screen.getByLabelText(m.short)).toHaveProperty("value", "")
  expect(screen.getByLabelText(m.long)).toHaveProperty("value", "")
  fireEvent.change(screen.getByLabelText(m.short), {
    target: { value: "30000" },
  })
  fireEvent.change(screen.getByLabelText(m.long), { target: { value: "0" } })
  screen.getByText("0.6×")
})
