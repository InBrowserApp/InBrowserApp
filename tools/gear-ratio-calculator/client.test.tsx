import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import { blank, calculate, example } from "./core/gears"
import Tool from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.useRealTimers()
})
function run(pairs: string[][], speed = "1200", torque = "2", lang = "en") {
  return calculate(
    {
      stages: pairs.map(([driver = "", driven = ""], id) => ({
        driver,
        driven,
        id,
      })),
      speed,
      torque,
    },
    lang
  )
}
test("applies the driven-to-driver convention and direction per mesh", () => {
  expect(calculate(example, "en").result).toEqual({
    ratio: "3:1",
    factor: undefined,
    change: "reduction",
    direction: "opposite",
    outSpeed: "400",
    outTorque: "6",
    rows: ["3:1"],
  })
  expect(
    run([
      ["12", "36"],
      ["20", "40"],
    ]).result
  ).toMatchObject({
    ratio: "6:1",
    direction: "same",
    outSpeed: "200",
    outTorque: "12",
    rows: ["3:1", "2:1"],
  })
  expect(run([["36", "12"]]).result).toMatchObject({
    ratio: "1:3",
    change: "increase",
    outSpeed: "3,600",
    outTorque: "0.666666667",
  })
})
test("cancels idlers and preserves exact ratios beyond safe integers", () => {
  expect(
    run([
      ["12", "17"],
      ["17", "36"],
    ]).result
  ).toMatchObject({ ratio: "3:1", direction: "same" })
  const train = Array(4).fill(["999999", "1000000"])
  expect(run(train).result?.ratio).toBe(1000000n ** 4n + ":" + 999999n ** 4n)
  expect(
    run([...train, ...Array(4).fill(["1000000", "999999"])]).result
  ).toMatchObject({ ratio: "1:1", change: "equal", outTorque: "2" })
})
test("localizes fractional values and distinguishes zero from blank", () => {
  expect(run([["20", "30"]], "0", "2,5", "de").result).toMatchObject({
    factor: "1,5:1",
    outTorque: "3,75",
    outSpeed: "0",
  })
  expect(run([["١٢", "٣٦"]], "", "").result).toBeUndefined()
  expect(run([["١٢", "٣٦"]], "", "", "ar").result).toMatchObject({
    outSpeed: undefined,
    outTorque: undefined,
  })
})
test("accepts common French grouping spaces but checks group sizes", () => {
  for (const space of [" ", "\u00a0", "\u202f"]) {
    expect(
      run([["12", "36"]], "1" + space + "200", "2", "fr").result?.outSpeed
    ).toBe("400")
  }
  expect(run([["12", "36"]], "12 00", "2", "fr").errors.speed).toBe(
    "numberError"
  )
})
test("rejects invalid counts and negative optional values", () => {
  expect(calculate(blank, "en").result).toBeUndefined()
  expect(
    run(
      [
        ["0", "1.1"],
        ["1e3", "1000001"],
      ],
      "-2",
      "abc"
    ).errors
  ).toEqual({
    driver0: "teethError",
    driven0: "teethError",
    driver1: "teethError",
    driven1: "teethError",
    speed: "numberError",
    torque: "numberError",
  })
})
test("changes stages and copies the compound result", () => {
  vi.useFakeTimers()
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (name: string, value: string) =>
    fireEvent.change(screen.getAllByLabelText(name).at(-1)!, {
      target: { value },
    })
  click(m.add)
  vi.advanceTimersToNextFrame()
  expect(document.activeElement).toBe(screen.getAllByLabelText(m.driver)[1])
  expect(screen.getByText(m.empty)).toBeTruthy()
  change(m.driver, "-1")
  expect(screen.getByRole("alert").textContent).toBe(m.teethError)
  change(m.driver, "20")
  change(m.driven, "40")
  expect(screen.getByText("6:1")).toBeTruthy()
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Stage 2 · 2:1")
  )
  click(m.remove.replace("{n}", "1"))
  expect(document.activeElement).toBe(screen.getByText(m.add))
  change(m.torque, "-1")
  expect(screen.getByText(m.numberError)).toBeTruthy()
  expect(screen.getByText("600")).toBeTruthy()
  expect(screen.getByText("2:1")).toBeTruthy()
  change(m.torque, "")
  change(m.speed, "")
  expect(screen.queryByText(m.loss)).toBeNull()
  click(m.clear)
  vi.advanceTimersToNextFrame()
  expect(document.activeElement).toBe(screen.getByLabelText(m.driver))
  change(m.speed, "   ")
  click(m.example)
  expect(screen.getByText("3:1")).toBeTruthy()
})
test("isolates RTL ratios and displays the decimal equivalent", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="he" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.driver), {
    target: { value: "\u202e24" },
  })
  expect((screen.getByLabelText(m.driver) as HTMLInputElement).value).toBe("24")
  expect(screen.getByText("≈ 1.5:1")).toBeTruthy()
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u20683:2\u2069 ≈ \u20681.5:1\u2069")
  )
})
