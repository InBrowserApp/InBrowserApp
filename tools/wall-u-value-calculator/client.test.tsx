import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { expect, it, afterEach, vi } from "vitest"
import Calculator from "./client"
import m from "./messages/en.json"
import { calculate, example } from "./core/wall"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
it("adds both surface films once and inverts the unrounded resistance", () => {
  const layers = example("en")
  const output = calculate(layers, "en")
  expect(output.rows.map((r) => r.r)).toEqual(["2.5", "0.2"])
  expect(output.result).toEqual({ total: "2.87", u: "0.348432" })
  expect(calculate(layers.slice().reverse(), "en")).toEqual({
    ...output,
    rows: output.rows.slice().reverse(),
  })
  expect(calculate(example("de"), "de").result?.u).toBe("0,348432")
  layers[0]!.conductivity = "0"
  expect(calculate(layers, "en").rows[0]?.conductivity).toBe("positive")
})
it("keeps repeating layer resistances precise until the final reciprocal", () => {
  const layers = example("en")
  layers[0]!.conductivity = "0.037"
  // R = 100/37 + 0.37. Inverting the displayed 3.0727 gives 0.325447.
  const { result } = calculate(layers, "en")
  expect(result).toEqual({ total: "3.0727", u: "0.325446" })
})

it("never silently drops a blank or invalid layer, and copies the corrected result", async () => {
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Calculator messages={m} lang="en" />)
  const edit = (index: number, value: string) =>
    fireEvent.change(screen.getAllByRole("textbox")[index]!, {
      target: { value },
    })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  click(m.add)
  await waitFor(() =>
    expect(document.activeElement).toBe(screen.getAllByRole("textbox")[4])
  )
  expect(screen.queryByText("0.348432")).toBeNull()
  edit(4, "1".repeat(25))
  const lengthError = screen.getByText(m.tooLong)
  expect(
    screen.getAllByRole("textbox")[4]!.getAttribute("aria-describedby")
  ).toBe(lengthError.id)
  expect(screen.getByRole("status").textContent).toContain(m.empty)
  edit(4, "-25")
  screen.getByText(m.positive)
  edit(4, "50")
  edit(5, "0.04")
  screen.getByText("0.242718")
  click(m.copy)
  await screen.findByText(m.copied)
  expect(copy.mock.calls[0]![0]).toContain("4.12 m²·K/W")
  click("Remove layer 3")
  screen.getByText("0.348432")
  click("Remove layer 1")
  const remaining = screen.getByRole("group", { name: "Layer 1" })
  await waitFor(() =>
    expect(document.activeElement).toBe(remaining.querySelector("input"))
  )
  expect(screen.queryByRole("group", { name: "Layer 2" })).toBeNull()
  screen.getByText("2.7027")
  click(m.clear)
  screen.getByText(m.empty)
  click(m.example)
  screen.getByText("0.348432")
})

it("keeps the digits in a pasted measurement and its copied units in reading order", async () => {
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Calculator messages={m} lang="he" />)
  const thickness = screen.getAllByRole<HTMLInputElement>("textbox")[0]!
  fireEvent.change(thickness, { target: { value: "\u202e150\u202c" } })
  expect(thickness.value).toBe("150")
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  await screen.findByText(m.copied)
  const text = copy.mock.calls[0]![0]
  expect(text).toContain("\u2066150 mm · λ 0.04 W/(m·K) · R 3.75 m²·K/W\u2069")
  expect(text).toContain("\u20660.242718 W/(m²·K)\u2069")
})

it("keeps U unchanged when insulation is split into two layers", () => {
  const insulation = { id: 0, thickness: "101", conductivity: "0,035" }
  const masonry = example("de")[1]!
  const whole = calculate([insulation, masonry], "de")
  // Inverting the displayed total instead would give 0,307153.
  expect(whole.result).toEqual({ total: "3,25571", u: "0,307152" })
  const half = { ...insulation, thickness: "50,5" }
  const split = calculate([half, { ...half, id: 2 }, masonry], "de")
  expect(split.result).toEqual(whole.result)
})

it("does not reload the example on the second click of a double clear", () => {
  render(<Calculator messages={m} lang="en" />)
  const button = screen.getByRole("button", { name: m.clear })
  fireEvent.click(button, { detail: 1 })
  fireEvent.click(button, { detail: 2 })
  expect(screen.getAllByRole("textbox")).toHaveLength(2)
  expect(screen.getByText(m.example)).toBeTruthy()
})

it("waits for a fractional conductivity without showing a stale result", () => {
  render(<Calculator messages={m} lang="en" />)
  const input = screen.getAllByRole("textbox")[1]!
  fireEvent.focus(input)
  for (const value of ["0", "0.", "0.0", "٠٫٠"]) {
    fireEvent.change(input, { target: { value } })
    expect(screen.queryByRole("alert")).toBeNull()
    expect(screen.queryByText("0.348432")).toBeNull()
  }
  fireEvent.blur(input)
  screen.getByText(m.positive)
  fireEvent.change(input, { target: { value: "0.04" } })
  screen.getByText("0.348432")
})
