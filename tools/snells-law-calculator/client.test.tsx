import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import Client from "./client"
import m from "./messages/en.json"
import { calculate, refract } from "./core/refraction"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("air to glass and the reverse path", () => {
  const a = refract(1, 1.5, 30)
  expect(a.refraction).toBeCloseTo(19.4712206345, 9)
  expect(a.critical).toBeUndefined()
  const b = refract(1.5, 1, a.refraction!)
  expect(b.refraction).toBeCloseTo(30, 10)
  expect(b.critical).toBeCloseTo(41.8103148958, 9)
})
test("distinguishes the critical ray from total internal reflection", () => {
  expect(refract(2, 1, 30).refraction).toBe(90)
  expect(refract(2, 1, 30.00001).refraction).toBeUndefined()
  expect(refract(2, 1, 29.99999).refraction).toBeLessThan(90)
  expect(refract(1, 1, 89.999999).refraction).toBe(89.999999)
  expect(refract(1.333, 1, 0).refraction).toBe(0)
})
test("localized inputs and bounds", () => {
  expect(
    calculate({ n1: "１，５", n2: "1", angle: "45" }, "de").result
  ).toEqual(refract(1.5, 1, 45))
  expect(calculate({ n1: "10", n2: "1", angle: "" }, "en").errors).toEqual({})
  for (const value of ["abc", "-1", "90", "1".repeat(129)]) {
    expect(
      calculate({ n1: value, n2: value, angle: value }, "en").errors
    ).toEqual({ n1: true, n2: true, angle: true })
  }
})
const change = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
test("swap, change preset and edit custom index", () => {
  render(<Client lang="en" messages={m} />)
  screen.getByText("19.471221°")
  screen.getByText(m.none)
  fireEvent.click(screen.getByText(m.swap))
  screen.getByText(/^41[.]81031489/)
  change(m.from, "water")
  expect((screen.getByLabelText(m.n1) as HTMLInputElement).value).toBe("1.333")
  change(m.from, "custom")
  expect(document.activeElement).toBe(screen.getByLabelText(m.n1))
  screen.getByText(m.empty)
  expect(screen.getByText(m.copy).closest("button")?.disabled).toBe(true)
  change(m.n1, "2")
  screen.getByText(m.grazing)
  change(m.angle + " (°)", "40")
  screen.getByText(m.tir)
  change(m.angle + " (°)", "90")
  screen.getByText(m.invalidAngle)
  expect(screen.queryByText(m.empty)).toBeNull()
  change(m.n2, "0")
  screen.getByText(m.invalidIndex)
  fireEvent.click(screen.getByText(m.reset))
  screen.getByText("19.471221°")
})
test.each(["en", "he"])("copies inputs and output in %s", async (lang) => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang={lang} messages={m} />)
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText.mock.calls[0]![0]).toContain(
    lang === "he" ? "\u206819.471221°\u2069" : "19.471221°"
  )
})

test("displayed critical angles round-trip for every denser preset", () => {
  render(<Client lang="de" messages={m} />)
  change(m.to, "air")
  for (const medium of ["water", "glass", "diamond"]) {
    change(m.from, medium)
    const shown = screen.getByText(m.critical).nextElementSibling!.textContent!
    change(m.angle + " (°)", shown.slice(0, -1))
    screen.getByText(m.grazing)
  }
  change(m.from, "air")
  change(m.angle + " (°)", "89,9999999")
  screen.getByText("89,9999999°")
  change(m.angle + " (°)", "-0")
  screen.getByText("0°")
})
