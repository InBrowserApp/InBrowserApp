import { afterEach, test, expect } from "vitest"
import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { cups, timing, initial } from "./core/sprinkler"
import messages from "./messages/en.json"
import Client from "./client"
afterEach(cleanup)

test("a timed catch test includes dry cups and ignores blank rows", () => {
  const readings = cups(" 0\t2\r\n\r\n4  6 ", "en").data!
  expect(readings.count).toBe(4)
  expect(readings.low.toNumber()).toBe(0)
  expect(readings.high.toNumber()).toBe(6)
  expect(readings.average.toNumber()).toBe(3)
  const r = timing({ ...initial, target: "10", cycles: "2" }, readings, "en")
  expect(r.rate!.toNumber()).toBe(12)
  expect(r.total!.toNumber()).toBe(3000)
  expect(r.each!.toNumber()).toBe(1500)
})
test("equivalent depths give the same run time in inches and millimeters", () => {
  for (const [lang, input, target] of [
    ["de", "0,1 0,2", "0,5"],
    ["ja", "２．５４　５．０８", "１２．７"],
    ["ar", "٠.١ ٠٫٢", "٠٫٥"],
  ] as const) {
    const r = timing({ ...initial, target }, cups(input, lang).data, lang)
    expect(r.total!.toNumber()).toBe(3000)
  }
})
test("points to the original bad line and distinguishes an all-dry test", () => {
  expect(cups(" \n", "en")).toEqual({})
  expect(cups("0 0", "en")).toEqual({ zero: true })
  for (const invalid of ["-1", "1e2", "1".repeat(25), "1,2", "?"]) {
    expect(cups("3\n\n2 " + invalid, "en")).toEqual({ line: 3 })
  }
})
function setup() {
  render(<Client lang="en" messages={messages} />)
  fireEvent.click(screen.getByText(messages.example))
  return (key: "depths" | "duration" | "target" | "cycles", value: string) =>
    fireEvent.change(screen.getByLabelText(messages[key]), {
      target: { value },
    })
}
test("keeps the rate when target is invalid and the total when cycles are invalid", () => {
  const set = setup()
  expect(screen.getByText("50 min")).toBeTruthy()
  expect(screen.getByText("25 min")).toBeTruthy()
  const cycles = screen.getByLabelText<HTMLInputElement>(messages.cycles)
  cycles.focus()
  expect(cycles.selectionEnd).toBe(1)
  set("cycles", "2.5")
  expect(screen.getByText(messages.whole)).toBeTruthy()
  expect(screen.queryByText("25 min")).toBeNull()
  expect(screen.getByText("50 min")).toBeTruthy()
  set("target", "-5")
  expect(screen.getByText("12")).toBeTruthy()
  expect(screen.queryByText("50 min")).toBeNull()
  set("duration", "0")
  expect(screen.queryByText("12")).toBeNull()
  set("depths", "0 0")
  expect(screen.getByText(messages.zero)).toBeTruthy()
  set("depths", "0\n\n3, 4")
  expect(screen.getByText(messages.hint)).toBeTruthy()
  expect(screen.getByText(messages.invalid.replace("{line}", "3"))).toBeTruthy()
  fireEvent.click(screen.getByText(messages.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(messages.depths))
  expect(screen.getByText(messages.example)).toBeTruthy()
})
test("rounds each cycle independently and marks sub-second intervals", () => {
  const set = setup()
  set("duration", "1")
  set("target", "1")
  set("depths", "0 14")
  expect(screen.getByText(messages.dry)).toBeTruthy()
  expect(screen.getByText("9 sec")).toBeTruthy()
  expect(screen.getByText("4 sec")).toBeTruthy()
  set("target", "0.01")
  expect(screen.getAllByText("< 1 sec")).toHaveLength(2)
  set("depths", "0.00001")
  expect(screen.getByText("< 0.0001")).toBeTruthy()
  set("depths", "0.008")
  expect(screen.getByText("1 min 15 sec")).toBeTruthy()
})
