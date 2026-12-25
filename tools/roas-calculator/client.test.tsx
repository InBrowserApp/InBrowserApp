import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Calculator from "./client"
import { calculate } from "./roas"
import m from "./messages/en.json"
afterEach(cleanup)
function run(revenue: string, spend: string, margin = "", lang = "en") {
  return calculate({ revenue, spend, margin }, lang)
}
test("calculates the campaign multiple, percentage and break-even figures", () => {
  expect(run("4000", "1000", "40").result).toEqual({
    multiple: "4×",
    percent: "400%",
    details: { threshold: "2.5×", required: "2,500", remaining: "600" },
  })
})
test("distinguishes zero revenue from missing or zero spend", () => {
  expect(run("0", "123", "100").result).toMatchObject({
    multiple: "0×",
    percent: "0%",
    details: { remaining: "-123" },
  })
  expect(run("5", "")).toEqual({ errors: {} })
  expect(run("-5", "0", "101")).toEqual({
    errors: { revenue: true, spend: true, margin: true },
  })
  expect(run("5", "10", "0").result).toMatchObject({
    multiple: "0.5×",
    details: null,
  })
})
test("uses the original margin for the contribution even when ROAS rounds up", () => {
  const { result } = run("2499.99", "1000", "40")
  expect(result?.multiple).toBe("≈ 2.5×")
  expect(result?.details?.remaining).toBe("-0.004")
  expect(run("2500", "1000", "40").result?.details?.remaining).toBe("0")
  expect(run("0.01", "1000000").result?.multiple).toBe("0.00000001×")
})
test("accepts localized decimals and handles repeating ratios", () => {
  expect(run("10,5", "3", "12,5", "de").result).toMatchObject({
    multiple: "3,5×",
    details: { required: "24" },
  })
  expect(run("١", "٣", "", "ar").errors).toEqual({})
  expect(run("1", "3").result).toEqual({
    multiple: "≈ 0.333×",
    percent: "≈ 33.33%",
    details: null,
  })
})
test("keeps ROAS visible while a margin is corrected and clears stale outputs", () => {
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  click(m.example)
  const margin = screen.getByLabelText(/Contribution margin/)
  fireEvent.change(margin, { target: { value: "-10" } })
  expect(screen.getByRole("alert").textContent).toBe(m.marginError)
  expect(screen.getByText("4×")).toBeDefined()
  expect(screen.queryByText("600")).toBeNull()
  fireEvent.change(margin, { target: { value: "25" } })
  expect(screen.getByText("0")).toBeDefined()
  click(m.clear)
  expect(screen.queryByText(m.copy)).toBeNull()
  expect(screen.getByText(m.prompt)).toBeDefined()
})
test("accepts both Thai and Western numerals on the Thai page", () => {
  const thai = run("๔๐๐๐", "๑๐๐๐", "๔๐", "th")
  expect(thai.result?.details?.remaining).toBe("600")
  expect(thai).toEqual(run("4000", "1000", "40", "th"))
})
