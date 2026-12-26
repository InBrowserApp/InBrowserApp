import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import { calculate, defaults, example, type Options } from "./fabric"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function run(
  input: Partial<typeof example> = {},
  options: Partial<Options> = {},
  lang = "en"
) {
  return calculate({ ...example, ...input }, { ...defaults, ...options }, lang)
}
test("uses the chart dimensions and adds the allowance twice to each axis", () => {
  expect(run().result).toEqual({
    cut: ["16 × 14 in", "40.64 × 35.56 cm"],
    design: ["10 × 8 in", "25.4 × 20.32 cm"],
    w: 1,
    h: 0.875,
    inset: 0.1875,
  })
  expect(run({ count: "28" }, { over: "2" }).result).toEqual(run().result)
  expect(run({ count: "28" }).result?.design[0]).toBe("5 × 4 in")
})
test("rounds cuts upward independently from the unrounded measurements", () => {
  const result = run({
    width: "1",
    height: "2",
    count: "14",
    margin: "0",
  }).result
  expect(result?.cut).toEqual(["0.08 × 0.15 in", "0.19 × 0.37 cm"])
  expect(result?.design).toEqual(["0.07 × 0.14 in", "0.18 × 0.36 cm"])
  expect(result?.inset).toBe(0)
  expect(result?.h).toBe(1)
})
test("handles exact boundaries and fractional metric margins", () => {
  expect(run({ margin: "7.62" }, { unit: "cm" }).result?.cut).toEqual([
    "40.64 × 35.56 cm",
    "16 × 14 in",
  ])
  expect(run({ margin: "1.001" }, { unit: "cm" }).result?.cut).toEqual([
    "27.41 × 22.33 cm",
    "10.79 × 8.79 in",
  ])
})
test("accepts localized counts, margins and native digits", () => {
  expect(run({ margin: "7,62" }, { unit: "cm" }, "de").result?.cut[0]).toBe(
    "40,64 × 35,56 cm"
  )
  expect(run({ count: "١٤", height: "١١٢" }, {}, "ar").result?.w).toBe(1)
  expect(
    run({ width: "１４０", count: "１４．０" }, {}, "ja").result?.cut[0]
  ).toBe("16 × 14 in")
})
test("distinguishes missing, malformed and out-of-range fields", () => {
  expect(
    run({ width: "1.5", height: "0", count: "-1", margin: "-2" }).errors
  ).toEqual({
    width: "whole",
    height: "whole",
    count: "positive",
    margin: "nonnegative",
  })
  expect(run({ width: "1,000" }).errors.width).toBe("number")
  expect(run({ margin: "" })).toEqual({ errors: {} })
})
test("copies both sizes, removes stale results and restores the sample", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    "Width × height\nMinimum fabric cut: 16 × 14 in / 40.64 × 35.56 cm\nStitched area: 10 × 8 in / 25.4 × 20.32 cm"
  )
  fireEvent.change(screen.getByLabelText(m.count), { target: { value: "0" } })
  expect(screen.getByRole("alert").textContent).toBe(m.positive)
  expect(screen.queryByText("16 × 14 in")).toBeNull()
  click(m.clear)
  expect(screen.getByText(m.prompt)).toBeDefined()
  click(m.example)
  expect(screen.getByText("16 × 14 in")).toBeDefined()
})

test("rejects oversized fields before extreme ratios can produce infinite dimensions", () => {
  const { errors, result } = run({
    width: "1" + "0".repeat(308),
    count: "0." + "0".repeat(24) + "1",
  })
  expect(errors).toEqual({ width: "tooLong", count: "tooLong" })
  expect(result).toBeUndefined()
  expect(run({ width: "1".repeat(24) }).result?.cut[0]).not.toContain("∞")
})
