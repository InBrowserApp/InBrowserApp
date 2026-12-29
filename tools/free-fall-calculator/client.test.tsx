import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import FreeFallCalculator from "./client"
import he from "./messages/he.json"
import m from "./messages/en.json"
import he from "./messages/he.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
const button = (name: string) =>
  screen.getByRole<HTMLButtonElement>("button", { name })
const change = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
const unit = (name: string, value: string) =>
  change(m.unit.replace("{field}", name), value)
it("compares gravity at fixed time and copies the input, gravity and both results", async () => {
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<FreeFallCalculator lang="en" messages={m} />)
  expect(button(m.copy).disabled).toBe(true)
  change(m.known, "time")
  fireEvent.click(button(m.example))
  expect(screen.getAllByText("19.6133")).toHaveLength(2)
  change(m.gravity, "moon")
  unit(m.speed, "km/h")
  screen.getByText("3.24")
  screen.getByText("11.664")
  fireEvent.click(button(m.copy))
  await screen.findByText(m.copied)
  expect(copy).toHaveBeenCalledWith(
    "Moon · 1.62 m/s²\nFall time = 2 s\nDrop height = 3.24 m\nImpact speed = 11.664 km/h"
  )
})
it("keeps saved measurements independent from display units and clears every draft", () => {
  render(<FreeFallCalculator lang="en" messages={m} />)
  change(m.height, "10")
  unit(m.height, "ft")
  change(m.known, "speed")
  expect(button(m.copy).disabled).toBe(true)
  change(m.speed, "14")
  unit(m.height, "cm")
  change(m.known, "height")
  expect(
    screen.getByRole<HTMLInputElement>("textbox", { description: "ft" }).value
  ).toBe("10")
  change(m.height, "−1")
  screen.getByText(m.invalid)
  expect(button(m.copy).disabled).toBe(true)
  fireEvent.click(button(m.clear))
  expect(document.activeElement).toBe(screen.getByRole("textbox"))
  change(m.known, "speed")
  expect(screen.getByRole<HTMLInputElement>("textbox").value).toBe("")
})

it("keeps copied magnitudes and units together in Hebrew after a directional paste", async () => {
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<FreeFallCalculator lang="he" messages={he} />)
  change(he.known, "time")
  change(he.unit.replace("{field}", he.speed), "km/h")
  change(he.time, "\u20664\u2069")
  expect(screen.getByRole<HTMLInputElement>("textbox").value).toBe("4")
  fireEvent.click(button(he.copy))
  await screen.findByText(he.copied)
  expect(copy).toHaveBeenCalledWith(
    [
      he.earth + " · \u20669.80665 m/s²\u2069",
      he.time + " = \u20664 s\u2069",
      he.height + " = \u206678.4532 m\u2069",
      he.speed + " = \u2066141.21576 km/h\u2069",
    ].join("\n")
  )
})

it("copies the selected gravity and mixed units with RTL measurements", async () => {
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<FreeFallCalculator lang="he" messages={he} />)
  change(he.known, "time")
  change(he.gravity, "moon")
  change(he.unit.replace("{field}", he.time), "ms")
  change(he.unit.replace("{field}", he.height), "cm")
  change(he.time, "\u2066500\u2069")
  fireEvent.click(button(he.copy))
  await screen.findByText(he.copied)
  expect(copy).toHaveBeenCalledWith(
    [
      he.moon + " · \u20661.62 m/s²\u2069",
      he.time + " = \u2066500 ms\u2069",
      he.height + " = \u206620.25 cm\u2069",
      he.speed + " = \u20660.81 m/s\u2069",
    ].join("\n")
  )
})
