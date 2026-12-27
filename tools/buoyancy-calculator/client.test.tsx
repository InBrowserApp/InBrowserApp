import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import Client from "./client"
import { calculate, example, initial } from "./core/buoyancy"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("full immersion and equilibrium displace different amounts", () => {
  const r = calculate(example, initial, "en").result!
  expect(r.force.toNumber()).toBe(49.03325)
  expect(r.displaced.toNumber()).toBe(5)
  expect(r.floating!.balance.toNumber()).toBe(29.41995)
  expect(r.floating!.fraction.toNumber()).toBe(60)
})
test("compares exact quantities across units at neutral buoyancy", () => {
  for (const [mass, state] of [
    ["２９９，９９９", "floats"],
    ["300", "neutral"],
    ["300,00000001", "sinks"],
  ] as const) {
    const r = calculate(
      { mass, volume: "0,0003", density: "1000" },
      { mass: "g", volume: "m³" },
      "de"
    ).result!
    expect(r.state).toBe(state)
  }
})
test("rejects malformed values even for optional mass", () => {
  for (const mass of ["0", "-1", "2e3", "un", "1".repeat(16), "9".repeat(49)]) {
    expect(calculate({ ...example, mass }, initial, "en").errors).toEqual([
      "mass",
    ])
  }
  expect(
    calculate({ ...example, density: "" }, initial, "en").result
  ).toBeUndefined()
})
test.each(["en", "he"])(
  "presets, release states, reset and copy in %s",
  async (lang) => {
    const writeText = vi.fn()
    vi.stubGlobal("navigator", { clipboard: { writeText } })
    render(<Client lang={lang} messages={m} />)
    const edit = (label: string, value: string) =>
      fireEvent.change(screen.getByLabelText(label), { target: { value } })
    const click = (name: string) =>
      fireEvent.click(screen.getByRole("button", { name }))
    screen.getByText("60 %")
    edit(m.volume, "")
    screen.getByText(m.empty)
    edit(m.volumeUnit, "cm³")
    edit(m.volume, "5000")
    edit(m.mass, "")
    screen.getByText(m.optional)
    edit(m.mass, "5")
    screen.getByText(m.equal)
    click(m.sea)
    screen.getByText("5.125 kg")
    click(m.fresh)
    edit(m.mass, "6")
    screen.getByText(m.down)
    edit(m.mass, "0")
    screen.getByRole("alert")
    edit(m.mass, "4.9999999999999")
    screen.getByText("< 100 %")
    edit(m.volume, "0.00000001")
    screen.getByText(
      (1e-11).toLocaleString(lang, { notation: "scientific" }) + " kg"
    )
    edit(m.volume, "100000000000000")
    screen.getByText("1E11 kg")
    click(m.reset)
    expect(document.activeElement).toBe(screen.getByLabelText(m.volume))
    click(m.copy)
    await screen.findByText(m.copied)
    expect(writeText.mock.calls[0]![0]).toContain("29.41995 N")
  }
)
