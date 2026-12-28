import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import Client from "./client"
import { calculate, example } from "./core/coverage"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("interest coverage and target EBIT use the same reporting period", () => {
  expect(calculate(example, "en").result).toMatchObject({
    ratio: "5×",
    required: "90,000",
    surplus: "60,000",
  })
  expect(calculate({ ...example, ebit: "-15000" }, "en").result).toMatchObject({
    ratio: "-0.5×",
    shortfall: "105,000",
  })
  expect(
    calculate({ ebit: "0,3", interest: "0,1", target: "3" }, "de").result?.met
  ).toBe(true)
  expect(
    calculate({ ...example, ebit: "-0", target: "" }, "en").result?.ratio
  ).toBe("0×")
  expect(
    calculate({ ebit: "１", interest: "100000", target: "" }, "en").result
      ?.ratio
  ).toBe("1E-5×")
})

test("distinguishes zero expense, a negative expense, and missing inputs", () => {
  expect(calculate({ ...example, interest: "0" }, "en").errors.interest).toBe(
    "zero"
  )
  expect(calculate({ ...example, interest: "−1" }, "en").errors.interest).toBe(
    "positive"
  )
  expect(calculate({ ...example, ebit: "" }, "en").result).toBeUndefined()
  for (const ebit of ["x", "1e2", "9".repeat(16), "1".repeat(49)])
    expect(calculate({ ...example, ebit }, "en").errors.ebit).toBe("invalid")
})

test.each(["en", "he"])(
  "clear, restore and copy the current calculation in %s",
  async (lang) => {
    const writeText = vi.fn()
    vi.stubGlobal("navigator", { clipboard: { writeText } })
    render(<Client lang={lang} messages={m} />)
    const edit = (label: string, value: string) =>
      fireEvent.change(screen.getByLabelText(label), { target: { value } })
    screen.getByText("5×")
    fireEvent.click(screen.getByText(m.clear))
    screen.getByText(m.empty)
    fireEvent.click(screen.getByText(m.example))
    edit(m.interest, "0")
    screen.getByText(m.zero)
    edit(m.interest, "50000")
    screen.getByText(m.met)
    edit(m.target, "0")
    screen.getByText(m.positive)
    expect(screen.getByText(m.copy).closest("button")?.disabled).toBe(true)
    edit(m.target, "")
    fireEvent.click(screen.getByText(m.copy))
    await screen.findByText(m.copied)
    expect(writeText.mock.calls[0]![0]).toContain("3×")
    expect(writeText.mock.calls[0]![0]).not.toContain(m.required)
  }
)

test("rounding respects full coverage and the entered target", () => {
  function ratio(ebit: string, target = "", interest = "100000") {
    return calculate({ ebit, interest, target }, "en").result!.ratio
  }
  expect(ratio("99999")).toBe("<1×")
  expect(ratio("100001")).toBe(">1×")
  expect(ratio("89999", "3", "30000")).toBe("<3×")
  expect(ratio("90001", "3", "30000")).toBe(">3×")
  expect(ratio("250001", "2.50001")).toBe("2.50001×")
  expect(ratio("250002", "2.50001")).toBe(">2.50001×")
  expect(ratio("0.123456", "0.0000012346")).toBe("<0.0000012346×")
})
