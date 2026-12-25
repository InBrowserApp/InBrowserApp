import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Calculator from "./client"
import { calculate, sizes } from "./plates"
import m from "./messages/en.json"
afterEach(cleanup)
function run(target: string, bar = "20", plates = sizes.kg, lang = "en") {
  return calculate({ target, bar, plates }, lang)
}
test("matches metric and imperial loading examples", () => {
  expect(run("102.5").plans).toEqual([
    {
      label: "exact",
      total: 102.5,
      side: 41.25,
      items: [
        { weight: 20, count: 2 },
        { weight: 1.25, count: 1 },
      ],
    },
  ])
  expect(run("225", "45", sizes.lb).plans[0]?.items).toEqual([
    { weight: 45, count: 2 },
  ])
})
test("finds the minimum even if taking the heaviest plate fails", () => {
  expect(run("100", "20", [25, 20]).plans[0]?.items).toEqual([
    { weight: 20, count: 2 },
  ])
  expect(run("100", "20", [25, 20, 5]).plans[0]?.items).toEqual([
    { weight: 20, count: 2 },
  ])
})
test("returns both actual neighbours across gaps and fractional bar weights", () => {
  expect(run("96").plans.map((p) => p.total)).toEqual([95, 97.5])
  expect(run("95", "20", [25, 20]).plans.map((p) => p.total)).toEqual([70, 100])
  expect(
    run("40,49", "15,5", sizes.kg, "de").plans.map((p) => p.total)
  ).toEqual([38, 40.5])
  expect(run("๖๐", "๒๐", sizes.kg, "th").plans[0]?.total).toBe(60)
})
test("handles empty racks, unloaded bars and invalid totals", () => {
  expect(run("20", "20", []).plans[0]?.items).toEqual([])
  expect(run("30", "20", []).plans).toEqual([])
  expect(run("10").errors.target).toBe("below")
  expect(run("20.001", "0").errors).toEqual({
    target: "invalid",
    bar: "invalid",
  })
  expect(run("").plans).toEqual([])
})
test("keeps separate equipment selections and resets only the active set", () => {
  render(<Calculator lang="en" messages={m} />)
  const button = (name: string) => screen.getByRole("button", { name })
  const click = (name: string) => fireEvent.click(button(name))
  click("1.25")
  expect(screen.getByText(m.nearby)).toBeDefined()
  click("lb")
  expect(screen.getByText("225 lb")).toBeDefined()
  click("kg")
  expect(button("1.25").getAttribute("aria-pressed")).toBe("false")
  click(m.reset)
  expect(screen.getByText("41.25 kg")).toBeDefined()
})
test("clears pasted direction controls from the bar weight", () => {
  render(<Calculator lang="en" messages={m} />)
  const input = screen.getByLabelText(/Bar weight/) as HTMLInputElement
  fireEvent.change(input, { target: { value: "\u202e20" } })
  expect(input.value).toBe("20")
})
