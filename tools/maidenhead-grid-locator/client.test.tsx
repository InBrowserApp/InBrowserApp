import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Locator from "./client"
import { convert, decode, path } from "./locator"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
test("encodes decimal coordinates and recovers normalized centers and bounds", () => {
  for (const length of [2, 4, 6, 8]) {
    const code = "FN31pr21".slice(0, length)
    expect(convert("41,7148; -72,727", length)).toEqual(decode(code))
    expect(convert(decode(code)!.center, length)).toEqual(decode(code))
  }
  expect(convert(" fn31PR ", 8)).toMatchObject({
    locator: "FN31pr",
    center: "41.7291667, -72.7083333",
    sw: "41.7083333, -72.75",
    ne: "41.75, -72.6666667",
  })
})
test("keeps internal edges north and east and caps outer limits", () => {
  expect(convert("-90, -180", 8)).toMatchObject({
    locator: "AA00aa00",
    sw: "-90, -180",
  })
  expect(convert("90, 180", 8)).toMatchObject({
    locator: "RR99xx99",
    ne: "90, 180",
  })
  expect(convert("0,0", 8)).toMatchObject({ locator: "JJ00aa00" })
  expect(convert("-0.000000000001,-0.000000000001", 8)).toMatchObject({
    locator: "II99xx99",
  })
  expect(convert("-0.0125,-0.025", 8)).toMatchObject({ locator: "II99xx77" })
  expect(convert("-0.012500001,-0.025000001", 8)).toMatchObject({
    locator: "II99xx66",
  })
})
test("rejects incomplete pairs and out-of-range coordinates", () => {
  expect(convert(" ", 6)).toBeNull()
  for (const code of [
    "A",
    "SS",
    "AA0",
    "AA33XY",
    "ABCDEF",
    "AA00aa0010",
    "AA00aa-1",
  ])
    expect(convert(code, 6)).toBe("invalidCode")
  for (const value of ["42", "-91,20", "12,181"])
    expect(convert(value, 6)).toBe("invalidPoint")
})
test("measures WGS84 center paths and flags ambiguous or missing bearings", () => {
  const route = path(decode("FN31pr")!, decode("IO91wm")!)
  expect(route.km).toBeCloseTo(5429.609736, 5)
  expect(route.bearing).toBeCloseTo(52.242152, 5)
  expect(path(decode("AA00")!, decode("JR09")!).multiple).toBe(true)
  expect(path(decode("AA00")!, decode("AA00")!)).toEqual({ km: 0 })
})
test("changes precision, copies a code and hides stale distances while correcting a locator", async () => {
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Locator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const edit = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  click(m.example)
  screen.getByText("FN31pr")
  screen.getByText("52.24°")
  edit(m.precision, "8")
  screen.getByText("FN31pr21")
  click(m.copy + " · " + m.locator)
  await vi.waitFor(() => expect(copy).toHaveBeenCalledWith("FN31pr21"))
  edit(m.other, "S")
  screen.getByText(m.invalidCode)
  expect(screen.queryByText(m.distance)).toBeNull()
  edit(m.input, "999,0")
  screen.getByText(m.invalidPoint)
  edit(m.input, "aa00")
  edit(m.other, "aa00")
  screen.getByText(m.same)
  edit(m.other, "JR09")
  screen.getByText(m.multiple)
  edit(m.input, "JR09ax09")
  edit(m.other, "JR09ax19")
  screen.getByText("0.03 m")
  click(m.clear)
  screen.getByText(m.prompt)
  edit(m.input, "0,0")
  screen.getByText("JJ00aa00")
  click(m.clear)
  click(m.example)
  screen.getByText("FN31pr")
})
