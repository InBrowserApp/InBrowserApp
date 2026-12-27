import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Tool from "./client"
import { fit, sizes } from "./paper"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
test("uses the limiting side and rounds down at exact percent boundaries", () => {
  expect(fit(sizes.A4, sizes["US Letter"]).factor).toBe(0.9407)
  expect(fit(sizes["US Letter"], sizes.A4).factor).toBe(0.9726)
  expect(fit(sizes.A3, sizes.A4).factor).toBe(0.707)
  expect(fit(sizes["Half Letter"], sizes.Tabloid).factor).toBe(2)
  expect(sizes["ISO B5"]).toEqual([176, 250])
  expect(sizes["JIS B5"]).toEqual([182, 257])
})
test("preserves half-way millimeter values for display rounding", () => {
  expect(fit(sizes.A4, sizes["ISO B4"]).scaled[0]).toBe(249.585)
  expect(fit(sizes.A1, sizes.A8).scaled[0]).toBe(51.975)
})
test("every scale fits and another hundredth of a percent would overflow", () => {
  for (const a of Object.values(sizes)) {
    for (const b of Object.values(sizes)) {
      const { factor, scaled } = fit(a, b)
      expect(scaled[0] <= b[0] + 1e-9 && scaled[1] <= b[1] + 1e-9).toBe(true)
      expect(a.some((side, i) => side * (factor + 0.0001) > b[i]! + 1e-9)).toBe(
        true
      )
    }
  }
})
test("swaps original and target, toggles the diagram and copies a localized comparison", async () => {
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  const { container } = render(<Tool lang="de" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const select = (name: string, value: string) =>
    fireEvent.change(screen.getByRole("combobox", { name }), {
      target: { value },
    })
  const width = () =>
    Number(
      container.querySelector("rect[vector-effect]")!.getAttribute("width")
    )
  expect(width()).toBe(210)
  screen.getByText("94,07 %")
  click(m.preview)
  expect(width()).toBeCloseTo(197.547, 6)
  click(m.compare)
  click(m.swap)
  screen.getByText("97,26 %")
  select(m.original, "A3")
  select(m.target, "A4")
  screen.getByText("70,70 %")
  click(m.copy)
  await vi.waitFor(() =>
    expect(copy).toHaveBeenCalledWith(
      expect.stringContaining("A3 · 297 × 420 mm")
    )
  )
  expect(copy.mock.calls[0]![0]).toMatch(/70,70\s%/)
})
test("keeps width before height when copied into right-to-left text", async () => {
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Tool lang="he" messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  await vi.waitFor(() =>
    expect(copy).toHaveBeenCalledWith(
      expect.stringContaining("\u2066197.55 × 279.39 mm · 7.78 × 11 in\u2069")
    )
  )
})
