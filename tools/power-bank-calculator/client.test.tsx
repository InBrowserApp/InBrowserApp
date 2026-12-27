import { afterEach, test, expect, vi } from "vitest"
import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { calculate, example, type Input } from "./energy"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function run(input: Partial<Input> = {}, lang = "en") {
  return calculate({ ...example(lang), ...input }, lang)
}

test("compares different cell voltages after a single efficiency loss", () => {
  const { result: r, minimum } = run()
  expect(r?.stored.toString()).toBe("37")
  expect(r?.usable.toString()).toBe("29.6")
  expect(r?.perCharge.toString()).toBe("15.4")
  expect(r?.full.toString()).toBe("1")
  expect(r?.extra.toNumber()).toBeCloseTo(14.2 / 15.4, 12)
  expect(minimum?.toString()).toBe("10406")
  expect(run({ bank: "10405" }).result?.full.toNumber()).toBe(1)
  expect(run({ bank: "10406" }).result?.full.toNumber()).toBe(2)
})
test("handles direct energy ratings independently and ignores hidden fields", () => {
  const bank = { bankUnit: "Wh", bankWh: "38.5", bankV: "invalid" } as const
  expect(run(bank).result?.extra.isZero()).toBe(true)
  const device = { deviceUnit: "Wh", deviceWh: "15.4", deviceV: "" } as const
  expect(run(device).result?.full.toNumber()).toBe(1)
  const r = run({ ...device, ...bank })
  expect(r.minimum?.toString()).toBe("38.5")
  expect(r.result?.full.toString()).toBe("2")
})
test("can size the bank without a candidate and rounds the minimum Wh up", () => {
  const r = run({ bankUnit: "Wh", bankWh: "", efficiency: "90" })
  expect(r.minimum?.toString()).toBe("34.23")
  expect(r.result).toBeUndefined()
  expect(
    run({
      bankUnit: "Wh",
      bankWh: "34.22",
      efficiency: "90",
    }).result?.full.toNumber()
  ).toBe(1)
})
test("isolates invalid targets and rejects invalid capacities or losses", () => {
  const r = run({ target: "1.5" })
  expect(r.errors.target).toBe("whole")
  expect(r.minimum).toBeUndefined()
  expect(r.result?.full.toNumber()).toBe(1)
  expect(
    run({
      bank: "0",
      device: "-12",
      efficiency: "101",
      bankV: "1e3",
      deviceV: "1".repeat(13),
    }).errors
  ).toEqual({
    bank: "positive",
    device: "positive",
    efficiency: "range",
    bankV: "number",
    deviceV: "tooLong",
  })
  expect(run({ efficiency: "0" }).result).toBeUndefined()
})
test("accepts localized and fullwidth battery voltages", () => {
  for (const [lang, bankV] of [
    ["de", "3,7"],
    ["ar", "٣٫٧"],
    ["ja", "３．７"],
  ] as const) {
    expect(run({ bankV }, lang).result?.usable.toString()).toBe("29.6")
  }
})
test("keeps charge counts below the next full battery and copies the estimate", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  expect(screen.getByText("92.2%")).toBeDefined()
  click(m.example)
  expect(screen.getByText("10,406 mAh")).toBeDefined()
  const unit = screen.getByLabelText(m.bank + " · " + m.unit)
  unit.focus()
  change(m.bank + " · " + m.unit, "Wh")
  expect(document.activeElement).toBe(unit)
  expect(screen.queryByLabelText(m.bankV)).toBeNull()
  change(m.bank, "19.2499")
  expect(screen.getByText("> 99.9%")).toBeDefined()
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Estimated full charges: 0")
  )
  const summary = writeText.mock.calls[0]![0]
  expect(summary).toContain(m.bank + ": 19.2499 Wh")
  expect(summary).not.toContain(m.bankV)
  expect(summary).toContain(m.deviceV + ": 3.85")
  change(m.bank + " · " + m.unit, "mAh")
  expect(screen.getByDisplayValue("10000")).toBeDefined()
  change(m.bank, "")
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenLastCalledWith(
    expect.stringContaining(m.bankV + ": 3.7")
  )

  click(m.clear)
  expect(screen.queryByText(m.copy)).toBeNull()
})
