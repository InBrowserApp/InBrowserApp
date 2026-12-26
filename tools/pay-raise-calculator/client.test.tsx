import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import { calculate, type Mode, type Period, type Field } from "./core/pay"
import m from "./messages/en.json"

const base = {
  current: "60000",
  rate: "5",
  offer: "63000",
  hours: "30",
  weeks: "50",
}
function pay(
  changes: Partial<Record<Field, string>> = {},
  period: Period = "annual",
  mode: Mode = "rate",
  lang = "en"
) {
  return calculate({ ...base, ...changes }, period, mode, lang)
}
test("matches an annual raise and an offer, with monthly equivalents", () => {
  const expected = {
    rate: "5%",
    rows: [
      {
        key: "annual",
        before: "60,000.00",
        after: "63,000.00",
        change: "3,000.00",
      },
      {
        key: "monthly",
        before: "5,000.00",
        after: "5,250.00",
        change: "250.00",
      },
    ],
  }
  expect(pay().result).toEqual(expected)
  expect(pay({ rate: "bad" }, "annual", "offer").result).toEqual(expected)
  expect(
    pay({ current: "5000", hours: "bad" }, "monthly").result?.rows
  ).toEqual(expected.rows.reverse())
})
test("uses paid hours before rounding fractional raises", () => {
  const hourly = pay({ current: "20", offer: "22" }, "hourly", "offer").result
  expect(hourly?.rows.map((r) => r.change)).toEqual([
    "2.00",
    "3,000.00",
    "250.00",
  ])
  expect(hourly?.rate).toBe("10%")
  expect(
    pay({ current: "19.99", rate: "2.5", hours: "37.5", weeks: "50" }, "hourly")
      .result?.rows[1]?.change
  ).toBe("≈ 937.03")
})
test("accepts localized decimals, reductions, no change and zero pay offers", () => {
  expect(
    pay({ current: "１２０", rate: "−12,5" }, "monthly", "rate", "de").result
      ?.rows[0]?.after
  ).toBe("105,00")
  expect(pay({ rate: "-100" }).result?.rows[0]?.after).toBe("0.00")
  expect(pay({ offer: "0" }, "annual", "offer").result?.rate).toBe("-100%")
  expect(pay({ rate: "-0" }).result?.rate).toBe("0%")
  expect(pay({ rate: "๕" }, "annual", "rate", "th").result?.rate).toBe("5%")
})
test("accepts the signed Turkish percentage shown for a lower offer", () => {
  const compare = (rate: string) => pay({ rate }, "annual", "rate", "tr")
  const offer = pay({ offer: "56700" }, "annual", "offer", "tr").result!
  expect(offer.rate).toBe("-%5,5")
  expect(compare(offer.rate).result).toEqual(offer)
  expect(compare("−%5").result?.rate).toBe("-%5")
  expect(compare("+%5").result?.rate).toBe("%5")
  expect(compare("－５％").result?.rate).toBe("-%5")
  for (const rate of ["-%5%", "-%+5", "%%5", "-%100,01"])
    expect(compare(rate).errors.get("rate")).toBe("rateError")
})
test("retains sub-cent changes and exact large amounts", () => {
  expect(pay({ current: "0.01", rate: "1" }).result?.rows[0]?.change).toBe(
    "0.0001"
  )
  expect(
    pay(
      { current: "999999999999999.98", offer: "999999999999999.99" },
      "annual",
      "offer"
    ).result
  ).toMatchObject({
    rate: "≈ 0.000000000000001%",
    rows: [
      { change: "0.01", after: "999,999,999,999,999.99" },
      { change: "≈ 0.00083" },
    ],
  })
})
test("reports independent active errors only and waits for required fields", () => {
  expect(
    pay(
      { current: "0", offer: "-1", hours: "168.01", weeks: "0" },
      "hourly",
      "offer"
    ).errors.size
  ).toBe(4)
  expect(pay({ rate: "-100.01" }).errors.get("rate")).toBe("rateError")
  expect(pay({ rate: "1e3" }).result).toBeUndefined()
  expect(pay({ current: "9".repeat(16) }).errors.get("current")).toBe("tooLong")
  expect(pay({ hours: "" }, "hourly").result).toBeUndefined()
  expect(pay({ weeks: "" }, "hourly").result).toBeUndefined()
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("preserves each mode, hides stale reports and clears the comparison", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const enter = (label: string, value: string) =>
    fireEvent.change(screen.getByRole("textbox", { name: label }), {
      target: { value },
    })
  expect(screen.getByRole("textbox", { name: m.rate })).toHaveProperty(
    "inputMode",
    "text"
  )
  click(m.example)
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining(
      "Monthly\nCurrent: 5,000.00\nNew: 5,250.00\nChange: 250.00"
    )
  )
  await screen.findByText(m.copied)
  fireEvent.click(screen.getByRole("radio", { name: m.offer }))
  expect(screen.getByRole("status").textContent).toBe(m.empty)
  expect(screen.getByRole("textbox", { name: m.offer })).toHaveProperty(
    "inputMode",
    "decimal"
  )
  enter(m.offer, "54000")
  expect(screen.getByText("-10%")).toBeTruthy()
  fireEvent.click(screen.getByRole("radio", { name: m.rate }))
  expect(screen.getByText("5%")).toBeTruthy()
  fireEvent.change(screen.getByLabelText(m.period), {
    target: { value: "hourly" },
  })
  enter(m.hours, "169")
  expect(screen.getByRole("alert").textContent).toBe(m.hoursError)
  expect(screen.queryByRole("status")).toBeNull()
  enter(m.current, "0")
  click(m.clear)
  expect(screen.getByRole("status").textContent).toBe(m.empty)
  expect(document.activeElement).toBe(screen.getByLabelText(m.current))
  fireEvent.change(screen.getByLabelText(m.period), {
    target: { value: "hourly" },
  })
  enter(m.weeks, "48")
  click(m.clear)
  expect(screen.getByRole("button", { name: m.example })).toBeTruthy()
})

test("keeps loss signs attached to numbers in a pasted RTL report", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="he" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.current), {
    target: { value: "100" },
  })
  fireEvent.change(screen.getByRole("textbox", { name: m.rate }), {
    target: { value: "-5" },
  })
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u2066\u200e-5.00\u2069")
  )
})

test("marks rounded amounts and percentages in offers and percentage changes", () => {
  expect(
    pay({ current: "20.10", rate: "−5 %" }, "hourly").result?.rows[0]
  ).toMatchObject({ after: "≈ 19.10", change: "≈ -1.01" })
  expect(pay({ offer: "1" }, "annual", "offer").result?.rate).toBe("≈ -100%")
  expect(pay({ rate: "５％" }).result?.rate).toBe("5%")
  expect(pay({ rate: "%5" }, "annual", "rate", "tr").result?.rate).toBe("%5")
  expect(
    pay({ rate: "٥٪\u061c" }, "annual", "rate", "ar").result?.rows[0]?.after
  ).toBe(
    new Intl.NumberFormat("ar", { minimumFractionDigits: 2 }).format(63000)
  )
  expect(pay({ rate: "5%%" }).result).toBeUndefined()
  expect(pay({ current: "5%" }).result).toBeUndefined()
})
