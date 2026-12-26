import { renderToString } from "react-dom/server"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import { measure } from "./core/wheel"
afterEach(cleanup)

function setup() {
  render(<Client lang="en" messages={m} />)
  const inputs = screen.getAllByRole("textbox")
  return (i: number, value: string) =>
    fireEvent.change(inputs[i]!, { target: { value } })
}
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}
test("compares both edges and reverses the directions on swap", () => {
  setup()
  screen.getByText("22.7 mm")
  screen.getByText("2.7 mm")
  screen.getByText(m.out)
  screen.getByText(m.less)
  click(m.swap)
  screen.getByText(m.in)
  screen.getByText(m.more)
  screen.getByText("22.7 mm")
})
test("zero offset and negative offset shift both edges together", () => {
  const set = setup()
  set(2, "7.5")
  set(1, "0")
  set(3, "−10")
  expect(screen.getAllByText("10 mm")).toHaveLength(2)
  screen.getByText(m.out)
  screen.getByText(m.more)
  set(3, "0")
  expect(screen.getAllByText(m.same)).toHaveLength(2)
})
test("accepts offset markings without treating a full wheel spec as a number", () => {
  const set = setup()
  set(1, "ET45")
  set(3, "et 35")
  screen.getByText("22.7 mm")
  set(3, "ET-10")
  screen.getByText("67.7 mm")
  screen.getByText("42.3 mm")
  set(1, "7.5J × 17 ET45")
  screen.getByText(m.invalidOffset)
  set(0, "ET45")
  screen.getByText(m.invalidWidth)
})
test("invalid or incomplete inputs hide stale results and can be restored", () => {
  const set = setup()
  set(0, "0")
  set(3, "ETxx")
  screen.getByText(m.invalidWidth)
  screen.getByText(m.invalidOffset)
  expect(screen.queryByText("22.7 mm")).toBeNull()
  click(m.clear)
  screen.getByText(m.empty)
  expect(screen.queryByRole("alert")).toBeNull()
  click(m.example)
  screen.getByText("22.7 mm")
})
test("uses localized decimals and exact coincident edges", () => {
  const a = measure({ width: "7,5", offset: "+45" }, "de").span!
  const b = measure({ width: "8,5", offset: "32,3" }, "de").span!
  expect(b.left.eq(a.left)).toBe(true)
  expect(b.right.minus(a.right).toNumber()).toBe(25.4)
  for (const width of ["-2", "1e4", "1234567890123"])
    expect(measure({ width, offset: "0" }, "en").errors.has("width")).toBe(true)
})

test("reads full-width ET markings and Thai digits without accepting full wheel specs", () => {
  for (const [lang, width, offset] of [
    ["ja", "７．５", "ＥＴ－１０"],
    ["th", "๗.๕", "ET-๑๐"],
  ] as const) {
    const span = measure({ width, offset }, lang).span!
    expect(span.left.toNumber()).toBe(-85.25)
    expect(span.right.toNumber()).toBe(105.25)
  }
  expect(
    measure({ width: "７．５Ｊ × １７", offset: "ＥＴ４５" }, "ja").errors.has(
      "width"
    )
  ).toBe(true)
})
test("accepts common rim markings without guessing the diameter or grouped widths", () => {
  for (const [lang, width, offset] of [
    ["de", "7.5J", "ET45"],
    ["fr", "7,5 JJ", "45"],
    ["ja", "７．５Ｊ", "ＥＴ＋４５"],
    ["th", "๗.๕", "ET๔๕"],
  ] as const) {
    expect(measure({ width, offset }, lang).span?.right.toNumber()).toBe(50.25)
  }
  for (const width of ["7.5J × 17", "7.500J", "JJ"])
    expect(measure({ width, offset: "45" }, "de").span).toBeNull()
})

test("enables the example controls only when changes can update the comparison", () => {
  const calculator = <Client lang="en" messages={m} />
  const container = document.body.appendChild(document.createElement("div"))
  container.innerHTML = renderToString(calculator)
  expect(container.querySelectorAll("fieldset[disabled] input")).toHaveLength(4)
  expect(container.querySelectorAll("fieldset[disabled] button")).toHaveLength(
    2
  )
  render(calculator, { container, hydrate: true })
  expect(container.querySelector("fieldset[disabled]")).toBeNull()
  const [width, offset] = screen.getAllByRole("textbox")
  fireEvent.change(width!, { target: { value: "8.5" } })
  expect(screen.getAllByText("10 mm")).toHaveLength(2)
  screen.getByText(m.more)
  fireEvent.change(offset!, { target: { value: "35" } })
  expect(width).toHaveProperty("value", "8.5")
  expect(screen.getAllByText(m.same)).toHaveLength(2)
})
