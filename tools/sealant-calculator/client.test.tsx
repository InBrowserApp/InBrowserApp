import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { estimate, example, type Field, type Shape } from "./core/sealant"
import Client from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
function calc(
  patch: Partial<Record<Field, string>> = {},
  shape: Shape = "rectangle"
) {
  return estimate(
    { ...example("metric", "en"), ...patch, shape },
    "metric",
    "en"
  )
}
test("computes volume, coverage and packages from the selected cross section", () => {
  expect(calc().result).toEqual({
    order: "2",
    size: "300",
    base: "288",
    total: "316.8",
    coverage: "12.5",
  })
  expect(calc({}, "triangle").result).toMatchObject({
    base: "144",
    total: "158.4",
    order: "1",
    coverage: "25",
  })
  expect(calc({ depth: "bad" }, "round").result).toMatchObject({
    base: "339.292",
    total: "373.221",
    coverage: "10.61",
  })
  expect(calc({ diameter: "" }, "round")).toEqual({ errors: {} })
  expect(calc({ length: "" })).toEqual({ errors: {} })
  expect(calc({ width: "" })).toEqual({ errors: {} })
  expect(
    calc({
      width: "1e3",
      depth: "-1",
      length: "0",
      size: "abcdefghijklm",
      waste: "-1",
    }).errors
  ).toEqual({
    width: "invalid",
    depth: "positive",
    length: "positive",
    size: "invalid",
    waste: "negative",
  })
})
test("keeps exact cartridge boundaries and marks totals that would round across a boundary", () => {
  expect(
    calc({ size: "287.9998", waste: "0.00001", length: "11.99999" }).result
  ).toMatchObject({ order: "1", base: "≤ 287.9998", total: "≤ 287.9998" })
  expect(calc({ size: "316.8" }).result?.order).toBe("1")
  expect(calc({ size: "316.8", length: "12.000000001" }).result).toMatchObject({
    order: "2",
    total: "> 316.8",
  })
  expect(calc({ size: "316.79999999" }).result).toMatchObject({
    order: "2",
    total: "316.8",
  })
  expect(
    calc({ size: "288.0004", waste: "", length: "12.000015" }).result
  ).toMatchObject({ order: "1", total: "288" })
  expect(
    calc({ size: "287.9998", waste: "0", length: "11.99999" }).result
  ).toMatchObject({ order: "1", total: "≤ 287.9998" })
  expect(
    calc({ width: "0.0000000001", depth: "0.001", length: "1" }).result?.base
  ).toBe("0.0000000000001")
})
test("uses US fluid ounces and decimal inches, including locale decimals", () => {
  const plan = example("us", "de")
  expect(estimate(plan, "us", "de").result).toEqual({
    order: "1",
    size: "10,1",
    base: "8,312",
    total: "9,143",
    coverage: "48,606",
  })
  expect(
    estimate(
      { ...plan, width: "０，２５", length: "38,5", size: "8", waste: "0" },
      "us",
      "de"
    ).result?.order
  ).toBe("1")
})
test("switches shapes and units without using stale or hidden fields", () => {
  render(<Client lang="en" messages={m} />)
  const button = (name: string) => screen.getByRole("button", { name })
  const click = (name: string) => fireEvent.click(button(name))
  const depth = screen.getByLabelText(/Depth/)
  fireEvent.change(depth, { target: { value: "" } })
  screen.getByText(m.prompt)
  fireEvent.change(depth, { target: { value: "-1" } })
  expect(button(m.copy)).toHaveProperty("disabled", true)
  click(m.round)
  screen.getByText("373.221 mL")
  expect(button(m.copy)).toHaveProperty("disabled", false)
  click(m.triangle)
  screen.getByText(m.positive)
  click(m.us)
  screen.getByText("1 × 10.1 US fl oz")
  click(m.reset)
  click(m.metric)
  expect(screen.getByLabelText(/Vertical leg/)).toHaveProperty("value", "-1")
  click(m.reset)
  screen.getByText("2 × 300 mL")
  expect(button(m.rectangle).getAttribute("aria-pressed")).toBe("true")
})
test("isolates metric amounts in RTL reports", () => {
  const { container } = render(<Client lang="ar" messages={m} />)
  expect(container.querySelectorAll('dd[dir="ltr"]')).toHaveLength(4)
})
test("displayed coverage fits a single cartridge when re-entered without waste", () => {
  const joint = { depth: "3", waste: "0" }
  const length = calc(joint).result!.coverage
  expect(length).toBe("16.666")
  expect(calc({ ...joint, length }).result?.order).toBe("1")
  expect(calc({ ...joint, length: "16.667" }).result?.order).toBe("2")
})
