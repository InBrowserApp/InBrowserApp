import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import { calculate, example, type Plan } from "./core/dough"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(() => {
  vi.restoreAllMocks()
  cleanup()
})
const c = (text: string) => ({ text, unit: "C" }) as const
const mix = (patch: Plan = {}) =>
  calculate({ ...example, ...patch }, "mix", "C", "en")

test("uses three factors or four including a zero preferment", () => {
  expect(mix().result).toMatchObject({
    value: "26",
    alternate: "78.8 °F",
    note: "check",
  })
  expect(mix({ starter: c("20") }).result?.value).toBe("31")
  expect(mix({ starter: c("0") }).result).toMatchObject({
    value: "51",
    note: "hot",
  })
  expect(mix({ target: c("10") }).result?.note).toBe("cold")
  expect(mix({ friction: c("−2.25") }).result?.formula).toBe(
    "3 × 25 − 22 − 23 − (-2.25)"
  )
  expect(mix({ starter: c(" ") }).result?.value).toBe("26")
  expect(mix({ flour: c("1e2") }).result).toBeUndefined()
  expect(
    calculate({ ...example, room: c("２２，５") }, "mix", "C", "de").result
      ?.value
  ).toBe("25,5")
})

test("solves for a difference without an absolute offset", () => {
  expect(calculate(example, "calibrate", "F", "en").result).toMatchObject({
    value: "7.2",
    alternate: "4 °C",
    canApply: true,
  })
  expect(
    calculate({ ...example, actual: c("20") }, "calibrate", "C", "en").result
      ?.value
  ).toBe("-8")
  expect(
    calculate({ ...example, actual: c("100") }, "calibrate", "C", "en").result
      ?.canApply
  ).toBe(false)
  expect(
    calculate(
      {
        ...example,
        friction: { text: "7.2", unit: "F" },
        room: { text: "71.6", unit: "F" },
      },
      "mix",
      "C",
      "en"
    ).result?.value
  ).toBe("26")
  expect(
    calculate({ ...example, target: c("25") }, "mix", "F", "en").result?.note
  ).toBe("check")
})

test("applies the measured correction, switches scales and copies a batch", async () => {
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const edit = (k: string, value: string) =>
    fireEvent.change(screen.getByLabelText(k + " (°C)"), { target: { value } })
  click(m.calibrate)
  edit(m.actual, "25")
  click(m.apply)
  expect(screen.getByText("23 °C")).toBeTruthy()
  click(m.copy)
  expect(await screen.findByText(m.copied)).toBeTruthy()
  expect(write.mock.calls[0]![0]).toContain("3 × 25 − 22 − 23 − 7 = 23 °C")
  click("°F")
  expect(screen.getByText("73.4 °F")).toBeTruthy()
  click("°C")
  edit(m.target, "101")
  expect(screen.getByRole("alert")).toBeTruthy()
  expect(screen.getByText(m.copy).closest("button")!.disabled).toBe(true)
  edit(m.target, "100")
  expect(screen.getByText(m.hot)).toBeTruthy()
  edit(m.target, "5")
  expect(screen.getByText(m.cold)).toBeTruthy()
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.example)
  expect(screen.getByText("26 °C")).toBeTruthy()
})
