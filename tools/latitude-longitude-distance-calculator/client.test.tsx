import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import Client from "./client"
import { normalizePair, parsePair } from "@workspace/ui/lib/coordinate-pair"
import { measure } from "./core/distance"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function run(a: string, b: string) {
  return measure(parsePair(a), parsePair(b))
}
test("reads decimal pairs in latitude-first order and rejects out-of-range coordinates", () => {
  for (const p of [
    "−1.5, 2",
    "-1,5;2",
    "-١٫٥، ٢",
    "-1.5؛2",
    "-１.５，２",
    "-१.५, ๒",
  ])
    expect(parsePair(normalizePair(p))).toEqual({ lat: -1.5, lon: 2 })
  for (const p of ["91,0", "0,-181", "1,2,3", "1;", "x", "0xA,2"])
    expect(parsePair(p)).toBe("invalid")
  expect(parsePair(normalizePair("1⁰,2"))).toBe("invalid")
  expect(run("1,2", "")).toBeNull()
  expect(run("1,2", "3,200")).toBeNull()
})
test("uses WGS 84 and follows the shorter arc over the date line", () => {
  const east = run("0,0", "0,1")!
  expect(east.meters).toBeCloseTo(111319.490793, 5)
  expect(east.bearing).toBe(90)
  expect(east.midpoint?.lon).toBeCloseTo(0.5, 9)
  const west = run("0,-179", "0,179")!
  expect(west.meters).toBeCloseTo(2 * east.meters, 6)
  expect(west.bearing).toBe(270)
  expect(Math.abs(west.midpoint!.lon)).toBe(180)
  expect(run("51.5074,-0.1278", "48.8566,2.3522")!.meters).toBeCloseTo(
    343923.12,
    2
  )
})
test("distinguishes multiple shortest paths from coincident points", () => {
  expect(run("90,1", "90,50")).toEqual({ meters: 0 })
  expect(run("90,10", "-90,10")!.multiple).toBe(true)
  expect(run("50,0", "-50,179.8")!.multiple).toBe(true)
  expect(run("0,0", "0,179")!.multiple).toBe(false)
  expect(run("0,0", "0,180")!.meters).toBeCloseTo(20003931.4586, 3)
})
const fill = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
const click = (label: string) =>
  fireEvent.click(screen.getByRole("button", { name: label }))
test("swaps points, clears, restores and flags errors", () => {
  render(<Client lang="en" messages={m} />)
  fill(m.from, "0,0")
  fill(m.to, "0,1")
  expect(screen.getByLabelText(m.distance).textContent).toBe("111.31949 km")
  click(m.swap)
  screen.getByText("270°", { selector: "dd bdi" })
  fill(m.from, "0,0")
  screen.getByText(m.same)
  fill(m.to, "0,180")
  screen.getByText(m.multiple)
  fill(m.from, "91,0")
  screen.getByRole("alert")
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
  click(m.clear)
  screen.getByText(m.empty)
  expect(document.activeElement).toBe(screen.getByLabelText(m.from))
  click(m.example)
  screen.getByText("343.92312 km")
})
test("keeps tiny midpoint coordinates reusable and isolates RTL copy", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="he" messages={m} />)
  fill(m.from, "0,0")
  fill(m.to, "0,0.0000002")
  screen.getByText("0, 0.0000001")
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u20660, 0.0000001\u2069")
  )
  fill(m.to, "0,0.000000001")
  screen.getByText("0, 0")
})

test("keeps signed Arabic coordinates in latitude-first order in the field and clipboard", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="ar" messages={m} />)
  fill(m.from, "\u061c-١٫٥، ٢")
  screen.getByDisplayValue("-1.5, 2")
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u2066-1.5, 2\u2069")
  )
})
