import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import { calculate, example } from "./landed"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function run(input: Partial<typeof example> = {}, lang = "en") {
  return calculate({ ...example, ...input }, lang)
}

test("spreads all paid goods and shipment charges across sellable units", () => {
  const r = run().result!
  expect(r.goods.toString()).toBe("2000")
  expect(r.fees.toString()).toBe("450")
  expect(r.total.toString()).toBe("2450")
  expect(r.unit.toString()).toBe("10")
  expect(r.before?.toString()).toBe("9.8")
  expect(r.increase?.toString()).toBe("0.25")
  expect(r.available.toString()).toBe("245")
})
test("treats omitted charges as zero but requires an explicit supplier price", () => {
  const r = run({ lost: "", freight: "", duty: "", other: "" }).result!
  expect(r.unit.toString()).toBe("8")
  expect(r.increase?.isZero()).toBe(true)
  expect(r.before).toBeUndefined()
  expect(run({ price: "" }).result).toBeUndefined()
  expect(run({ quantity: "" }).result).toBeUndefined()
})
test("a free shipment of samples has costs but no percentage baseline", () => {
  const r = run({ price: "0", lost: "0" }).result!
  expect(r.increase).toBeUndefined()
  expect(r.unit.toString()).toBe("1.8")
})
test("validates losses before division and does not discard invalid charges", () => {
  for (const lost of ["-1", "250", "251", "0.5"]) {
    const r = run({ lost })
    expect(r.errors.lost).toBe("lossError")
    expect(r.result).toBeUndefined()
  }
  const r = run({
    quantity: "0",
    price: "-1",
    duty: "1e5",
    freight: "2".repeat(19),
  })
  expect(r.errors).toEqual({
    quantity: "whole",
    price: "nonnegative",
    duty: "number",
    freight: "tooLong",
  })
  expect(run({ quantity: "25.5" }).errors.quantity).toBe("whole")
})
test("handles localized numbers and a very small increase on a large order", () => {
  expect(run({ price: "1,25" }, "de").result?.goods.toString()).toBe("312.5")
  expect(run({ price: "١٫٢٥" }, "ar").result?.goods.toString()).toBe("312.5")
  expect(run({ price: "１．２５" }, "ja").result?.goods.toString()).toBe(
    "312.5"
  )
  const r = run({
    quantity: "100000000000000000",
    price: "0.01",
    lost: "",
    freight: "0.01",
    duty: "",
    other: "",
  }).result!
  expect(r.increase?.toFixed()).toBe("0.00000000000000001")
})
test("copies the calculation and hides stale output after invalid input or clear", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  click(m.example)
  expect(screen.getByText("25%")).toBeDefined()
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Landed cost per sellable unit: 10")
  )
  fireEvent.change(screen.getByLabelText(m.lost), { target: { value: "250" } })
  expect(screen.getByRole("alert").textContent).toBe(m.lossError)
  expect(screen.queryByText("25%")).toBeNull()
  expect(screen.queryByText(m.copy)).toBeNull()
  click(m.clear)
  expect(screen.getByText(m.prompt)).toBeDefined()
})

test("retains freight in low unit costs on screen and in the copied summary", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  for (const [label, value] of [
    [m.quantity, "100000"],
    [m.price, "0.001"],
    [m.freight, "4"],
  ] as const) {
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  }
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  await screen.findByText(m.copied)
  for (const amount of ["0.00104", "4%", "104"]) {
    expect(screen.getByText(amount)).toBeDefined()
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining(amount))
  }
})
