import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import { calculate } from "./runway"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function run(
  cash: string,
  inflow: string,
  spend: string,
  target = "12",
  lang = "en"
) {
  return calculate({ cash, inflow, spend, target }, lang)
}

test("matches the founder's example and a shorter target", () => {
  expect(run("120000", "10000", "25000").result).toEqual({
    runway: "8",
    burn: 1500000,
    plan: { target: 12, limit: 2000000, difference: -500000 },
  })
  expect(run("120000", "10000", "25000", "6").result?.plan?.difference).toBe(
    500000
  )
})
test("never rounds an unaffordable budget or an incomplete month up", () => {
  expect(run("99.99", "0", "10", "10").result).toMatchObject({
    runway: "9.99",
    plan: { limit: 999, difference: -1 },
  })
  expect(run("0.01", "0", "2").result?.runway).toBe("< 0.01")
  expect(run("999999999999.99", "0", "0.01").result?.runway).toBe(
    "99,999,999,999,999"
  )
})
test("distinguishes depleted cash from stable cash and surplus", () => {
  expect(run("0", "0", "1").result?.runway).toBe("0")
  expect(run("0", "0", "0").result).toMatchObject({
    runway: undefined,
    burn: 0,
    plan: { limit: 0 },
  })
  expect(run("1", "0.30", "0.10").result).toMatchObject({
    runway: undefined,
    burn: -20,
  })
})
test("uses local digits and decimal syntax without guessing groups", () => {
  expect(run("3,50", "0,1", "1,10", "3", "de").result).toMatchObject({
    runway: "3,5",
    plan: { limit: 126 },
  })
  expect(run("١٥", "٥", "١٠", "٣", "ar").result?.plan?.difference).toBe(0)
  expect(run("๓", "๑", "๒", "๓", "th").result?.plan?.limit).toBe(200)
  expect(run("1,200", "-1", "1.001", "1201").errors).toEqual({
    cash: true,
    inflow: true,
    spend: true,
    target: true,
  })
  expect(run("1e3", "", "1000000000000", "0").errors).toEqual({
    cash: true,
    spend: true,
    target: true,
  })
})
test("updates only the target plan, recovers and clears", () => {
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  click(m.example)
  const field = screen.getByLabelText(m.target)
  fireEvent.change(field, { target: { value: "1.5" } })
  expect(screen.getByRole("alert").textContent).toBe(m.targetError)
  expect(screen.getByText("8")).toBeDefined()
  expect(screen.queryByText(m.limit)).toBeNull()
  fireEvent.change(field, { target: { value: "6" } })
  expect(screen.getByText(m.room)).toBeDefined()
  click(m.clear)
  expect(screen.queryByText(m.copy)).toBeNull()
  expect(screen.getByText(m.prompt)).toBeDefined()
})

test("keeps the less-than sign with the amount in right-to-left summaries", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="he" messages={m} />)
  for (const [label, value] of [
    [m.cash, "0.01"],
    [m.inflow, "0"],
    [m.spend, "2"],
  ] as const) {
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  }
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u2066< 0.01\u2069")
  )
})
