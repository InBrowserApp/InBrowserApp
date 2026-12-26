import { afterEach, expect, test } from "vitest"
import { render, fireEvent, screen, cleanup } from "@testing-library/react"
import Client from "./client"
import m from "./messages/en.json"
import { calculate } from "./core/exposure"
const values = {
  focal: "20",
  aperture: "2.8",
  width: "36",
  pixels: "6000",
  pitch: "6",
}
afterEach(cleanup)
test("gets 6 micrometers and 13.9 s in either mode with localized f-numbers", () => {
  for (const [lang, aperture] of [
    ["ar", "٢.٨"],
    ["th", "๒.๘"],
    ["de", "f/２，８"],
    ["de", "2.8"],
  ] as const) {
    for (const method of ["sensor", "direct"] as const) {
      const r = calculate({ ...values, aperture }, method, lang).result!
      expect(r.pitch.toNumber()).toBe(6)
      expect(r.time.toNumber()).toBe(13.9)
      expect(r.settingSeconds).toBe(13)
    }
  }
})
test("compares unrounded times including fractional shutter boundaries and the 30 s cap", () => {
  const shot = (focal: string) =>
    calculate({ ...values, focal }, "direct", "en").result!
  expect(shot("27.8").settingSeconds).toBe(10)
  expect(shot("27.80001").settingSeconds).toBe(8)
  expect(shot("5").settingSeconds).toBe(30)
  expect(shot("556").settingSeconds).toBe(0.5)
  expect(shot("1112").reciprocal).toBe(4)
  expect(shot("1112.00001").reciprocal).toBe(5)
})
test("checks only active readings and leaves incomplete inputs blank", () => {
  for (const focal of ["0", "-1", "1e3", "x", "1".repeat(21)])
    expect(calculate({ ...values, focal }, "sensor", "en").errors.focal).toBe(
      "positive"
    )
  expect(
    calculate({ ...values, pixels: "1.5" }, "sensor", "en").errors.pixels
  ).toBe("whole")
  for (const field of ["width", "pixels", "focal", "aperture"])
    expect(calculate({ ...values, [field]: "" }, "sensor", "en")).toEqual({
      errors: {},
    })
})
test("presets update width only, modes retain edits, clear and restore focus", () => {
  render(<Client lang="en" messages={m} />)
  const click = (name: string) => fireEvent.click(screen.getByText(name))
  const edit = (index: number, value: string) =>
    fireEvent.change(screen.getAllByRole("textbox")[index]!, {
      target: { value },
    })
  screen.getByText("13.9 s")
  click("APS-C")
  screen.getByDisplayValue("23.5")
  screen.getByDisplayValue("6000")
  edit(3, "0")
  screen.getByText(m.whole)
  expect(screen.queryByText("13.9 s")).toBeNull()
  click(m.direct)
  screen.getByText("13.9 s")
  edit(0, "1112")
  screen.getByText("1/4 s")
  edit(0, "3000000")
  screen.getByText(m.faster)
  click(m.sensor)
  screen.getByText(m.whole)
  click(m.clear)
  expect(document.activeElement).toBe(screen.getAllByRole("textbox")[0])
  click(m.example)
  screen.getByText("13 s")
})
test("does not round an estimate up to the next shutter setting", () => {
  render(<Client lang="en" messages={m} />)
  const edit = (index: number, value: string) =>
    fireEvent.change(screen.getAllByRole("textbox")[index]!, {
      target: { value },
    })
  edit(0, "15")
  edit(1, "3.2")
  edit(2, "23.5")
  edit(3, "6240")
  screen.getByText("14.998 s")
  screen.getByText("13 s")
  edit(0, "20")
  edit(1, "3")
  edit(2, "39")
  edit(3, "6000")
  expect(screen.getAllByText("15 s")).toHaveLength(2)
})
