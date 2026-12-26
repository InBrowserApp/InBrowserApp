import { renderToString } from "react-dom/server"
import { afterEach, expect, test, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import Client from "./client"
import { calculate, type Inputs } from "./core/position"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const example = { capital: "10000", risk: "1", entry: "50", stop: "47" }
const size = (changes: Partial<Inputs>, lang = "en") =>
  calculate({ ...example, ...changes }, lang)

test("rounds down to both whole-share limits", () => {
  expect(size({}).result).toEqual({
    shares: "33",
    value: "1,650.00",
    loss: "99.00",
    budget: "100.00",
    perShare: "3.00",
  })
  expect(size({ stop: "49.90" })).toMatchObject({
    note: "limited",
    result: { shares: "200", loss: "20.00" },
  })
  expect(size({ stop: "49.5" }).note).toBeUndefined()
  expect(size({ capital: "49", risk: "100" })).toMatchObject({
    note: "none",
    result: { shares: "0" },
  })
  expect(size({ risk: "0.01" }).note).toBe("none")
})
test("preserves exact thresholds and small budgets", () => {
  expect(size({ entry: "1.1", stop: "1", capital: "30" }).result?.shares).toBe(
    "3"
  )
  expect(
    size({ entry: "1.1", stop: "1", capital: "29.9999" }).result?.shares
  ).toBe("2")
  expect(size({ capital: "0.0001", risk: "0.0001" }).result?.budget).toBe(
    "0.0000000001"
  )
  expect(
    size({ capital: "9007199254740993", risk: "100", entry: "1", stop: "0.5" })
      .result?.shares
  ).toBe("9,007,199,254,740,993")
})
test("respects local decimals and validates prices, risk and precision", () => {
  expect(size({ entry: "50,1", stop: "49,9" }, "de").result?.perShare).toBe(
    "0,20"
  )
  expect(size({ stop: "４７" }, "ja").result?.shares).toBe("33")
  expect(size({ risk: "๑" }, "th").result?.shares).toBe("33")
  for (const stop of ["50", "51"])
    expect(size({ stop }).errors.get("stop")).toBe("lower")
  for (const risk of ["0", "100.0001"])
    expect(size({ risk }).errors.get("risk")).toBe("range")
  for (const entry of [
    "0",
    "-1",
    "1e3",
    "12345678901234567",
    "0.12345",
    "1,000",
  ])
    expect(size({ entry }).errors.get("entry")).toBe("invalid")
  for (const key of Object.keys(example))
    expect(size({ [key]: "" }).result).toBeUndefined()
})
test("copies current figures and removes stale results after editing", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  screen.getByText(m.empty)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByRole("status").textContent).toBe(m.shares + " 33")
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining(m.loss + ": 99.00")
  )
  const change = (value: string) =>
    fireEvent.change(screen.getByLabelText(m.stop), { target: { value } })
  change("49.9")
  screen.getByText(m.limited)
  screen.getByText(m.copy)
  fireEvent.change(screen.getByLabelText(m.capital), {
    target: { value: "9999999999999999" },
  })
  screen.getByText("199,999,999,999,999")
  change("50")
  screen.getByText(m.lower)
  expect(screen.queryByText(m.copy)).toBeNull()
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.capital))
})
test("keeps pre-hydration entries and isolates copied numbers for RTL", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  const calculator = <Client lang="he" messages={m} />
  const container = document.body.appendChild(document.createElement("div"))
  container.innerHTML = renderToString(calculator)
  for (const field of container.querySelectorAll("input"))
    field.value = example[field.name as keyof Inputs]
  render(calculator, { container, hydrate: true })
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u206633\u2069")
  )
})
