import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import { expect, test, afterEach, vi } from "vitest"
import { calculate, initial } from "./core/compression"
import Client from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
test("keeps cylinder, gasket and crown contributions separate", () => {
  const v = initial("de", true)
  const r = calculate(v, "mm", "dish", "below", "de").result!
  expect(r.ratio.toFixed(4)).toBe("9.7478")
  expect(r.clearance.toFixed(3)).toBe("57.106")
  expect(r.seal.toFixed(4)).toBe("5.9447")
  v.bore.text = "８６"
  v.thickness = { text: "0,04", unit: "in" }
  const dome = calculate(v, "mm", "dome", "above", "de").result!
  expect(dome.crown.toNumber()).toBe(-5)
  expect(dome.offset.eq(r.offset.neg())).toBe(true)
  expect(dome.seal.div(r.seal).toNumber()).toBeCloseTo(1.016, 12)
})
test("handles local digits, rejects invalid or missing dimensions", () => {
  const v = initial("ar", true)
  v.deck.text = "٠.٢"
  expect(
    calculate(v, "mm", "dish", "below", "ar").result!.ratio.toFixed(2)
  ).toBe("9.75")
  for (const text of ["", "1e5", "-1", "0", "12345678901234567", "bad"]) {
    v.thickness.text = text
    const r = calculate(v, "mm", "dish", "below", "ar")
    expect(r.result).toBeUndefined()
    expect(r.errors.thickness).toBe(text ? "positive" : undefined)
  }
})
test("switches units without drifting and recovers from nonpositive clearance", async () => {
  render(<Client lang="en" messages={m} />)
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  const ratio = () =>
    screen.getByRole("status").querySelector("strong")?.textContent
  expect(ratio()).toBe("9.75:1")
  change(m.unit, "in")
  change(m.shape, "dome")
  expect(ratio()).toBe("11.60:1")
  change(m.position, "above")
  expect(ratio()).toBe("12.16:1")
  change(m.crown + " (cc)", "60")
  expect(screen.getByText(m.invalid)).toBeTruthy()
  expect(screen.getByText(m.copy).closest("button")!.disabled).toBe(true)
  change(m.crown + " (cc)", "-5")
  expect(screen.getByText(m.nonnegative)).toBeTruthy()
  change(m.crown + " (cc)", "0")
  change(m.deck + " (in)", "0")
  expect(ratio()).toBe("10.81:1")
  expect(screen.getAllByText("0 cc")).toHaveLength(2)
  change(m.deck + " (in)", "0.00001")
  expect(screen.getByText("-0.00148 cc")).toBeTruthy()
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(screen.getByText(m.example))
  await Promise.resolve()
  expect(document.activeElement).toBe(screen.getByLabelText(m.bore + " (mm)"))
  expect(ratio()).toBe("9.75:1")
})

test("isolates signed volumes in right-to-left clipboard text", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  try {
    render(<Client lang="he" messages={m} />)
    fireEvent.change(screen.getByLabelText(m.shape), {
      target: { value: "dome" },
    })
    fireEvent.click(screen.getByText(m.copy))
    await screen.findByText(m.copied)
    expect(writeText).toHaveBeenCalledWith(
      expect.stringMatching(/\u2066\u200e?-5\.00 cc\u2069/)
    )
  } finally {
    vi.unstubAllGlobals()
  }
})

test("allows a flat head with the chamber in the piston bowl", () => {
  const v = initial("en", true)
  v.chamber.text = "0"
  v.crown.text = "25"
  expect(
    calculate(v, "mm", "dish", "below", "en").result!.ratio.toFixed(2)
  ).toBe("16.56")
  v.chamber.text = "-1"
  expect(calculate(v, "mm", "dish", "below", "en").errors.chamber).toBe(
    "nonnegative"
  )
})
test("cancels gasket volume exactly against piston protrusion", () => {
  const v = initial("en", true)
  v.bore.text = "51"
  v.gasket.text = "56.1"
  v.deck.text = "1.21"
  v.crown.text = "45"
  expect(calculate(v, "mm", "dome", "above", "en").invalid).toBe(true)
  v.deck.text = "1.20999"
  expect(
    calculate(v, "mm", "dome", "above", "en").result!.clearance.gt(0)
  ).toBe(true)
})
