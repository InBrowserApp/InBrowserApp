import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Client from "./client"
import { calculate } from "./core/stop"
import m from "./messages/en.json"
afterEach(cleanup)
const sample = { speed: "72", reaction: "1.5", deceleration: "5" }
test("separates travel before and during braking", () => {
  expect(calculate(sample, "km/h", "en").result).toEqual({
    total: 70,
    thinking: 30,
    braking: 40,
    time: 5.5,
  })
  expect(
    calculate({ ...sample, speed: "36", reaction: "1,5" }, "km/h", "de").result
  ).toEqual({ total: 25, thinking: 15, braking: 10, time: 3.5 })
  expect(
    calculate({ ...sample, speed: "60", reaction: "0" }, "mph", "en").result
      ?.braking
  ).toBeCloseTo(71.944, 2)
})
test("accepts full-width input and treats negative zero as immediate braking", () => {
  expect(
    calculate(
      { speed: "７２", reaction: "－０", deceleration: "５．０" },
      "km/h",
      "ja"
    ).result
  ).toEqual({ thinking: 0, braking: 40, total: 40, time: 4 })
})
test("keeps the bar finite even for very long reaction times", () => {
  const { container } = render(<Client lang="ar" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.reaction), {
    target: { value: "1e306" },
  })
  expect(container.querySelector<HTMLElement>("[style]")?.style.width).toBe(
    "100%"
  )
})
test("rejects impossible values and unrepresentable distances", () => {
  expect(
    calculate({ speed: "0", reaction: "-1", deceleration: "abc" }, "km/h", "en")
      .errors
  ).toEqual({
    speed: "positive",
    reaction: "nonnegative",
    deceleration: "positive",
  })
  for (const speed of ["1e308", "1e-220"])
    expect(calculate({ ...sample, speed }, "mph", "en").range).toBe(true)
})
test("updates distances, switches speed units and clears invalid results", async () => {
  render(<Client lang="en" messages={m} />)
  const speed = screen.getByLabelText(m.speed)
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  expect(screen.getByText("70 m · 229.66 ft")).toBeTruthy()
  change(m.unit, "mph")
  change(m.speed, "60")
  change(m.reaction, "0")
  expect(screen.getByText("5.36 s")).toBeTruthy()
  change(m.reaction, "-1")
  expect(screen.queryByText(m.empty)).toBeNull()
  expect(screen.getByText(m.nonnegative)).toBeTruthy()
  expect(screen.queryByText("5.36 s")).toBeNull()
  change(m.reaction, "1")
  change(m.deceleration, "0")
  expect(screen.getByText(m.positive)).toBeTruthy()
  change(m.deceleration, "1e-308")
  expect(screen.getByText(m.range)).toBeTruthy()
  change(m.deceleration, "5")
  change(m.speed, "0.001")
  expect(screen.getByRole("status").textContent).toContain("E-")
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(screen.getByText(m.example))
  await Promise.resolve()
  expect(document.activeElement).toBe(speed)
  expect(screen.getByText("5.5 s")).toBeTruthy()
})
