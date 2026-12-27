import { afterEach, expect, test, vi } from "vitest"
import {
  cleanup,
  render,
  fireEvent,
  screen,
  within,
} from "@testing-library/react"
import Client from "./client"
import m from "./messages/en.json"
import {
  reference,
  example,
  calculate,
  settingFormatter,
  fields,
  options,
} from "./core/exposure"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("matches a two-stop aperture change", () => {
  const r = calculate(reference, example, "shutter")
  expect(r).toMatchObject({
    nearest: 1 / 500,
    value: 1 / 500,
    stops: 0,
    outside: false,
  })
  expect(r.ev).toBeCloseTo(Math.log2(8000), 10)
  expect(calculate(reference, example, "aperture").nearest).toBe(4)
  expect(calculate(reference, { ...example, aperture: 8 }, "iso").nearest).toBe(
    400
  )
})
test("selects by stops and reports signed brightness error", () => {
  const r = calculate(reference, { ...example, aperture: 5.6 }, "shutter")
  expect(r.nearest).toBe(1 / 250)
  expect(r.stops).toBeCloseTo(Math.log2(50 / 49), 10)
  const a = calculate(reference, { ...example, shutter: 1 / 250 }, "aperture")
  expect(a.value).toBeCloseTo(Math.sqrt(32), 10)
  expect(a.nearest).toBe(5.6)
  expect(a.stops).toBeCloseTo(r.stops, 10)
  expect(
    calculate(reference, { ...example, aperture: 11 }, "shutter").stops
  ).toBeLessThan(0.15)
})
test("handles limits and nominal settings without spurious warnings", () => {
  for (const key of fields) {
    for (const n of options[key]) {
      const s = { ...reference, [key]: n }
      expect(calculate(s, s, key)).toMatchObject({
        nearest: n,
        stops: 0,
        outside: false,
      })
    }
  }
  expect(
    calculate(reference, { ...example, iso: 102400 }, "shutter")
  ).toMatchObject({ outside: true, nearest: 1 / 8000 })
  expect(
    calculate(reference, { ...example, shutter: 1 / 8000, aperture: 32 }, "iso")
  ).toMatchObject({ outside: false, nearest: 102400 })
  expect(
    calculate(
      { ...reference, shutter: 1 },
      { ...example, shutter: 1 / 8000, aperture: 32 },
      "iso"
    )
  ).toMatchObject({ outside: true, nearest: 102400 })
})
test("formats camera settings using local decimal separators", () => {
  expect(settingFormatter("en")("shutter", 1 / 125)).toBe("1/125 s")
  expect(settingFormatter("fr")("aperture", 2.8)).toBe("f/2,8")
  expect(settingFormatter("de")("shutter", 0.6)).toBe("0,6 s")
  expect(settingFormatter("en")("iso", 12800)).toBe("ISO 12800")
})
function choose(label: string, value: string | number) {
  fireEvent.change(screen.getByLabelText(label), {
    target: { value: String(value) },
  })
}
test("switches controls, copies both sets, warns and resets", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  const status = within(screen.getByRole("status"))
  choose(m.solve, "iso")
  choose(m.target + " · " + m.aperture, "8")
  expect(status.getAllByText("ISO 400")).toHaveLength(2)
  choose(m.reference + " · ISO", 200)
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText.mock.calls[0]![0]).toContain("f/8 · 1/500 s · ISO 800")
  choose(m.solve, "aperture")
  choose(m.target + " · " + m.shutter, 30)
  screen.getByText(m.range)
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText.mock.calls[1]![0]).toContain(m.range)
  fireEvent.click(screen.getByText(m.reset))
  expect(screen.queryByText(m.range)).toBeNull()
  status.getByText("12.97")
})
test("isolates RTL exposure pairs", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="he" messages={m} />)
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText.mock.calls[0]![0]).toContain(
    "\u2066f/8 · 1/125 s · ISO 100\u2069"
  )
})

test("shows and copies a small nonzero EV and keeps equivalent shutter labels consistent", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  const status = within(screen.getByRole("status"))
  choose(m.reference + " · " + m.aperture, 1.8)
  choose(m.reference + " · " + m.shutter, 1.3)
  choose(m.reference + " · " + m.iso, 250)
  status.getByText("-0.0044")
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText.mock.calls[0]![0]).toContain("-0.0044")
  choose(m.reference + " · " + m.shutter, 0.25)
  choose(m.reference + " · " + m.iso, 125)
  choose(m.target + " · " + m.aperture, 1.8)
  choose(m.target + " · " + m.iso, 125)
  expect(status.getAllByText("1/4 s")).toHaveLength(2)
})
