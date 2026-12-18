import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Client from "./client"
import { calculate } from "./core/irr"
import m from "./messages/en.json"
afterEach(cleanup)
const run = (cost: string, flows: string, lang = "en") =>
  calculate({ cost, flows }, lang)

test("solves conventional cash flows including earlier costs and zero payments", () => {
  expect(run("1000", "300\n400\n528").result).toEqual({
    irr: "10%",
    net: "228.00",
    periods: "3",
  })
  expect(run("100", "0\n121\n").result?.irr).toBe("10%")
  expect(run("100", "−10\n132").result?.irr).toBe("10%")
  expect(run("100", "90").result?.irr).toBe("-10%")
  expect(run("100", "100\n0").result?.irr).toBe("0%")
  expect(run("100,00", "100,25", "de").result?.irr).toBe("0,25 %")
  expect(run("100", "0\n".repeat(359) + "200").result?.irr).toBe("0.1927%")
})
test("rounds exact ties away from zero and preserves tiny return signs", () => {
  expect(run("20000", "20000.01").result?.irr).toBe("0.0001%")
  expect(run("20000", "19999.99").result?.irr).toBe("-0.0001%")
  expect(run("30000", "30000.01").result?.irr).toBe("0% < IRR < 0.0001%")
  expect(run("30000", "29999.99").result?.irr).toBe("-0.0001% < IRR < 0%")
  expect(run("30000", "0.01").result?.irr).toBe("-100% < IRR < -99.9999%")
  expect(run("0.01", "999999999999.99").result?.irr).toBe(
    "9,999,999,999,999,800%"
  )
})
test("rejects additional sign changes, missing payments and invalid amounts", () => {
  expect(run("100", "230\n-132").errors.flows).toBe("multiple")
  expect(run("100", "-10\n0").errors.flows).toBe("missing")
  for (const cost of [
    "-100",
    "0",
    "1.123",
    "1e2",
    "1,000",
    "1".repeat(33),
    "1000000000000",
    "0000000000001",
  ])
    expect(run(cost, "100").errors.cost).toBe(true)
  for (const flows of ["0\n".repeat(361), "1".repeat(12001)])
    expect(run("1", flows).errors.flows).toBe("limit")
  expect(run("1", "100\n\n200").errors.flows).toBe(2)
})
test("clears stale output on error and restores the example", () => {
  render(<Client lang="en" messages={m} />)
  const edit = (k: string, value: string) =>
    fireEvent.change(screen.getByLabelText(k), { target: { value } })
  screen.getByText("10%")
  edit(m.cost, "0")
  screen.getByText(m.costError)
  expect(screen.queryByText("10%")).toBeNull()
  edit(m.flows, "1\nABC")
  screen.getByText(m.lineError.replace("{line}", "2"))
  edit(m.flows, "230\n-132")
  screen.getByText(m.multiple)
  fireEvent.click(screen.getByText(m.clear))
  screen.getByText(m.empty)
  expect(document.activeElement).toBe(screen.getByLabelText(m.cost))
  fireEvent.click(screen.getByText(m.example))
  screen.getByText("228.00")
  edit(m.cost, "30000")
  edit(m.flows, "30000.01")
  screen.getByText("0% < IRR < 0.0001%")
})
