import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Client from "./client"
import { calculate, type Settings } from "./core/air"
import m from "./messages/en.json"

afterEach(cleanup)
const values = {
  length: "5",
  width: "4",
  height: "2.5",
  volume: "1000",
  flow: "100",
  target: "6",
}
const imperial: Settings = {
  unit: "ft",
  room: "volume",
  solve: "ach",
  flowUnit: "CFM",
}
test("converts 100 CFM in 1000 cubic feet in both directions", () => {
  const expected = {
    volume: "1000 ft³",
    flow: "169.90108",
    cfm: "100",
    liters: "47.1947443",
    ach: "6",
  }
  expect(calculate(values, imperial, "en").result).toEqual(expected)
  expect(
    calculate({ ...values, flow: "" }, { ...imperial, solve: "flow" }, "en")
      .result
  ).toEqual(expected)
})
test("reads localized dimensions and converts liters per second", () => {
  const options: Settings = {
    ...imperial,
    room: "dimensions",
    unit: "m",
    flowUnit: "L/s",
  }
  for (const [lang, height] of [
    ["de", "2,5"],
    ["th", "๒.๕"],
    ["ja", "２．５"],
  ] as const) {
    expect(calculate({ ...values, height }, options, lang).result?.flow).toBe(
      "360"
    )
  }
  expect(calculate(values, options, "en").result?.ach).toBe("7.2")
})
test("respects zero rates and rejects bad volumes and malformed numbers", () => {
  expect(
    calculate({ ...values, flow: "0.0000001" }, imperial, "en").result?.ach
  ).toBe("6E-9")
  expect(calculate({ ...values, flow: "0" }, imperial, "en").result?.ach).toBe(
    "0"
  )
  for (const volume of ["0", "-2", "2e2", "5,000", "9".repeat(21)]) {
    expect(
      calculate({ ...values, volume, flow: "-1" }, imperial, "en").invalid
    ).toEqual(["volume", "flow"])
  }
  expect(
    calculate({ ...values, volume: "", flow: "" }, imperial, "en")
  ).toMatchObject({ invalid: [] })
})
test("switches room and calculation modes and recovers from invalid or empty input", () => {
  render(<Client lang="en" messages={m} />)
  const edit = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  expect(screen.getByRole("status").textContent).toBe("4 ACH")
  edit(m.length + " (m)", "10")
  expect(screen.getByRole("status").textContent).toBe("2 ACH")
  edit(m.room, "volume")
  expect(screen.getByDisplayValue("100")).toBeTruthy()
  edit(m.room, "dimensions")
  expect(screen.getByDisplayValue("10")).toBeTruthy()
  edit(m.flowUnit, "CFM")
  edit(m.room, "volume")
  edit(m.unit, "ft")
  edit(m.volume + " (ft³)", "1000")
  edit(m.flow, "100")
  expect(screen.getByRole("status").textContent).toBe("6 ACH")
  edit(m.solve, "flow")
  expect(screen.getByDisplayValue("6")).toBeTruthy()
  edit(m.solve, "ach")
  expect(screen.getByDisplayValue("100")).toBeTruthy()
  edit(m.solve, "flow")
  edit(m.target, "-1")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByRole("status").textContent).toBe("200 m³/h")
})
test("initializes decimal-comma locales with a valid example", () => {
  render(<Client lang="de" messages={m} />)
  expect(screen.getByDisplayValue("2,5")).toBeTruthy()
  expect(screen.getByRole("status").textContent).toBe("4 ACH")
})

test("keeps volume independent of airflow and avoids stale dimensions", () => {
  render(<Client lang="en" messages={m} />)
  const edit = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  edit(m.flow, "")
  edit(m.room, "volume")
  expect(screen.getByDisplayValue("50")).toBeTruthy()
  edit(m.volume + " (m³)", "80")
  edit(m.room, "dimensions")
  expect(screen.getAllByDisplayValue("")).toHaveLength(4)
  edit(m.room, "volume")
  expect(screen.getByDisplayValue("80")).toBeTruthy()
  edit(m.room, "dimensions")
  edit(m.length + " (m)", "3")
  edit(m.room, "volume")
  expect(screen.getAllByDisplayValue("")).toHaveLength(2)
  edit(m.solve, "flow")
  expect(screen.getByText(m.empty)).toBeTruthy()
})
