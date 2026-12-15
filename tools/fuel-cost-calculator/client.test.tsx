import { renderToString } from "react-dom/server"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import FuelCostCalculator from "./client"
import m from "./messages/en.json"
import he from "./messages/he.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function change(name: string, value: string) {
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
}

function enterUsTrip() {
  change(m.distance, "240")
  change(m.distanceUnit, "mi")
  change(m.economy, "30")
  change(m.economyUnit, "mpg (US)")
  change(m.price, "3.50")
  change(m.priceUnit, "US gal")
}

const estimate = () =>
  screen.getByRole("status", { name: m.estimate }).textContent
const copy = () => screen.getByRole("button", { name: m.copy })

test("copies an updated return trip breakdown with the selected distance and pump units", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<FuelCostCalculator lang="en" messages={m} />)
  expect(estimate()).toBe("36.00")
  enterUsTrip()
  expect(estimate()).toBe("28.00")
  fireEvent.click(screen.getByRole("checkbox", { name: m.roundTrip }))
  expect(estimate()).toBe("56.00")
  fireEvent.click(copy())
  expect(await screen.findByRole("button", { name: m.copied })).toBeTruthy()
  expect(writeText).toHaveBeenCalledWith(
    "Estimated fuel cost: 56.00\nTotal distance: 480 mi\nFuel needed: 16 US gal\nCost per mi: 0.1167"
  )
  change(m.priceUnit, "L")
  expect(estimate()).toBe("211.98")
  expect(copy()).toHaveProperty("disabled", false)
})

test("clears stale results during edits and explains nonempty invalid values", () => {
  render(<FuelCostCalculator lang="en" messages={m} />)
  change(m.distance, "")
  expect(screen.queryByText(m.error)).toBeNull()
  expect(estimate()).toBe("—")
  expect(screen.queryByText("22.5 L")).toBeNull()
  expect(copy()).toHaveProperty("disabled", true)
  change(m.distance, "300")
  change(m.economy, "0")
  expect(
    screen.getByLabelText(m.economy).getAttribute("aria-describedby")
  ).toBe(screen.getByText(m.error).id)
  change(m.price, "-1")
  expect(screen.getByText(m.priceError)).toBeTruthy()
  change(m.price, "0")
  expect(estimate()).toBe("—")
  change(m.economy, "7.5")
  expect(estimate()).toBe("0.00")
  expect(screen.getByText("22.5 L")).toBeTruthy()
})

test("localizes the example and accepts decimal commas", () => {
  render(<FuelCostCalculator lang="fr" messages={m} />)
  expect(screen.getByLabelText(m.price)).toHaveProperty("value", "1,60")
  change(m.economy, "5,5")
  expect(estimate()).toBe("26,40")
})

test("uses edits made before the calculator loads, including unit changes", () => {
  const calculator = <FuelCostCalculator lang="en" messages={m} />
  const container = document.body.appendChild(document.createElement("div"))
  container.innerHTML = renderToString(calculator)
  enterUsTrip()
  render(calculator, { container, hydrate: true })
  expect(estimate()).toBe("28.00")
  fireEvent.click(screen.getByRole("checkbox"))
  expect(estimate()).toBe("56.00")
})

test("keeps numbers and units together in a right-to-left clipboard", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<FuelCostCalculator lang="he" messages={he} />)
  fireEvent.click(screen.getByRole("button", { name: he.copy }))
  expect(await screen.findByRole("button", { name: he.copied })).toBeTruthy()
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining(he.fuel + ": \u206622.5 L\u2069")
  )
})
