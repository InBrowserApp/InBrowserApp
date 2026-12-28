import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import Client from "./client"
import { calculate, example } from "./core/value"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("reconciles the common market cap with consolidated EBITDA", () => {
  expect(calculate(example, "en").result).toEqual({
    ev: "1,000",
    net: "150",
    ratio: "8×",
    notes: [],
  })
  expect(
    calculate({ ...example, preferred: "", minority: "", ebitda: "" }, "en")
      .result
  ).toEqual({ ev: "950", net: "150", ratio: undefined, notes: [] })
})
test("keeps net cash and a negative EV, with context for the multiple", () => {
  expect(calculate({ ...example, cash: "1600" }, "en").result).toEqual({
    ev: "-500",
    net: "-1,350",
    ratio: "-4×",
    notes: ["negative"],
  })
})
test("handles localized cancellation, tiny amounts and high precision", () => {
  const x = {
    ...example,
    market: "０，１",
    debt: "0,2",
    cash: "0,3",
    preferred: "",
    minority: "",
  }
  expect(calculate(x, "de").result?.ev).toBe("0")
  expect(calculate({ ...x, preferred: "0,000001" }, "de").result?.ev).toBe(
    "1E-6"
  )
  expect(
    calculate({ ...example, market: "999999999999999" }, "en").result?.ev
  ).toBe("1,000,000,000,000,199")
})
test("validates every supplied amount", () => {
  for (const minority of ["1e2", "1".repeat(16), "1".repeat(49), "NaN"])
    expect(calculate({ ...example, minority }, "en").errors.minority).toBe(
      "invalid"
    )
  for (const key of ["debt", "cash", "preferred", "market"])
    expect(calculate({ ...example, [key]: "-1" }, "en").result).toBeUndefined()
})
test.each(["en", "he"])(
  "handles blank and non-positive EBITDA, copy and reset in %s",
  async (lang) => {
    const writeText = vi.fn()
    vi.stubGlobal("navigator", { clipboard: { writeText } })
    render(<Client lang={lang} messages={m} />)
    const edit = (label: string, value: string) =>
      fireEvent.change(screen.getByLabelText(label), { target: { value } })
    const click = (name: string) =>
      fireEvent.click(screen.getByRole("button", { name }))
    screen.getByText(m.empty)
    edit(m.market, "800")
    edit(m.debt, "250")
    edit(m.cash, "100")
    screen.getByText("950")
    screen.getByText("150")
    expect(screen.queryByText(m.ratio)).toBeNull()
    click(m.clear)
    click(m.example)
    screen.getByText("8×")
    edit(m.ebitda, "0")
    screen.getByText(m.zero)
    edit(m.ebitda, "−5")
    screen.getByText(m.loss)
    click(m.copy)
    await screen.findByText(m.copied)
    expect(writeText.mock.calls[0]![0]).toContain(m.loss)
    edit(m.ebitda, "invalid")
    screen.getByText(m.invalid)
    expect(
      screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
    ).toBe(true)
    edit(m.ebitda, "")
    edit(m.cash, "-1")
    screen.getByText(m.nonnegative)
    click(m.clear)
    expect(document.activeElement).toBe(screen.getByLabelText(m.market))
    screen.getByText(m.empty)
    click(m.example)
    screen.getByText("8×")
  }
)

test("does not drop small cash adjustments from a large valuation", () => {
  expect(
    calculate(
      {
        ...example,
        market: "999999999999999",
        debt: "0",
        cash: "0.0001",
        preferred: "",
        minority: "",
      },
      "en"
    ).result?.ev
  ).toBe("999,999,999,999,998.9999")
})
