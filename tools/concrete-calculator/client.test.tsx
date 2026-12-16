import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { calculate, example, type Input } from "./core/concrete"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function calc(change: Partial<Input>, lang = "en") {
  return calculate({ ...example, ...change }, lang)
}
test("keeps bag thresholds exact even when volume displays identically", () => {
  const exact = calc({ yield: "20" }).result
  expect(exact?.rows[0]).toEqual({ unit: "m³", net: "1.2", order: "1.32" })
  expect(exact?.bags).toBe("66")
  const over = calc({ yield: "20", depth: "10.00001" }).result
  expect(over?.rows[0]).toEqual(exact?.rows[0])
  expect(over?.bags).toBe("67")
  expect(
    calc({
      length: "1",
      width: "3",
      depth: "36",
      yield: "0.6",
      extra: "0",
      units: {
        ...example.units,
        length: "yd",
        width: "ft",
        depth: "in",
        yield: "ft³",
      },
    }).result
  ).toMatchObject({ bags: "45", rows: [{}, { order: "1" }, { order: "27" }] })
})
test("uses diameter and quantity, preserves small values and accepts local digits", () => {
  expect(
    calc(
      {
        shape: "cylinder",
        diameter: "20",
        depth: "100",
        quantity: "٢",
        extra: "0",
        yield: "10",
      },
      "ar"
    ).result?.bags
  ).toBe("7")
  expect(
    calc({ shape: "cylinder", diameter: "20,5", depth: "100" }, "de").result
      ?.rows[0]?.net
  ).toBe("0,033")
  expect(
    calc({ length: "0.001", width: "0.001", depth: "0.1" }).result?.rows[0]?.net
  ).toBe("0.000000001")
})
test("handles incomplete fields and separates optional yield errors", () => {
  for (const quantity of ["0", "2.5"])
    expect(calc({ quantity }).errors.quantity).toBe("integer")
  for (const extra of ["-1", "101"])
    expect(calc({ extra }).errors.extra).toBe("percent")
  for (const length of ["-1", "0"])
    expect(calc({ length }).errors.length).toBe("positive")
  for (const length of ["1,000", "x", "1e3", "1234567890123"])
    expect(calc({ length }).errors.length).toBe("invalid")
  for (const key of ["extra", "quantity", "length", "width", "depth"])
    expect(calc({ [key]: "" }).result).toBeNull()
  expect(calc({ yield: "0" }).result?.rows[0]?.order).toBe("1.32")
})
test("edits dimensions, switches shapes, copies results and restores the example", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  change(m.yield, "20")
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Whole bags: 66")
  )
  change(m.yield, "-1")
  expect(screen.getByRole("alert").textContent).toBe(m.positive)
  expect(screen.getByText("1.32")).toBeTruthy()
  expect(screen.queryByText("66")).toBeNull()
  click(m.copy)
  expect(writeText).toHaveBeenLastCalledWith(
    expect.not.stringContaining(m.bags)
  )
  fireEvent.click(screen.getByLabelText(m.cylinder))
  change(m.diameter, "1")
  change(m.diameter + " · " + m.unit, "m")
  change(m.yield, "20")
  expect(screen.getByText("5")).toBeTruthy()
  click(m.clear)
  await waitFor(() =>
    expect(document.activeElement).toBe(screen.getByLabelText(m.diameter))
  )
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
  change(m.quantity, "3")
  click(m.clear)
  change(m.extra, "15")
  click(m.clear)
  click(m.example)
  expect(screen.getByText("1.32")).toBeTruthy()
  click(m.clear)
  change(m.width, "1")
  change(m.length, "4")
  expect(screen.getByRole("button", { name: m.clear })).toBeTruthy()
})
