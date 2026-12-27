import { afterEach, expect, test } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import { calculate, type Unit } from "./core/correction"
import Tool from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
function read(
  gravity: string,
  sample: string,
  calibration: string,
  unit: Unit = "°C",
  lang = "en"
) {
  return calculate(
    {
      gravity,
      sample: { text: sample, unit },
      calibration: { text: calibration, unit },
    },
    unit,
    lang
  )
}
test("matches a warm wort example and gives the same correction in both units", () => {
  // MoreBeer: 1.054 at 100 °F on a 68 °F instrument reads 1.059 to three decimals.
  expect(read("1.054", "100", "68", "°F").result?.sg.toFixed(3)).toBe("1.059")
  expect(read("1.050", "30", "20").result).toEqual({
    sg: 1.0526,
    change: 0.0026,
  })
  expect(read("1050", "86", "68", "°F").result).toEqual(
    read("1,050", "30", "20", "°C", "de").result
  )
  expect(read("1050", "10", "20").result).toEqual({
    sg: 1.0485,
    change: -0.0015,
  })
  expect(read("998", "0", "0").result).toEqual({ sg: 0.998, change: 0 })
  expect(read("１．０５０", "３０", "２０", "°C", "ja").result?.sg).toBe(1.0526)
})
test("separates blank fields from invalid or out-of-range readings", () => {
  for (const g of ["1.05001", "1e0", "1.3001", "899", "50"])
    expect(read(g, "25", "20").error).toBe(true)
  expect(read("900", "40", "20").result).toBeDefined()
  expect(read("1300", "104", "32", "°F").result).toBeDefined()
  for (const s of ["-1", "40.1", "1e1", "no"])
    expect(read("1", s, "20").sample.error).toBe(true)
  expect(read("1", "68", "31", "°F").calibration.error).toBe(true)
  expect(read("", "", "")).toMatchObject({
    error: false,
    sample: { error: false },
    calibration: { error: false },
    result: undefined,
  })
  expect(read("1", "20", "").result).toBeUndefined()
  expect(read("1", "", "20").result).toBeUndefined()
})
test("converts both inputs without accumulating rounding and recovers from errors", () => {
  const { container } = render(<Tool lang="en" messages={m} />)
  const field = (key: string) =>
    container.querySelector<HTMLInputElement>('[name="' + key + '"]')!
  const click = (label: string) =>
    fireEvent.click(screen.getByRole("button", { name: label }))
  const change = (key: string, value: string) =>
    fireEvent.change(field(key), { target: { value } })
  const status = () => screen.getByRole("status").textContent
  fireEvent.focus(field("gravity"))
  expect(field("gravity").selectionEnd).toBe(field("gravity").value.length)
  expect(status()).toContain("+0.0026")
  click("60 °F")
  expect(field("calibration").value).toBe("15.5556")
  const initial = status()
  click("°F")
  expect(field("sample").value).toBe("86")
  expect(field("calibration").value).toBe("60")
  expect(status()).toBe(initial)
  change("sample", "60")
  expect(status()).toContain("1.0500")
  change("sample", "31")
  expect(screen.getByRole("alert").textContent).toContain("32 °F")
  expect(status()).toBe("—")
  change("sample", "104.00001")
  click("°C")
  expect(screen.getByRole("alert").textContent).toContain("40 °C")
  expect(Number(field("sample").value)).toBeGreaterThan(40)
  change("sample", "-0.00001")
  click("°F")
  expect(Number(field("sample").value)).toBeLessThan(32)
  expect(screen.getByRole("alert").textContent).toContain("32 °F")
  click("°C")
  change("sample", "")
  expect(status()).toBe(m.empty)
  change("sample", "15")
  change("gravity", "9999")
  expect(screen.getByRole("alert").textContent).toBe(m.gravityError)
  click(m.reset)
  expect(status()).toContain("1.0526")
})
