import { afterEach, expect, test, vi } from "vitest"
import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import Client from "./client"
import { example, estimate, type Field } from "./core/sod"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function calc(changes: Partial<Record<Field, string>>, lang = "en") {
  return estimate({ ...example("m"), ...changes }, "area", lang)
}

test("compares individual rolls and whole pallets after adding cuts", () => {
  expect(calc({ price: "3.5" }).result).toEqual({
    target: "105",
    rolls: "105",
    full: "2",
    loose: "25",
    pallets: "3",
    quantity: "120",
    mixed: { surplus: "0", cost: "367.5" },
    whole: { surplus: "15", cost: "420" },
  })
})
test("rounds only once, even at decimal pallet boundaries", () => {
  const input = { area: "4,8", coverage: "0,42", pack: "12" }
  expect(calc(input, "de").result).toMatchObject({
    target: "5,04",
    pallets: "1",
    rolls: "12",
    loose: "0",
    whole: { surplus: "0" },
  })
  expect(calc({ ...input, area: "4,80000000001" }, "de").result).toMatchObject({
    pallets: "2",
    rolls: "13",
  })
  expect(
    calc({ area: "＋０．２８", coverage: "0.01", extra: "", pack: "28" }).result
      ?.rolls
  ).toBe("28")
})
test("requires usable measurements, a whole pack and nonnegative prices", () => {
  expect(
    calc({ area: "", extra: "-2", pack: "1.3", coverage: "0", price: "-4" })
  ).toEqual({
    errors: {
      extra: "negative",
      pack: "integer",
      coverage: "positive",
      price: "negative",
    },
  })
  for (const area of ["1e4", "120,000", "1234567890123", "invalid"])
    expect(calc({ area }).errors.area).toBe("invalid")
  expect(
    estimate({ ...example("m"), width: "" }, "rectangle", "en").result
  ).toBeUndefined()
})
test("keeps unit drafts separate and copies the active rectangle estimate", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const edit = (name: RegExp, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  edit(/Lawn area/, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.positive)
  click(m.rectangle)
  edit(/^Length /, "3")
  edit(/^Width /, "4")
  edit(/^Price/, "2")
  click("ft²")
  expect(screen.getByText("117")).toBeTruthy()
  click("m²")
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText.mock.calls[0]![0]).toContain("Rolls needed: 13")
  expect(writeText.mock.calls[0]![0]).toContain("Cost at roll price: 80")
  edit(/^Price/, "0")
  expect(screen.getAllByText(m.cost)).toHaveLength(2)
  click(m.copy)
  await screen.findByText(m.copied)
  expect(
    writeText.mock.calls[1]![0].match(/Cost at roll price: 0/g)
  ).toHaveLength(2)
  click(m.reset)
  expect(screen.getByText("105")).toBeTruthy()
  expect(screen.queryByText(m.cost)).toBeNull()
})
test("isolates left-to-right values for RTL clipboard output", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="he" messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  await screen.findByText(m.copied)
  expect(writeText.mock.calls[0]![0]).toContain("\u2066105 m²\u2069")
})
test("keeps tiny targets visible and checks digits before normalization", () => {
  expect(
    estimate(
      {
        ...example("m"),
        length: "0.00000000001",
        width: "0.00000000001",
        extra: "0",
      },
      "rectangle",
      "en"
    ).result?.target
  ).toBe("0.0000000000000000000001")
  expect(calc({ area: ".123456789012", extra: "0" }).result?.target).toBe(
    "0.123456789012"
  )
  expect(calc({ area: "１".repeat(1000) }).errors.area).toBe("invalid")
})
