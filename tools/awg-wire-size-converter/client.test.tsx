import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import { chart, convertInput, dimensions, lookup, precision } from "./core/wire"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("matches published AWG dimensions and round-trips the whole chart", () => {
  expect(chart).toHaveLength(44)
  expect(chart[0]).toMatchObject({ awg: "4/0", mm: expect.closeTo(11.684, 8) })
  expect(chart[39]).toMatchObject({ awg: "36", inch: 0.005 })
  expect(chart[15]).toMatchObject({
    awg: "12",
    mm: expect.closeTo(2.053, 3),
    area: expect.closeTo(3.309, 3),
  })
  for (const row of chart)
    for (const key of dimensions) {
      expect(lookup(key, row[key].toPrecision(precision), "en")).toBe(row)
      expect(lookup(key, String(row[key]), "en")).toBe(row)
    }
})
test("uses the smallest absolute difference in the input unit", () => {
  expect(lookup("area", "  ", "en")).toBe("empty")
  // One wire can have different nearest neighbors by diameter and by area.
  const diameter = 1.942
  const area = (Math.PI * diameter ** 2) / 4
  expect(lookup("mm", String(diameter), "en")).toMatchObject({ awg: "12" })
  expect(lookup("area", String(area), "en")).toMatchObject({ awg: "13" })
  expect(lookup("area", "2,5", "de")).toMatchObject({ awg: "13" })
  expect(lookup("mm", "2.5", "en")).toMatchObject({ awg: "10" })
  expect(lookup("inch", "0.005", "en")).toMatchObject({ awg: "36" })
  for (const raw of ["0", "-1", "1,000", "oops"])
    expect(lookup("mm", raw, "en")).toBe("invalid")
  for (const raw of ["0.01", "12"])
    expect(lookup("mm", raw, "en")).toBe("range")
})

test("changes units using the match and removes stale results on invalid input", () => {
  render(<Client lang="en" messages={m} />)
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  screen.getByText("12 AWG")
  change("AWG", "36")
  change(m.from, "inch")
  const inches = screen.getByLabelText("in") as HTMLInputElement
  expect(inches.getAttribute("aria-description")).toBe(m.inch)
  expect(inches.value).toBe("0.005")
  change("in", "")
  screen.getByText(m.empty)
  change("in", "-1")
  screen.getByText(m.invalid)
  expect(screen.queryByText(m.copy)).toBeNull()
  change("in", "2")
  screen.getByText(m.range)
  change(m.from, "area")
  change("mm²", "2.5")
  screen.getByText("13 AWG")
  change(m.from, "awg")
  screen.getByText("13 AWG")
  change(m.from, "mm")
  change("mm", "")
  change(m.from, "awg")
  screen.getByText("13 AWG")
})

test.each(["en", "ar", "he"])(
  "copies the measurement and resets feedback (%s)",
  async (lang) => {
    const writeText = vi.fn()
    vi.stubGlobal("navigator", { clipboard: { writeText } })
    render(<Client lang={lang} messages={m} />)
    fireEvent.change(screen.getByLabelText(m.from), {
      target: { value: "area" },
    })
    const field = screen.getByLabelText("mm²")
    fireEvent.change(field, { target: { value: "2.5" } })
    fireEvent.click(screen.getByText(m.copy))
    await screen.findByText(m.copied)
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining(
        lang === "en"
          ? "2.5 mm²\nClosest wire size: 13 AWG"
          : "\u20662.5 mm²\u2069\nClosest wire size: \u206613 AWG\u2069"
      )
    )
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("Cross-sectional area (mm²): 2.624")
    )
    fireEvent.change(field, { target: { value: "2.51" } })
    screen.getByText(m.copy)
  }
)
test("keeps actual measurements separate from nominal gauge dimensions", () => {
  render(<Client lang="en" messages={m} />)
  const switchTo = (value: string) =>
    fireEvent.change(screen.getByLabelText(m.from), { target: { value } })
  const field = () => screen.getByRole("textbox") as HTMLInputElement
  const enter = (value: string) =>
    fireEvent.change(field(), { target: { value } })
  switchTo("mm")
  enter("2.500")
  switchTo("inch")
  expect(Number(field().value)).toBeCloseTo(2.5 / 25.4, 9)
  switchTo("mm")
  expect(field().value).toBe("2.500")
  enter("13")
  switchTo("inch")
  screen.getByText(m.range)
  switchTo("mm")
  expect(field().value).toBe("13")
  enter("bad")
  switchTo("inch")
  screen.getByText(m.empty)
  switchTo("mm")
  expect(field().value).toBe("bad")
  switchTo("area")
  enter("2.5")
  switchTo("awg")
  switchTo("area")
  expect(field().value).toBe("2.5")
  switchTo("mm")
  expect(Number(field().value)).toBeCloseTo(Math.sqrt(10 / Math.PI), 8)
  enter("1e300")
  switchTo("area")
  screen.getByText(m.empty)
})

test("switching units preserves the chart boundaries even for rounded input", () => {
  for (const row of [chart[0]!, chart[43]!])
    for (const source of dimensions)
      for (const target of dimensions) {
        const label = row[source].toPrecision(precision)
        expect(lookup(source, label, "en", target)).toBe(row)
        const converted = convertInput(source, label, target, "en")
        expect(lookup(target, converted, "en")).toBe(row)
      }
})
