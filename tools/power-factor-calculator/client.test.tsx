import { afterEach, expect, test } from "vitest"
import { render, fireEvent, screen, cleanup } from "@testing-library/react"
import Client from "./client"
import m from "./messages/en.json"
import { calculate } from "./core/power"
const values = { active: "80", apparent: "100", factor: "0.8", target: "0.95" }
afterEach(cleanup)
test("computes the same power triangle and compensation from either known value", () => {
  for (const known of ["apparent", "factor"] as const) {
    const { current, plan } = calculate(values, known, "en")
    expect(current?.factor.toString()).toBe("0.8")
    expect(current?.reactive.toString()).toBe("60")
    expect(plan?.correction.toFixed(3)).toBe("33.705")
    expect(plan?.after.toFixed(3)).toBe("84.211")
  }
})
test("supports local fractions, unity and lower targets without adding reactive load", () => {
  for (const [lang, factor] of [
    ["th", "๐.๘"],
    ["ar", "٠.٨"],
    ["fr", "０，８"],
    ["de", "0.8"],
  ] as const) {
    const { plan } = calculate(
      { ...values, factor, target: "1" },
      "factor",
      lang
    )
    expect(plan?.correction.toString()).toBe("60")
  }
  const { plan } = calculate({ ...values, target: "0.7" }, "apparent", "en")
  expect(plan?.met).toBe(true)
  expect(plan?.after.toString()).toBe("100")
  expect(plan?.correction.isZero()).toBe(true)
})
test("invalid or missing targets leave the current power triangle intact", () => {
  for (const target of ["", "0", "1.01", "1e2", "9".repeat(25)]) {
    const result = calculate({ ...values, target }, "factor", "en")
    expect(result.plan).toBeUndefined()
    expect(result.current?.factor.toString()).toBe("0.8")
    expect(result.errors.target).toBe(target ? "factorError" : undefined)
  }
  expect(
    calculate({ ...values, active: "0" }, "apparent", "en").errors.active
  ).toBe("powerError")
  expect(
    calculate({ ...values, apparent: "79" }, "apparent", "en").errors.apparent
  ).toBe("order")
  expect(
    calculate({ ...values, factor: "" }, "factor", "en").current
  ).toBeUndefined()
})
test("switches inputs, preserves drafts, and clears stale results", () => {
  render(<Client messages={m} lang="en" />)
  const click = (name: string) => fireEvent.click(screen.getByText(name))
  const edit = (n: number, value: string) =>
    fireEvent.change(screen.getAllByRole("textbox")[n]!, { target: { value } })
  screen.getByText("33.705 kvar")
  edit(1, "79")
  screen.getByText(m.order)
  expect(screen.queryByText("33.705 kvar")).toBeNull()
  click("PF")
  edit(1, "1")
  screen.getByText(m.met)
  edit(1, "0.9999999")
  screen.getByText("< 1")
  edit(1, "0.0000001")
  screen.getByText("< 0.000001")
  edit(2, "")
  expect(screen.queryByText(m.after)).toBeNull()
  click("kVA")
  screen.getByText(m.order)
  click(m.clear)
  expect(document.activeElement).toBe(screen.getAllByRole("textbox")[0])
  click(m.example)
  screen.getByText("33.705 kvar")
})

test("distinguishes a small shortfall from a met target", () => {
  render(<Client lang="en" messages={m} />)
  const [active, , target] = screen.getAllByRole("textbox")
  const load = (value: string) =>
    fireEvent.change(active!, { target: { value } })
  load("94.99")
  screen.getByText("0.9499")
  screen.getByText("0.034 kvar")
  load("94.99999")
  screen.getByText("< 0.95")
  screen.getByText("< 0.001 kvar")
  load("95")
  screen.getByText("0.95")
  screen.getByText(m.met)
  fireEvent.change(target!, { target: { value: "0.9499999" } })
  load("94.99999")
  screen.getByText("0.9499999")
  screen.getByText(m.met)
})
