import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import FreeFallCalculator from "./client"
import m from "./messages/en.json"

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

it("keeps pasted numbers and speed units in reading order in RTL text", async () => {
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<FreeFallCalculator lang="he" messages={m} />)
  change(m.known, "time")
  change(m.time, "\u20662\u2069")
  unit(m.speed, "km/h")
  fireEvent.click(button(m.copy))
  await screen.findByText(m.copied)
  expect(copy).toHaveBeenCalledWith(
    expect.stringContaining("\u206670.60788 km/h\u2069")
  )
})
