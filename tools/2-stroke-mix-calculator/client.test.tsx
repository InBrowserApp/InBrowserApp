import { afterEach, expect, test, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import Client from "./client"
import { calculate, example, type Mix } from "./core/mix"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const mix = (patch: Partial<Mix> = {}, lang = "en") =>
  calculate({ ...example, ...patch }, lang)
test("distinguishes gasoline from final volume", () => {
  expect(mix().result).toMatchObject({
    oil: "100 mL",
    gas: "5 L",
    total: "5.1 L",
    ratio: "50:1",
  })
  expect(mix({ known: "total" }).result).toMatchObject({
    oil: "98.0392 mL",
    gas: "4.90196 L",
    total: "5 L",
  })
  expect(mix({ amount: "0.000001", ratio: "100" }).result?.oil).toBe("1E-5 mL")
})
test("uses the correct fluid ounces for each gallon", () => {
  expect(mix({ amount: "1", unit: "US gal" }).result).toMatchObject({
    oil: "75.7082 mL",
    us: "2.56 US fl oz",
  })
  expect(mix({ amount: "1", unit: "imp gal" }).result).toMatchObject({
    oil: "90.9218 mL",
    imperial: "3.2 imp fl oz",
  })
})
test("reads localized gasoline amounts and custom ratios", () => {
  for (const [lang, amount, ratio] of [
    ["de", "2,5", "62,5"],
    ["ar", "٢٫٥", "٦٢٫٥"],
    ["th", "๒.๕", "๖๒.๕"],
    ["hi", "२.५", "६२.५"],
  ] as const)
    expect(mix({ amount, ratio }, lang).result?.oil).toBe(
      (40).toLocaleString(lang) + " mL"
    )
})
test("rejects zero, grouping, excessive digits and unsupported syntax", () => {
  for (const ratio of [
    "0",
    "-5",
    "50:1",
    "1e3",
    "1234567890123",
    "123456789012345",
    "1,000",
  ])
    expect(mix({ ratio }).invalid.ratio).toBe(true)
  expect(mix({ ratio: "" }).result).toBeUndefined()
})
function fill(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
}
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}
test("changes the reference volume, ratio and unit and restores the example", () => {
  render(<Client lang="en" messages={m} />)
  click("40:1")
  screen.getByText("125 mL")
  fill(m.known, "total")
  fill(m.amount, "4.1")
  screen.getByText("100 mL")
  fill(m.unit, "US gal")
  screen.getByText("12.8 US fl oz")
  fill(m.ratio, "0")
  fill(m.amount, "-1")
  screen.getByRole("alert")
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
  click(m.clear)
  screen.getByText(m.empty)
  expect(document.activeElement).toBe(screen.getByLabelText(m.amount))
  click(m.example)
  screen.getByText("5.1 L")
})
test("copies the amount with its unit and ratio in RTL text", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="he" messages={m} />)
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u206650:1\u2069")
  )
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("100 mL"))
})

test("describes the selected volume and ratio suffix and treats whitespace as empty", () => {
  render(<Client lang="en" messages={m} />)
  fill(m.known, "total")
  fill(m.unit, "imp gal")
  screen.getByRole("textbox", {
    name: m.amount,
    description: "Total mixture imp gal",
  })
  fill(m.ratio, "0")
  screen.getByRole("textbox", {
    name: m.ratio,
    description: ": 1 " + m.invalid,
  })
  fill(m.ratio, " ")
  fill(m.amount, " ")
  click(m.example)
  screen.getByText("5.1 L")
})
