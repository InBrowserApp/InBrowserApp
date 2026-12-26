import { renderToString } from "react-dom/server"
import { afterEach, expect, test, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import Client from "./client"
import { calculate, type Inputs } from "./core/roi"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function roi(changes: Partial<Inputs>, lang = "en") {
  return calculate(
    { initial: "10000", final: "11000", costs: "", income: "", ...changes },
    lang
  ).result
}
test("includes fees in the capital at risk and income in proceeds", () => {
  expect(roi({ costs: "200", income: "500" })).toEqual({
    roi: "≈ 12.75%",
    profit: "1,300.00",
    totalCost: "10,200.00",
    totalValue: "11,500.00",
    breakEven: "9,700.00",
  })
  expect(roi({ costs: "200", income: "500", final: "9700" })?.roi).toBe("0%")
  expect(roi({ final: "0" })).toMatchObject({
    roi: "-100%",
    profit: "-10,000.00",
  })
  expect(roi({ income: "12000", final: "0" })).toMatchObject({
    roi: "20%",
    breakEven: "0.00",
  })
})
test("resolves cents and small positive and negative returns", () => {
  expect(roi({ initial: "0.10", costs: "0.20", final: "0.30" })?.roi).toBe("0%")
  expect(roi({ final: "10000.01" })?.roi).toBe("0.0001%")
  expect(roi({ final: "9999.99" })?.roi).toBe("-0.0001%")
  expect(
    roi({ initial: "9007199254740993.24", final: "9007199254740993.25" })
  ).toMatchObject({ profit: "0.01", totalCost: "9,007,199,254,740,993.24" })
})
test("keeps small gains and losses precise below a tenth of a percent", () => {
  expect(roi({ initial: "200", final: "200.01" })?.roi).toBe("0.005%")
  expect(roi({ initial: "200", final: "199.99" })?.roi).toBe("-0.005%")
  expect(roi({ initial: "150", final: "150.01" })?.roi).toBe("≈ 0.0067%")
  expect(roi({ initial: "100", final: "100.01" })?.roi).toBe("0.01%")
  expect(roi({ final: "10001.25" })?.roi).toBe("≈ 0.013%")
  expect(roi({ final: "10010" })?.roi).toBe("0.1%")
})
test("uses locale-specific amounts and rejects ambiguous or incomplete entries", () => {
  expect(roi({ initial: "20,50", final: "41" }, "de")?.profit).toBe("20,50")
  expect(roi({ initial: "２０．５０", final: "41" }, "ja")?.roi).toBe("100%")
  expect(roi({ initial: "๒๐", final: "๓๐" }, "th")?.roi).toBe("50%")
  for (const initial of ["", "0", "-2", "10,000", "0.005", "1e3", "oops"])
    expect(roi({ initial })).toBeUndefined()
  expect(roi({ final: "" })).toBeUndefined()
  expect(roi({ income: "-0.10" })).toBeUndefined()
  expect(roi({ costs: "3.015" })).toBeUndefined()
})
test("copies all displayed results, updates immediately and clears stale values", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  screen.getByText(m.empty)
  fireEvent.click(screen.getByText(m.example))
  screen.getByText("≈ 12.75%")
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Minimum final value to break even: 9,700.00")
  )
  fireEvent.change(screen.getByLabelText(m.final), {
    target: { value: "9700" },
  })
  screen.getByText("0%")
  screen.getByText(m.copy)
  fireEvent.change(screen.getByLabelText(m.initial), { target: { value: "0" } })
  screen.getByText(m.positive)
  expect(screen.queryByText(m.copy)).toBeNull()
  fireEvent.change(screen.getByLabelText(m.final), { target: { value: "-1" } })
  screen.getByText(m.invalid)
  const first = screen.getByLabelText(m.initial)
  fireEvent.change(first, { target: { value: "9".repeat(31) } })
  screen.getByText(m.tooLong)
  fireEvent.change(first, { target: { value: "9".repeat(30) } })
  expect(screen.queryByText(m.tooLong)).toBeNull()
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(first)
  screen.getByText(m.empty)
})
test("calculates with amounts entered before hydration", () => {
  const calculator = <Client lang="en" messages={m} />
  const container = document.body.appendChild(document.createElement("div"))
  container.innerHTML = renderToString(calculator)
  fireEvent.change(screen.getByLabelText(m.initial), {
    target: { value: "125" },
  })
  fireEvent.change(screen.getByLabelText(m.final), { target: { value: "150" } })
  render(calculator, { container, hydrate: true })
  screen.getByText("20%")
  fireEvent.change(screen.getByLabelText(m.final), { target: { value: "175" } })
  screen.getByText("40%")
})

test.each(["ar", "he"])(
  "keeps the approximation sign and losses with copied values in %s",
  (lang) => {
    const writeText = vi.fn()
    vi.stubGlobal("navigator", { clipboard: { writeText } })
    render(<Client lang={lang} messages={m} />)
    fireEvent.click(screen.getByText(m.example))
    fireEvent.click(screen.getByText(m.copy))
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining("\u2066≈ "))
    fireEvent.change(screen.getByLabelText(m.final), { target: { value: "0" } })
    fireEvent.click(screen.getByText(m.copy))
    const loss = (-9700).toLocaleString(lang, { minimumFractionDigits: 2 })
    expect(writeText).toHaveBeenLastCalledWith(
      expect.stringContaining("\u2066" + loss + "\u2069")
    )
  }
)
