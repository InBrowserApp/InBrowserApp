import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { defaults, scale } from "./core/scale"
import TypeScaleCalculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const start = defaults("en")
test("computes both sides of the base and derives rem independently", () => {
  const settings = { ...start, above: 2, below: 1 }
  const sizes = scale(settings, "en")
  expect(sizes.rows).toEqual([
    { step: 2, px: "25", rem: "1.5625" },
    { step: 1, px: "20", rem: "1.25" },
    { step: 0, px: "16", rem: "1" },
    { step: -1, px: "12.8", rem: "0.8" },
  ])
  expect(sizes.css).toContain("--step--1: 0.8rem;")
  expect(scale({ ...settings, root: "20" }, "en").rows?.[1]).toEqual({
    step: 1,
    px: "20",
    rem: "1",
  })
})
test("exports decimal points even with localized input and preserves tiny steps", () => {
  expect(scale(defaults("de"), "de").css).toEqual(scale(start, "en").css)
  expect(
    scale({ ...start, ratio: "2", base: "1", root: "128", below: 8 }, "en").css
  ).toContain("--step--8: 0.00003052rem;")
})
test("incomplete or invalid settings yield no CSS", () => {
  expect(scale({ ...start, base: " " }, "en").css).toBeUndefined()
  expect(scale({ ...start, root: "0", base: "129", ratio: "1" }, "en")).toEqual(
    { errors: { root: "sizeError", base: "sizeError", ratio: "ratioError" } }
  )
  for (const ratio of ["1e3", "oops", "2.01"])
    expect(scale({ ...start, ratio }, "en").css).toBeUndefined()
})
const edit = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
test("changes steps, typeface and sample without including preview text in CSS", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<TypeScaleCalculator lang="en" messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: "1.5" }))
  edit(m.above, "1")
  edit(m.below, "0")
  edit(m.sample, "Headline")
  edit(m.font, "serif")
  const samples = screen.getAllByText("Headline")
  expect(samples).toHaveLength(2)
  expect(samples[0]?.style.fontFamily).toBe("serif")
  expect(samples[0]?.style.fontSize).toBe("24px")
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    ":root {\n  --step-1: 1.5rem;\n  --step-0: 1rem;\n}"
  )
})
test("caps the preview only, prevents stale copying and resets", () => {
  render(<TypeScaleCalculator lang="en" messages={m} />)
  edit(m.base, "128")
  expect(screen.getByText(m.limit)).toBeTruthy()
  expect(screen.getAllByText(m.example)[0]?.style.fontSize).toBe("96px")
  expect(screen.getByText("128px · 8rem")).toBeTruthy()
  edit(m.ratio, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.ratioError)
  expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
    "disabled",
    true
  )
  expect(screen.queryByRole("definition")).toBeNull()
  fireEvent.click(screen.getByText(m.reset))
  expect(screen.getByLabelText(m.base)).toHaveProperty("value", "16")
  expect(screen.getAllByText(m.example)).toHaveLength(7)
})

test("divides by the scale factor for smaller steps and preserves exact rem values", () => {
  const { rows, css } = scale({ ...start, base: "12.25", ratio: "1.4" }, "en")
  expect(rows?.find((row) => row.step === -1)).toEqual({
    step: -1,
    px: "8.75",
    rem: "0.546875",
  })
  expect(css).toContain("--step--1: 0.546875rem;")
})
test("matches a localized preset by value, even with trailing zeroes", () => {
  render(<TypeScaleCalculator lang="de" messages={m} />)
  edit(m.ratio, "1,250")
  expect(
    screen.getByRole("button", { name: "1,25" }).getAttribute("aria-pressed")
  ).toBe("true")
})
