import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import { calculate, example, blank } from "./earnings"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

test("reconciles net earnings and uses only D&A for known EBIT", () => {
  const net = calculate(example, "net", "en").result!
  expect(net).toEqual({
    ebit: "80 + 12 + 18 = 110",
    equation: "110 + 25 = 135",
    total: "135",
    margin: "15%",
  })
  const direct = calculate(
    { ...example, interest: "bad", net: "9", tax: "7" },
    "ebit",
    "en"
  ).result
  expect(direct).toEqual({ ...net, ebit: "110" })
})
test("handles loss, tax benefit, net interest income and exact decimal addition", () => {
  const v = calculate(
    {
      ...example,
      net: "(20.3)",
      interest: "−0.1",
      tax: "-0.2",
      da: "1.6",
      revenue: "100",
    },
    "net",
    "en"
  ).result
  expect(v?.ebit).toBe("-20.3 − 0.1 − 0.2 = -20.6")
  expect(v?.margin).toBe("-19%")
  expect(
    calculate(
      { ...example, ebit: "（１，２）", da: "1,2", revenue: "-0" },
      "ebit",
      "de"
    ).errors.revenue
  ).toBe("positive")
  expect(
    calculate({ ...example, ebit: "（１，２）", da: "1,2" }, "ebit", "de")
      .result?.total
  ).toBe("0")
  expect(
    calculate(
      { ...example, ebit: "999999999999999", da: "0.00000000000001" },
      "ebit",
      "en"
    ).result?.total
  ).toBe("999,999,999,999,999.00000000000001")
  expect(
    calculate(
      { ...example, ebit: "-0", da: "0.00000001", revenue: "100" },
      "ebit",
      "en"
    ).result?.margin
  ).toBe("1E-8%")
})
test("requires explicit amounts, disallows negative D&A and validates revenue", () => {
  for (const net of ["(-3)", "1,000", "1e4", "9".repeat(16), "x".repeat(49)]) {
    expect(calculate({ ...example, net }, "net", "en").errors.net).toBe(
      "invalid"
    )
  }
  for (const k of ["net", "tax", "da", "interest"])
    expect(
      calculate({ ...example, [k]: "" }, "net", "en").result
    ).toBeUndefined()
  expect(
    calculate({ ...example, da: "(1)", revenue: "-1" }, "net", "en").errors
  ).toEqual({ da: "nonnegative", revenue: "positive" })
  expect(
    calculate({ ...blank, ebit: "0", da: "0" }, "ebit", "en").result?.total
  ).toBe("0")
})
test.each(["en", "ar"])(
  "changes starting point and avoids stale copies in %s",
  async (lang) => {
    const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
    render(<Client lang={lang} messages={m} />)
    const click = (name: string) =>
      fireEvent.click(screen.getByRole("button", { name }))
    const edit = (key: string, value: string) =>
      fireEvent.change(screen.getByLabelText(key), { target: { value } })
    click(m.example)
    click(m.copy)
    await screen.findByText(m.copied)
    expect(write).toHaveBeenCalledWith(expect.stringContaining(m.margin))
    edit(m.revenue, "0")
    screen.getByText(m.positive)
    expect(screen.queryByText(m.margin)).toBeNull()
    expect(
      screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
    ).toBe(true)
    edit(m.revenue, "")
    expect(screen.queryByText(m.margin)).toBeNull()
    edit(m.da, "-1")
    screen.getByText(m.nonnegative)
    expect(
      screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
    ).toBe(true)
    click(m.clear)
    click(m.ebit)
    screen.getByText(m.empty)
    click(m.example)
    expect(screen.queryByLabelText(m.interest)).toBeNull()
    edit(m.ebit, "\u200e-10")
    expect((screen.getByLabelText(m.ebit) as HTMLInputElement).value).toBe(
      "-10"
    )
  }
)

test("keeps unfinished entries when switching the starting point", () => {
  render(<Client lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  for (const [current, other] of [
    [m.net, m.ebit],
    [m.ebit, m.net],
  ] as const) {
    fireEvent.change(screen.getByLabelText(current), {
      target: { value: "123" },
    })
    click(other)
    expect(screen.queryByRole("button", { name: m.example })).toBeNull()
    click(current)
    screen.getByDisplayValue("123")
    click(m.clear)
    click(other)
  }
})
