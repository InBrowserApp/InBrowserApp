import { afterEach, test, expect } from "vitest"
import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { calculate, type InputValues } from "./core/pack"
import Tool from "./client"
import messages from "./messages/en.json"
afterEach(cleanup)
const example: InputValues = {
  voltage: "3.6",
  capacity: "3000",
  unit: "mAh",
  series: "10",
  parallel: "3",
}
const run = (input: Partial<InputValues>, lang = "en") =>
  calculate({ ...example, ...input }, lang)
test("redistributes voltage and capacity without changing the energy of 30 cells", () => {
  expect(run({}).result).toMatchObject({
    code: "10S3P",
    count: "30",
    volts: "36 V",
    ah: "9 Ah",
    wh: "324 Wh",
  })
  expect(
    run({ series: "5", parallel: "6", capacity: "3", unit: "Ah" }).result
  ).toMatchObject({ code: "5S6P", volts: "18 V", ah: "18 Ah", wh: "324 Wh" })
  expect(
    run({ series: "1", parallel: "1", voltage: "3,2", capacity: "1250" }, "de")
      .result
  ).toMatchObject({ ah: "1,25 Ah", wh: "4 Wh" })
})
test("accepts localized digits and rejects fractional counts or nonpositive ratings", () => {
  expect(run({ series: "１０", parallel: "๓" }, "th").result?.code).toBe(
    "10S3P"
  )
  expect(
    run({ series: "1.5", parallel: "0", capacity: "-1", voltage: "1e2" }).errors
  ).toEqual({
    series: "whole",
    parallel: "whole",
    voltage: "positive",
    capacity: "positive",
  })
  expect(run({ capacity: "1,000" }).result).toBeUndefined()
})
test("changing capacity units can add digits without invalidating the value", () => {
  const capacity = "123456789012345678901234"
  const pack = run({ capacity, unit: "Ah" })
  expect(pack.otherCapacity).toBe(capacity + "000")
  const back = run({ capacity: pack.otherCapacity })
  expect(back.otherCapacity).toBe(capacity)
  expect(back.result).toEqual(pack.result)
  const tiny = run({ capacity: "0." + "0".repeat(21) + "1" })
  expect(tiny.result).toBeDefined()
  expect(run({ capacity: tiny.otherCapacity, unit: "Ah" }).result).toEqual(
    tiny.result
  )
  expect(run({ capacity: "9".repeat(30), unit: "Ah" }).errors.capacity).toBe(
    "positive"
  )
})
test("converts capacity in place, hides invalid or oversized diagrams, and resets", () => {
  const { container } = render(<Tool lang="en" messages={messages} />)
  const group = screen.getByLabelText(messages.series)
  const unit = screen.getByRole("combobox")
  const change = (target: HTMLElement, value: string) =>
    fireEvent.change(target, { target: { value } })
  const cells = () => container.querySelectorAll("span.rounded-full").length
  expect(cells()).toBe(30)
  change(unit, "Ah")
  change(unit, "Ah")
  expect(screen.getByLabelText<HTMLInputElement>(messages.capacity).value).toBe(
    "3"
  )
  expect(screen.getByText("324 Wh")).toBeTruthy()
  change(group, "0")
  expect(screen.getByRole("alert").textContent).toBe(messages.whole)
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: messages.copy })
      .disabled
  ).toBe(true)
  change(group, "200000")
  expect(cells()).toBe(0)
  expect(screen.getByText("600000")).toBeTruthy()
  change(group, "1")
  change(screen.getByLabelText(messages.parallel), "200000")
  expect(cells()).toBe(0)
  fireEvent.click(screen.getByText(messages.clear))
  expect(screen.getByText(messages.empty)).toBeTruthy()
  fireEvent.click(screen.getByText(messages.example))
  expect(cells()).toBe(30)
})
