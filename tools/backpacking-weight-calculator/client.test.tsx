import { afterEach, expect, test, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import Calculator from "./client"
import { blank, calculate, example, formatWeight, readList } from "./gear"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("counts the pack in base weight and quantities in food but excludes worn clothing", () => {
  const rows = example(m, "en")
  const { totals } = calculate(rows, "en")
  expect(totals?.base.toNumber()).toBe(2100)
  expect(totals?.supplies.toNumber()).toBe(2500)
  expect(totals?.onBody.toNumber()).toBe(300)
  expect(totals?.loaded.toNumber()).toBe(4600)
  rows[4]!.type = "gear"
  rows[2]!.quantity = "0"
  expect(calculate(rows, "en").totals?.loaded.toNumber()).toBe(3900)
})

test("converts ounces and pounds before rounding and accepts local decimals", () => {
  const { totals } = calculate(
    [
      { ...blank(0), weight: "0,5", unit: "lb" },
      { ...blank(1), weight: "４", unit: "oz", quantity: "2" },
      { ...blank(2), weight: "1", unit: "kg", type: "supplies" },
    ],
    "de"
  )
  expect(totals?.base.toString()).toBe("453.59237")
  expect(formatWeight("de")(totals!.base, "lb")).toBe("1 lb")
  expect(formatWeight("de")(totals!.loaded, "kg")).toBe("1,454 kg")
  expect(
    formatWeight("en")(
      calculate([{ ...blank(0), weight: ".01" }], "en").totals!.base,
      "kg"
    )
  ).toBe("< 0.001 kg")
})

test("does not present incomplete totals or count skipped items", () => {
  const row = { ...blank(0), name: "Tent" }
  for (const weight of ["", "-10", "1,200", "2e4", "0"]) {
    const result = calculate([{ ...row, weight }, ...example(m, "en")], "en")
    expect(result.lines[0]!.error).toBe("weightError")
    expect(result.totals).toBeUndefined()
  }
  for (const quantity of ["", "-1", "1.3", "?", "1e9"])
    expect(calculate([{ ...row, quantity }], "en").lines[0]!.error).toBe(
      "quantityError"
    )
  expect(calculate([blank(0)], "en").totals).toBeUndefined()
  expect(
    calculate([{ ...row, quantity: "0" }], "en").totals?.loaded.isZero()
  ).toBe(true)
})

test("validates stored units and regenerates local row identifiers", () => {
  expect(
    readList(JSON.stringify([{ ...blank(0), unit: "kg/s" }]))
  ).toBeUndefined()
  expect(
    readList(JSON.stringify([blank(6), blank(6)]))?.map((r) => r.id)
  ).toEqual([0, 1])
})

const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
test("restores saved gear, clears a draft and undoes a deletion", () => {
  const removeItem = vi.fn()
  const setItem = vi.fn()
  vi.stubGlobal("localStorage", {
    getItem: () => JSON.stringify(example(m, "en")),
    setItem,
    removeItem,
  })
  render(<Calculator lang="en" messages={m} />)
  expect(screen.getByText("4.6 kg")).toBeDefined()
  click(m.remove + " 1")
  expect(screen.getByText("3.7 kg")).toBeDefined()
  click(m.undo)
  expect(screen.getByText("4.6 kg")).toBeDefined()
  expect(setItem).toHaveBeenCalledTimes(2)
  click(m.clear)
  expect(removeItem).toHaveBeenCalled()
  expect(screen.queryByDisplayValue(m.pack)).toBeNull()
  click(m.undo)
  expect(screen.getByDisplayValue(m.pack)).toBeDefined()
})

test("works without storage and leaves zero quantities off the copied checklist", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("localStorage", {
    getItem() {
      throw Error()
    },
    setItem() {
      throw Error()
    },
  })
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  click(m.example)
  expect(screen.getByText(m.unsaved)).toBeDefined()
  fireEvent.change(screen.getAllByLabelText(m.quantity)[1]!, {
    target: { value: "0" },
  })
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("3.4 kg"))
  expect(writeText.mock.calls[0]![0]).not.toContain(m.tent)
  fireEvent.change(screen.getAllByLabelText(m.each)[0]!, {
    target: { value: "-1" },
  })
  expect(screen.getByRole("alert").textContent).toBe(m.weightError)
  expect(screen.queryByText("3.4 kg")).toBeNull()
})

test("waits for a new item's weight without announcing an error while naming it", () => {
  vi.stubGlobal("localStorage", { getItem: () => null, setItem: vi.fn() })
  render(<Calculator lang="en" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.item), { target: { value: "Tent" } })
  expect(screen.queryByRole("alert")).toBeNull()
  expect(screen.getByText(m.incomplete)).toBeDefined()
  expect(screen.getByLabelText(m.each).getAttribute("aria-required")).toBe(
    "true"
  )
  fireEvent.change(screen.getByLabelText(m.each), { target: { value: "800" } })
  expect(screen.getByRole("status").textContent).toContain("0.8 kg")
  expect(screen.queryByText(m.incomplete)).toBeNull()
})
