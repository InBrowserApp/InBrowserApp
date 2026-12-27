import { fireEvent, render, screen } from "@testing-library/react"
import { expect, test } from "vitest"
import { calculate } from "./core/calibration"
import Converter from "./client"
import m from "./messages/en.json"

const example = {
  marlin: "93",
  klipper: "22.68",
  requested: "100",
  before: "120",
  after: "24",
  actual: "96",
}
test("corrects the two firmware settings in opposite directions", () => {
  const marked = calculate(example, "marlin", "marks", "en").result!
  expect(marked.setting).toBe("96.875")
  expect(marked.actual.toNumber()).toBe(96)
  expect(marked.difference.toNumber()).toBe(-4)
  expect(marked.relativeError.toNumber()).toBe(-0.04)
  expect(calculate(example, "klipper", "direct", "en").result?.setting).toBe(
    "21.773"
  )
})
test("supports the inlet as the last reading, exact feed and overfeed", () => {
  const zero = { ...example, after: "0" }
  expect(calculate(zero, "marlin", "marks", "en").result?.setting).toBe("77.5")
  expect(calculate(zero, "klipper", "marks", "en").result?.setting).toBe(
    "27.216"
  )
  expect(
    calculate({ ...example, actual: "100" }, "marlin", "direct", "en").result
      ?.setting
  ).toBe("93")
})
test("accepts localized and firmware decimals without interpreting them as grouped integers", () => {
  for (const klipper of ["22,680", "22.680", "２２，６８０"]) {
    expect(
      calculate({ ...example, klipper }, "klipper", "marks", "de").result
        ?.setting
    ).toBe("21.773")
  }
  expect(
    calculate({ ...example, actual: "٩٦" }, "marlin", "direct", "ar").result
      ?.setting
  ).toBe("96.875")
})
test("accepts a firmware decimal point with local digits", () => {
  for (const [lang, klipper] of [
    ["ar", "٢٢.٦٨"],
    ["ar", "٢٢٫٦٨"],
    ["hi", "२२.६८"],
    ["th", "๒๒.๖๘"],
  ] as const)
    expect(
      calculate({ ...example, klipper }, "klipper", "marks", lang).result
        ?.setting
    ).toBe("21.773")
})

test("suppresses unusable results and ignores inactive inputs", () => {
  for (const requested of [
    "0",
    "-1",
    "1000000",
    "0.0000001",
    "1e5",
    "1".repeat(25),
    "x",
  ]) {
    expect(
      calculate({ ...example, requested }, "marlin", "direct", "en").errors
        .requested
    ).toBe("invalid")
  }
  expect(
    calculate({ ...example, after: "-1" }, "marlin", "marks", "en").errors.after
  ).toBe("invalidAfter")
  for (const after of ["120", "121"])
    expect(
      calculate({ ...example, after }, "marlin", "marks", "en").errors.after
    ).toBe("order")
  expect(
    calculate({ ...example, actual: "0.001" }, "klipper", "direct", "en").small
  ).toBe(true)
  expect(
    calculate({ ...example, before: "", actual: "" }, "marlin", "marks", "en")
      .result
  ).toBeUndefined()
  expect(
    calculate({ ...example, after: "x" }, "marlin", "direct", "en").result
      ?.setting
  ).toBe("96.875")
})
test("updates live, retains separate firmware settings and clears results", () => {
  render(<Converter lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  click(m.example)
  screen.getByText("96.875")
  click("Klipper")
  screen.getByText("21.773")
  fireEvent.change(screen.getByLabelText(/^After feeding/), {
    target: { value: "120" },
  })
  screen.getByText(m.order)
  expect(screen.queryByText("21.773")).toBeNull()
  fireEvent.change(screen.getByRole("combobox"), {
    target: { value: "direct" },
  })
  screen.getByText("21.773")
  click("Marlin")
  screen.getByText("96.875")
  click(m.clear)
  screen.getByText(m.empty)
  expect(screen.queryByRole("button", { name: m.copy })).toBeNull()
})
test("leaves settings unchanged when measured travel is exact", () => {
  for (const marlin of ["93.123456", "0.0001"])
    expect(
      calculate({ ...example, marlin, actual: "100" }, "marlin", "direct", "en")
        .result?.setting
    ).toBe(marlin)
})
