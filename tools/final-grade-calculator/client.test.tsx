import { renderToString } from "react-dom/server"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Calculator from "./client"
import m from "./messages/en.json"
import { calculate } from "./core/grade"

afterEach(cleanup)
const calculator = <Calculator lang="en" messages={m} />
const set = (key: "current" | "target" | "weight", value: string) =>
  fireEvent.change(screen.getByLabelText(m[key] + " (%)"), {
    target: { value },
  })

test("shows attainable range and distinguishes both endpoints", () => {
  render(calculator)
  const status = () => screen.getByRole("status").textContent
  expect(status()).toContain("97.5%")
  expect(status()).toContain("51%")
  expect(status()).toContain("91%")
  set("target", "91")
  expect(status()).toContain("100%")
  set("target", "91.01")
  expect(status()).toContain(m.unreachable)
  expect(status()).toContain(m.shortfall)
  set("target", "51")
  expect(status()).toContain(m.met)
  set("target", "50")
  expect(status()).toContain("0%")
  set("weight", "0")
  expect(status()).not.toContain(m.met)
  expect(screen.getByRole("alert").textContent).toBe(m.weightError)
  set("weight", "100")
  expect(status()).toContain("50%")
})
test("clears stale scores, focuses the first field and restores the example", () => {
  render(calculator)
  set("current", "101")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(screen.queryByText("97.5%")).toBeNull()
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.queryByRole("alert")).toBeNull()
  expect(document.activeElement).toBe(screen.getAllByRole("textbox")[0])
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("97.5%")).toBeTruthy()
})
test("keeps edits made before hydration", () => {
  const container = document.body.appendChild(document.createElement("div"))
  container.innerHTML = renderToString(calculator)
  set("target", "85")
  render(calculator, { container, hydrate: true })
  expect(screen.getByText("85%")).toBeTruthy()
})
test.each([
  ["80", "85", "30", "96.67%"],
  ["86.37", "86.37", "0.01", "86.37%"],
  ["０％", "0.01", "50", "0.02%"],
  ["100", "0", "10", "0%"],
])(
  "rounds only upward for %s to %s with weight %s",
  (current, target, weight, expected) => {
    expect(calculate({ current, target, weight }, "en").result?.required).toBe(
      expected
    )
  }
)
test("reads localized percentages without rounding an unattainable upper bound", () => {
  const input = { current: "80,01 %", target: "80,02", weight: "0,01" }
  expect(calculate(input, "de").result).toMatchObject({
    full: "80,011999 %",
    required: null,
  })
})
test.each(["-1", "1e2", "85.012", "%85%", "oops", "100.01"])(
  "rejects %s",
  (current) => {
    expect(
      calculate({ current, weight: "10", target: "0" }, "en").errors.current
    ).toBe("invalid")
  }
)

test.each([
  ["en", "0,050"],
  ["de", "0.010"],
  ["fr", "0 050"],
])("rejects ambiguous grouped percentages in %s", (lang, weight) => {
  expect(
    calculate({ current: "85", target: "90", weight }, lang).errors.weight
  ).toBe("weightError")
})
test("keeps native digits and decimal marks", () => {
  expect(
    calculate({ current: "٨٥٪", target: "٩٠", weight: "٤٠٫٠٠" }, "ar").result
      ?.required
  ).toBe(
    new Intl.NumberFormat("ar", {
      style: "percent",
      maximumFractionDigits: 2,
    }).format(0.975)
  )
})
