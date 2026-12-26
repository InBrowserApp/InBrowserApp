import { renderToString } from "react-dom/server"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Client from "./client"
import { calculate, defaults, example } from "./core/timer"
import m from "./messages/en.json"
afterEach(cleanup)
function change(element: HTMLElement, value: string) {
  fireEvent.change(element, { target: { value } })
}
function enter(i: number, value: string) {
  change(screen.getAllByRole("textbox")[i]!, value)
}
function unit(i: number, value: string) {
  change(screen.getAllByRole("combobox")[i]!, value)
}
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}
test("shows oscillator timing and keeps RB while switching to a one-shot", () => {
  render(<Client lang="en" messages={m} />)
  for (const text of ["1.38721 Hz", "54.8077%", "395.094 ms", "325.779 ms"])
    screen.getByText(text)
  screen.getByRole("img", { name: m.wave })
  enter(1, "0")
  screen.getByText(m.positive)
  expect(screen.queryByRole("img")).toBeNull()
  click(m.monostable)
  screen.getByText("109.861 ms", { selector: "dd" })
  expect(screen.queryByRole("alert")).toBeNull()
  click(m.astable)
  screen.getByRole("alert")
  click(m.reset)
  screen.getByText("1.38721 Hz")
})
test("equivalent units, blank fields and wide timing ranges", () => {
  render(<Client lang="en" messages={m} />)
  enter(0, "")
  screen.getByText(m.empty)
  expect(screen.queryByRole("alert")).toBeNull()
  enter(0, "10000")
  unit(0, "Ω")
  unit(2, "nF")
  enter(2, "10000")
  screen.getByText("1.38721 Hz")
  enter(2, "10")
  screen.getByText("1.38721 kHz")
  enter(2, "0.01")
  screen.getByText("1.38721 MHz")
  enter(2, "1e-60")
  screen.getByText(m.range)
  enter(2, "1e-25")
  expect(screen.getAllByText(/E[+-]?\d+/).length).toBeGreaterThan(1)
  enter(2, "1e100")
  screen.getByText(m.range)
  enter(2, "abc")
  screen.getByText(m.positive)
})
test("does not report exact 50% or 100% duty after rounding", () => {
  render(<Client lang="en" messages={m} />)
  enter(0, "1e-10")
  screen.getByText("> 50%")
  enter(0, "1e15")
  screen.getByText("< 100%")
})
test("uses localized component values and matches capacitor thresholds", () => {
  for (const [lang, c] of [
    ["de", "4,7"],
    ["th", "๔.๗"],
    ["ja", "４．７"],
  ] as const) {
    const values = { ...example, c }
    const { result } = calculate(values, defaults, "astable", lang)
    const { high, low, period, frequency } = result!
    expect(1 - (2 / 3) * Math.exp(-high! / (57000 * 4.7e-6))).toBeCloseTo(
      2 / 3,
      12
    )
    expect((2 / 3) * Math.exp(-low! / (47000 * 4.7e-6))).toBeCloseTo(1 / 3, 12)
    expect(period! * frequency!).toBeCloseTo(1, 12)
    const one = calculate(values, defaults, "monostable", lang).result!
    expect(1 - Math.exp(-one.pulse! / (10000 * 4.7e-6))).toBeCloseTo(2 / 3, 12)
  }
})

test("only accepts edits when timing can update and preserves the first change", () => {
  const app = <Client lang="en" messages={m} />
  const container = document.body.appendChild(document.createElement("div"))
  container.innerHTML = renderToString(app)
  expect(
    container.querySelectorAll("fieldset[disabled] :is(input,select,button)")
  ).toHaveLength(9)
  render(app, { container, hydrate: true })
  expect(container.querySelector("fieldset[disabled]")).toBeNull()
  enter(0, "100")
  enter(1, "50")
  expect(screen.getAllByRole("textbox")[0]).toHaveProperty("value", "100")
  screen.getByText("0.721348 Hz")
})
