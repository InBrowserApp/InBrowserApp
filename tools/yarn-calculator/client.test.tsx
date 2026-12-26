import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import { calculate, example } from "./yarn"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function run(input: Partial<typeof example> = {}, lang = "en") {
  return calculate({ ...example, ...input }, lang)
}

test("scales the weighed area and applies extra once before buying whole skeins", () => {
  const r = run().result!
  expect(r.base?.toString()).toBe("540")
  expect(r.planned.toString()).toBe("594")
  expect(r.skeins?.toString()).toBe("6")
  expect(r.distance?.toString()).toBe("1188")
  expect(r.left?.toString()).toBe("6")
})
test("does not round intermediate ratios or purchase an extra skein for an exact fit", () => {
  const exact = {
    width: "3",
    height: "7",
    weight: "10",
    wide: "21",
    long: "10",
    extra: "",
  }
  const r = run(exact).result!
  expect(r.planned.toString()).toBe("100")
  expect(r.skeins?.toString()).toBe("1")
  expect(r.left?.toString()).toBe("0")
  expect(run({ ...exact, long: "10.000001" }).result?.skeins?.toString()).toBe(
    "2"
  )
})
test("preserves useful results when label information is incomplete", () => {
  expect(run({ ball: "", length: "" }).result?.planned.toString()).toBe("594")
  expect(run({ ball: "" }).errors.ball).toBe("missing")
  expect(run({ ball: "0" }).result?.skeins).toBeUndefined()
  expect(run({ length: "-1" }).result?.skeins?.toString()).toBe("6")
  expect(run({ length: "-1" }).result?.distance).toBeUndefined()
})
test("local digits and matched dimension units give the same ratio", () => {
  expect(
    run(
      { width: "４", height: "４", wide: "３６", long: "４８" },
      "ja"
    ).result?.planned.toString()
  ).toBe("594")
  expect(run({ weight: "2,5" }, "de").result?.planned.toString()).toBe("297")
  expect(run({ weight: "٢٫٥" }, "ar").result?.planned.toString()).toBe("297")
})
test("identifies nonpositive dimensions and invalid allowances", () => {
  const r = run({
    width: "-1",
    height: "0",
    weight: "1e2",
    extra: "-1",
    long: "9".repeat(13),
  })
  expect(r.result).toBeUndefined()
  expect(r.errors).toEqual({
    width: "positive",
    height: "positive",
    weight: "number",
    extra: "nonnegative",
    long: "tooLong",
  })
})
test("copies yardage in the selected label unit and resets the example", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  fireEvent.change(screen.getByLabelText(m.unit), { target: { value: "yd" } })
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("1,188 yd"))
  fireEvent.change(screen.getByLabelText(m.ball), { target: { value: "" } })
  expect(screen.getByRole("alert").textContent).toBe(m.missing)
  expect(screen.queryByText(m.skeins)).toBeNull()
  expect(screen.getByText("594 g")).toBeDefined()
  click(m.clear)
  expect(screen.getByText(m.prompt)).toBeDefined()
  expect(screen.queryByText(m.copy)).toBeNull()
  click(m.example)
  expect(screen.getByText("1,188 m")).toBeDefined()
})

test("shows why a small excess requires another whole skein", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  function change(label: string, value: string) {
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  }
  change(m.width, "9.5")
  change(m.height, "9.8")
  change(m.weight, "6.7")
  change(m.wide, "119")
  change(m.long, "138")
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  await screen.findByText(m.copied)
  for (const value of ["1,300.01 g", "14", "99.99 g"]) {
    expect(screen.getByText(value)).toBeDefined()
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining(value))
  }
  change(m.wide, "9.5")
  change(m.long, "9.8")
  change(m.weight, "100")
  change(m.extra, "0")
  expect(screen.getByText("100 g")).toBeDefined()
  expect(screen.getByText("1")).toBeDefined()
  expect(screen.getByText("0 g")).toBeDefined()
})
