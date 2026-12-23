import {
  cleanup,
  render,
  screen,
  fireEvent,
  waitFor,
} from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import Tool from "./client"
import { calculate, type Temperature, type Length } from "./core/sound"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function run(
  t: string,
  n: string,
  unit: Length | "ms" = "m",
  lang = "en",
  temp: Temperature = "°C",
  target: Length = "m"
) {
  return calculate(
    { text: t, unit: temp },
    { text: n, unit },
    temp === "°C" ? "°F" : "°C",
    target,
    lang
  )
}
test("matches dry air reference values and converts one-way delay", () => {
  const result = run("20", "10")
  expect(result.temperature).toBe("68")
  expect(result.speed).toBeCloseTo(343.232, 3)
  expect(result.delay).toBe("29.134814")
  expect(run("68", "1000", "ms", "en", "°F", "ft").distance).toBe("1126.0892")
  expect(run("0", "1", "ft").distance).toBe("0.3048")
  expect(run("0", "0").speed).toBeCloseTo(331.32, 2)
  expect(run("0", "0").delay).toBe("0")
  expect(run("20", "1", "m", "en", "°C", "ft").distance).toBe("3.2808399")
})
test("keeps invalid or missing readings independent", () => {
  for (const n of ["-1", "1e3", "x", "1".repeat(21), "1,000"]) {
    expect(run("20", n).invalid.distance).toBe(true)
    expect(run("20", n, "ms").invalid.delay).toBe(true)
    expect(run("20", n).speed).not.toBeNull()
  }
  expect(run("20", "", "ms").distance).toBe("")
  expect(run("", "20", "ms").distance).toBe("")
  expect(run("", "20").delay).toBe("")
  expect(run("x", "11").invalid.temperature).toBe(true)
  expect(run("-50", "2").speed).not.toBeNull()
  expect(run("−50.1", "2").invalid.temperature).toBe(true)
  expect(run("212", "3", "m", "en", "°F").invalid.temperature).toBe(false)
  expect(run("213", "3", "m", "en", "°F").speed).toBeNull()
  expect(run("-58", "3", "m", "en", "°F").temperature).toBe("-50")
  expect(run("20", "-1", "ft").distance).toBe("-1")
})
test("handles localized decimals without guessing ambiguous thousands", () => {
  expect(run("20,5", "1,2", "m", "de").temperature).toBe("68,9")
  expect(run("20.5", "1.2", "m", "fr").delay).toContain(",")
  expect(run("20", "1.000", "m", "de").invalid.distance).toBe(true)
  expect(run("٢٠", "١٠", "m", "ar").speed).toBeCloseTo(343.23, 2)
})
test("editing the delay locks it across temperature and distance unit changes", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  const [t, d, ms] = screen.getAllByRole("textbox") as HTMLInputElement[]
  const edit = (element: HTMLElement, value: string) =>
    fireEvent.change(element, { target: { value } })
  const [air, length] = screen.getAllByRole("combobox")
  edit(ms!, "1000")
  edit(t!, "0")
  expect(d!.value).toBe("331.31675")
  edit(length!, "ft")
  edit(air!, "°F")
  expect(t!.value).toBe("32")
  expect(ms!.value).toBe("1000")
  edit(d!, "\u202e1\u202c")
  expect(d!.value).toBe("1")
  expect(ms!.value).not.toBe("1000")
  fireEvent.click(screen.getByText(m.copy))
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("Distance 1 ft")
    )
  )
  edit(d!, "-2")
  expect(screen.getByRole("alert").textContent).toBe(m.numberError)
  edit(t!, "")
  expect(screen.getByText(m.empty)).toBeTruthy()
  edit(t!, "500")
  expect(screen.getByText(m.tempError)).toBeTruthy()
  fireEvent.click(screen.getByText(m.reset))
  expect(ms!.value).toBe("29.134814")
})
test("out-of-range readings stay outside the displayed endpoints when switching scales", () => {
  expect(
    Number(run("212.0000001", "1", "m", "en", "°F").temperature)
  ).toBeGreaterThan(100)
  expect(Number(run("-50.00000001", "1").temperature)).toBeLessThan(-58)
})
