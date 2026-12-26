import { afterEach, expect, test, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { renderToString } from "react-dom/server"
import { calculate, fields, imperial, metric } from "./core/grid"
import Client from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const calc = (values: Partial<typeof metric>, lang = "en") =>
  calculate({ ...metric, ...values }, "metric", lang)
test("counts spaces across the perpendicular side and deducts cover at both ends", () => {
  const a = calc({}).result
  expect(a).toMatchObject({
    along: { span: 2890000, spaces: 15, bars: 16, cut: 3900000 },
    across: { span: 3890000, spaces: 20, bars: 21, cut: 2900000 },
    count: 37,
    total: 123300000,
  })
  const b = calc({ length: "3", width: "4" }).result
  expect(b?.along).toEqual(a?.across)
  expect(b?.total).toEqual(a?.total)
  expect(calculate(imperial, "imperial", "en").result).toMatchObject({
    count: 34,
    total: 6008000,
  })
})
test("rounds up only when the center span exceeds the limit", () => {
  expect(calc({ width: "３.１１" }).result?.along.bars).toBe(16)
  expect(calc({ width: "3,111" }, "de").result?.along.bars).toBe(17)
  expect(
    calc({ diameter: "๙.๙๙๙", width: "3.11" }, "th").result?.along.bars
  ).toBe(17)
  expect(calc({ width: "199.91" }).result?.along.bars).toBe(1000)
  expect(calc({ width: "199.911" }).message).toBe("limit")
})
test("checks every field, cover and overlapping bars", () => {
  for (const key of fields) {
    expect(calc({ [key]: "" }).message).toBe("empty")
    for (const value of ["0", "-1", "1.0001", "bad", "1000000"])
      expect(calc({ [key]: value }).errors.has(key)).toBe(true)
  }
  expect(calc({ width: "0.11" }).message).toBe("fit")
  expect(calc({ width: "0.12" }).message).toBe("fit")
  expect(calc({ spacing: "10" }).message).toBe("fit")
  expect(calc({ width: "0.121" }).result?.along.bars).toBe(2)
})
const client = <Client lang="en" messages={m} />
test.each(["en", "ar"])(
  "shows both cuts in the copied grid and clears obsolete output in %s",
  async (lang) => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal("navigator", { clipboard: { writeText } })
    render(<Client lang={lang} messages={m} />)
    screen.getByText(m.empty)
    fireEvent.click(screen.getByText(m.example))
    screen.getByText("16 × 3900 mm")
    screen.getByText("123.3 m")
    screen.getByText("≈ 192.667 mm")
    screen.getByRole("img", { name: m.view })
    fireEvent.click(screen.getByText(m.copy))
    await screen.findByText(m.copied)
    expect(writeText.mock.calls[0]?.[0]).toContain("21 × 2900 mm")
    const change = (label: string, value: string) =>
      fireEvent.change(screen.getByLabelText(label), { target: { value } })
    change(m.cover + " (mm)", "0")
    screen.getByText(m.invalid)
    expect(screen.queryByText(m.copy)).toBeNull()
    change(m.units, "imperial")
    fireEvent.click(screen.getByText(m.example))
    screen.getByText("13 × 236 in")
    screen.getByText("500 ft 8 in")
    fireEvent.click(screen.getByText(m.clear))
    screen.getByText(m.empty)
  }
)
test("keeps measurements entered before hydration", () => {
  const container = document.body.appendChild(document.createElement("div"))
  container.innerHTML = renderToString(client)
  for (const key of fields)
    fireEvent.change(container.querySelector('[name="' + key + '"]')!, {
      target: { value: metric[key] },
    })
  render(client, { container, hydrate: true })
  screen.getByText("123.3 m")
})
test("copies the parsed diameter without pasted direction controls", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(client)
  fireEvent.click(screen.getByText(m.example))
  fireEvent.change(screen.getByLabelText(m.diameter + " (mm)"), {
    target: { value: "\u202e12\u202c" },
  })
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText.mock.calls[0]?.[0]).toContain("Bar diameter: 12 mm")
})
