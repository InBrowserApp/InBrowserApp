import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import {
  calculate,
  defaults,
  example,
  type Inputs,
  type Settings,
} from "./core/steps"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
function run(
  inputs: Inputs = {},
  settings: Partial<Settings> = {},
  lang = "en"
) {
  return calculate(
    { ...example, ...inputs },
    { ...defaults, ...settings },
    lang
  )
}
test("converts steps with a single step length, preserving measurements across unit changes", () => {
  expect(run().result).toEqual(["7.5 km", "4.66028 mi"])
  expect(run({}, { length: "in" }).rows[1]?.text).toEqual("29.52755906")
  expect(
    run(
      { steps: { text: "2,112" }, length: { text: "30", unit: "in" } },
      { length: "in" }
    ).result
  ).toEqual(["1.60934 km", "1 mi"])
  expect(run({ steps: { text: "0" } }).result).toEqual(["0 km", "0 mi"])
  expect(
    run({ length: { text: "75,5", unit: "cm" } }, {}, "de").result?.[0]
  ).toBe("7,55 km")
})
test("derives the length from measured walks and rounds half steps only after division", () => {
  const measured = {
    walk: { text: "30", unit: "m" },
    count: { text: "40" },
  } as const
  expect(run(measured, { measure: true }).result).toEqual(run().result)
  expect(
    run(
      { walk: { text: "100", unit: "ft" }, count: { text: "40" } },
      { measure: true, walk: "ft" }
    ).stepSize
  ).toBe("76.2 cm · 30 in")
  expect(
    run(
      {
        walk: { text: "10", unit: "m" },
        count: { text: "13" },
        distance: { text: "0.005", unit: "km" },
      },
      { known: "distance", measure: true }
    ).result
  ).toEqual(["7"])
  expect(
    run(
      { distance: { text: "1", unit: "mi" } },
      { known: "distance", distance: "mi" }
    ).result
  ).toEqual(["2,146"])
})
test("keeps partial estimates separate from invalid or missing input", () => {
  expect(run({ steps: { text: "" } }).stepSize).toBe("75 cm · 29.5276 in")
  expect(run({}, { measure: true }).result).toBeUndefined()
  expect(
    run(
      { walk: { text: "30", unit: "m" }, count: { text: "0" } },
      { measure: true }
    ).rows[2]?.error
  ).toBe("integer")
  for (const text of ["1.2", "-1", "abc", "1e5", "1".repeat(25)])
    expect(run({ steps: { text } }).rows[0]?.error).toBe("whole")
  expect(run({ length: { text: "0", unit: "cm" } }).rows[1]?.error).toBe(
    "invalid"
  )
  expect(run({ steps: { text: "1" } }).result?.[0]).toBe("0.00075 km")
  expect(
    run({ steps: { text: "1" }, length: { text: "5", unit: "cm" } }).result?.[0]
  ).toBe("5E-5 km")
})
test("keeps keyboard focus when toggling calibration and clears all measurements", () => {
  render(<Calculator lang="en" messages={m} />)
  const check = screen.getByRole("checkbox")
  check.focus()
  fireEvent.click(check)
  expect(document.activeElement).toBe(check)
  expect(screen.getByText(m.prompt)).toBeTruthy()
  fireEvent.click(screen.getByText(m.clear))
  fireEvent.click(check)
  expect((screen.getByLabelText(m.length) as HTMLInputElement).value).toBe("")
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("7.5 km")).toBeTruthy()
})

test("small converted inputs stay editable and preserve original precision", () => {
  const input = { distance: { text: "0,0001", unit: "km" } } as const
  const config = { known: "distance", distance: "mi" } as const
  const converted = run(input, config, "de")
  expect(converted.rows[0].text).toBe("0,00006213711922")
  expect(
    run(
      { distance: { text: converted.rows[0].text, unit: "mi" } },
      config,
      "de"
    ).result
  ).toEqual(["0"])
  expect(run(input, { known: "distance" }, "de").rows[0].text).toBe("0,0001")
})
