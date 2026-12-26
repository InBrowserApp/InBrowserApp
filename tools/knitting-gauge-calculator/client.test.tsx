import { afterEach, test, expect } from "vitest"
import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { calculate, sample } from "./core/gauge"
import messages from "./messages/en.json"
import Client from "./client"
afterEach(cleanup)

test("rounds directly to the nearest repeat and estimates dimensions from whole counts", () => {
  expect(calculate(sample, "en")).toEqual({
    errors: {},
    across: { total: "94", size: "52.22" },
    down: { total: "180", size: "75.00" },
  })
  expect(calculate({ ...sample, repeat: "4" }, "en").across).toEqual({
    total: "92",
    size: "51.11",
  })
  expect(
    calculate(
      { ...sample, stitches: "18.8", goalWidth: "50", repeat: "4" },
      "en"
    ).across?.total
  ).toBe("96")
  expect(
    calculate(
      { ...sample, goalWidth: "0.1", goalHeight: "0.1", repeat: "4" },
      "en"
    )
  ).toMatchObject({ across: { total: "4" }, down: { total: "1" } })
})
test("supports partial stitches and localized swatch readings", () => {
  for (const [lang, stitches] of [
    ["de", "１８，５"],
    ["ar", "١٨٫٥"],
    ["ar", "١٨.٥"],
    ["th", "๑๘.๕"],
  ] as const) {
    expect(
      calculate({ ...sample, stitches, goalWidth: "10" }, lang).across?.total
    ).toBe("19")
  }
})
test("rejects invalid measurements and isolates errors to one direction", () => {
  for (const width of ["-1", "0", "1e3", "1/4", "1".repeat(25)]) {
    expect(calculate({ ...sample, width }, "en")).toMatchObject({
      errors: { width: "positive" },
      across: undefined,
      down: { total: "180" },
    })
  }
  expect(calculate({ ...sample, goalHeight: "" }, "en").down).toBeUndefined()
})
test("updates live and clears and restores both dimensions", () => {
  render(<Client lang="en" messages={messages} />)
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  change(messages.repeat, "2.5")
  screen.getByText(messages.whole)
  expect(screen.queryByText("94")).toBeNull()
  screen.getByText("180")
  change(messages.repeat, "4")
  screen.getByText("92")
  change(messages.repeat, "")
  change(messages.width, "0.001")
  change(messages.goalWidth, "0.001")
  screen.getByText("< 0.01")
  fireEvent.click(screen.getByText(messages.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(messages.stitches))
  expect(screen.queryByText("180")).toBeNull()
  change(messages.stitches, "18")
  change(messages.width, "4")
  change(messages.goalWidth, "20")
  screen.getByText("90")
  expect(screen.queryByText("180")).toBeNull()
  fireEvent.click(screen.getByText(messages.clear))
  fireEvent.click(screen.getByText(messages.example))
  screen.getByText("94")
})
