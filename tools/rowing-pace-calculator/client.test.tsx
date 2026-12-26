import {
  cleanup,
  render,
  fireEvent,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import { calculate } from "./pace"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function split(
  minutes: string,
  seconds: string,
  distance = "2000",
  lang = "en"
) {
  return calculate(
    distance,
    { source: "split", fields: { minutes, seconds } },
    lang
  )
}
test("matches Concept2 split and watts examples and their inverse", () => {
  expect(
    calculate(
      "2000",
      { source: "time", fields: { minutes: "7", seconds: "20" } },
      "en"
    ).result?.split
  ).toEqual({ minutes: "1", seconds: "50.0" })
  expect(split("2", "05").result?.power).toBe("179.2")
  expect(
    calculate("5000", { source: "power", watts: "179.2" }, "en").result
  ).toMatchObject({
    split: { minutes: "2", seconds: "5.0" },
    time: { minutes: "20", seconds: "50.0" },
  })
})
test("rounds tenths once, including halfway and minute carry", () => {
  expect(split("1", "4.1", "750").result?.time).toEqual({
    minutes: "1",
    seconds: "36.2",
  })
  expect(split("1", "59.9", "200").result?.time.seconds).toBe("48.0")
  expect(
    calculate(
      "2000",
      { source: "time", fields: { minutes: "7", seconds: "59.9" } },
      "en"
    ).result?.split
  ).toEqual({ minutes: "2", seconds: "0.0" })
  expect(split("0", "0.1", "1").result?.time.seconds).toBe("< 0.1")
  expect(split("100", "0").result?.power).toBe("< 0.1")
})
test("accepts local seconds, whole minutes and native numerals", () => {
  expect(split("1", "50,5", "2000", "de").result?.time.seconds).toBe("22,0")
  expect(split("٢", "٥", "٢٠٠٠", "ar").result?.power).toBe("179.2")
  expect(split("๒", "๕", "๒๐๐๐", "th").result?.power).toBe("179.2")
  expect(split("７５", "", "５００", "ja").result?.time.minutes).toBe("75")
})
test("distinguishes invalid input from empty fields", () => {
  expect(split("", "", "")).toEqual({ distanceError: false, invalid: false })
  expect(split("1", "60", "1.5")).toMatchObject({
    distanceError: true,
    invalid: true,
    minutesError: false,
    secondsError: true,
  })
  expect(split("1.2", "5").invalid).toBe(true)
  expect(split("0", "0").invalid).toBe(true)
  expect(split("1", "0.11", "100001")).toMatchObject({
    distanceError: true,
    invalid: true,
    minutesError: false,
    secondsError: true,
  })
  for (const watts of ["0", "-2", "1e3", "NaN", "1.01"])
    expect(calculate("500", { source: "power", watts }, "en").invalid).toBe(
      true
    )
})
test("keeps the last edited metric, copies goals, clears and restores the example", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const get = (name: string) =>
    within(screen.getByRole("group", { name })).getByLabelText(
      m.seconds
    ) as HTMLInputElement
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (field: HTMLElement, value: string) =>
    fireEvent.change(field, { target: { value } })
  change(get(m.split), "55")
  click("5000 m")
  expect(get(m.time).value).toBe("10.0")
  const power = screen.getByLabelText(m.power)
  change(power, "179.2")
  click("2000 m")
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    "Distance (m): 2000\nFinish time: 8:20.0\nPace per 500 m: 2:05.0\nPower (W): 179.2"
  )
  change(power, "-1")
  expect(screen.getByRole("alert").textContent).toBe(m.powerError)
  expect(get(m.time).value).toBe("")
  click(m.clear)
  expect(get(m.split).value).toBe("")
  click(m.example)
  expect(get(m.split).value).toBe("50.0")
})

test("rounds a power-derived 0.75 second effort up to eight tenths", () => {
  expect(
    calculate("9", { source: "power", watts: "4838.4" }, "en").result?.time
      .seconds
  ).toBe("0.8")
  expect(
    calculate("9", { source: "power", watts: "4838.5" }, "en").result?.time
      .seconds
  ).toBe("0.7")
})
test("editing minutes after a sub-tenth split drops the display marker", () => {
  render(<Calculator lang="en" messages={m} />)
  const time = within(screen.getByRole("group", { name: m.time }))
  const pace = within(screen.getByRole("group", { name: m.split }))
  fireEvent.change(time.getByLabelText(m.minutes), { target: { value: "0" } })
  fireEvent.change(time.getByLabelText(m.seconds), { target: { value: "0.1" } })
  expect(pace.getByDisplayValue("< 0.1")).toBeDefined()
  fireEvent.change(pace.getByLabelText(m.minutes), { target: { value: "2" } })
  expect(time.getByDisplayValue("8")).toBeDefined()
})
