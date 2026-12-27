import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import Client from "./client"
import m from "./messages/en.json"
import { calculate, blank, example } from "./core/cash"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function solve(p: Partial<typeof blank> = {}, lang = "en") {
  return calculate({ ...example, ...p }, lang)
}
test("deducts purchases exactly once regardless of the reporting convention", () => {
  for (const capex of ["30", "−30", "(30)", "（３０）", "-30"]) {
    expect(solve({ capex }).result).toEqual({
      total: "120",
      equation: "150 − 30 = 120",
      margin: "15%",
      yield: "5%",
    })
  }
})
test("retains operating losses and zero free cash flow", () => {
  expect(solve({ operating: "(10)" }).result).toMatchObject({
    total: "-40",
    margin: "-5%",
    yield: "-1.6667%",
  })
  expect(solve({ operating: "-0", capex: "0" }).result).toMatchObject({
    equation: "0 − 0 = 0",
    margin: "0%",
  })
})
test("preserves precise amounts and very small signed ratios", () => {
  expect(solve({ operating: "0.3", capex: "0.2" }).result?.total).toBe("0.1")
  expect(
    solve({ operating: "999999999999999", capex: "0.01" }).result?.total
  ).toBe("999,999,999,999,998.99")
  expect(
    solve({ operating: "0", capex: "0.000001", market: "100" }).result?.yield
  ).toBe("-1E-6%")
  expect(solve({ operating: "1,25", capex: "0,1" }, "fr").result?.total).toBe(
    "1,15"
  )
})
test("checks required values, ambiguous signs, grouped digits and large pastes", () => {
  expect(calculate(blank, "en").result).toBeUndefined()
  for (const capex of [
    "()",
    "(-5)",
    "(  +5 )",
    "(5",
    "1,230.4",
    "1e10",
    "9".repeat(16),
    "０".repeat(500000),
  ]) {
    expect(solve({ capex }).errors.capex).toBe("invalid")
  }
  expect(solve({ operating: "", market: "0", revenue: "-1" }).errors).toEqual({
    market: "positive",
    revenue: "positive",
  })
})
test("optional fields are independent and clear their own results", () => {
  expect(solve({ market: "" }).result?.margin).toBe("15%")
  expect(solve({ revenue: "" }).result?.yield).toBe("5%")
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  screen.getByText("15%")
  fireEvent.change(screen.getByLabelText(m.revenue), { target: { value: "0" } })
  screen.getByText(m.positive)
  expect(screen.queryByText("15%")).toBeNull()
  screen.getByText("5%")
  expect(screen.getByText(m.copy).closest("button")?.disabled).toBe(true)
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.operating))
  screen.getByText(m.empty)
})
test.each(["en", "ar", "he"])(
  "copy only available results in %s",
  async (lang) => {
    const writeText = vi.fn()
    vi.stubGlobal("navigator", { clipboard: { writeText } })
    render(<Client lang={lang} messages={m} />)
    fireEvent.click(screen.getByText(m.example))
    fireEvent.change(screen.getByLabelText(m.market), { target: { value: "" } })
    fireEvent.change(screen.getByLabelText(m.revenue), {
      target: { value: "" },
    })
    fireEvent.click(screen.getByText(m.copy))
    await screen.findByText(m.copied)
    const text = writeText.mock.calls[0]![0]
    expect(text).toContain(lang === "en" ? "150 − 30 = 120" : "\u2066")
    expect(text).not.toContain(m.yield)
    expect(text).not.toContain(m.margin)
  }
)
