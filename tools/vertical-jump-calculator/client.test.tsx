import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import Client from "./client"
import m from "./messages/en.json"
import { calculate, initial, type Method } from "./core/jump"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function solve(method: Method, x: Partial<typeof initial> = {}, lang = "en") {
  return calculate(method, { ...initial, ...x }, lang)
}
test("counts frame intervals, including a zero-based start", () => {
  const a = solve("frames").result!
  expect(a.seconds).toBe(0.5)
  expect(a.cm).toBeCloseTo(30.64578125, 10)
  expect(a.inches).toBeCloseTo(12.06526821, 7)
  expect(a.speed).toBeCloseTo(2.4516625, 10)
  expect(a.range?.[0]).toBeCloseTo(29.63276793, 7)
  expect(a.range?.[1]).toBeCloseTo(31.67582001, 7)
  expect(solve("frames", { start: "０", end: "６０" }).result).toEqual(a)
  expect(solve("frames", { start: "0", end: "1" }).result?.range?.[0]).toBe(0)
})
test("flight time in milliseconds or localized seconds", () => {
  const a = solve("time").result!
  expect(a.cm).toBe(solve("frames").result?.cm)
  expect(solve("time", { time: "0,5", timeUnit: "s" }, "de").result).toEqual(a)
  expect(a.range).toBeUndefined()
})
test("reach difference in cm and inches without inferring timing", () => {
  expect(solve("reach").result?.cm).toBe(55)
  expect(
    solve("reach", { unit: "in", standing: "90", jump: "110" }).result
  ).toMatchObject({
    cm: expect.closeTo(50.8, 10),
    inches: expect.closeTo(20, 10),
    seconds: undefined,
  })
})
test("only checks active measurements, handles empty and extreme values", () => {
  for (const start of [
    "1.2",
    "-1",
    "1e2",
    "9007199254740992",
    "９".repeat(500000),
  ]) {
    expect(solve("frames", { start }).errors.start).toBe("integer")
  }
  expect(solve("frames", { start: "200", fps: "0" }).errors).toEqual({
    fps: "positive",
    end: "order",
  })
  expect(solve("frames", { start: "" }).result).toBeUndefined()
  expect(solve("frames", { end: "" }).result).toBeUndefined()
  expect(solve("frames", { end: "100" }).errors.end).toBe("order")
  expect(solve("time", { time: "" }).result).toBeUndefined()
  expect(solve("time", { time: "1e190" }).limit).toBe(true)
  expect(solve("time", { time: "1e-20" }).limit).toBe(true)
  expect(solve("reach", { jump: "230" }).errors.jump).toBe("higher")
  expect(solve("reach", { jump: "" }).result).toBeUndefined()
  expect(solve("reach", { standing: "" }).result).toBeUndefined()
  expect(solve("reach", { fps: "-1" }).result?.cm).toBe(55)
})
function change(name: string, value: string) {
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
}
test("switches methods without losing measurements and resets focus", () => {
  render(<Client lang="en" messages={m} />)
  screen.getByText("30.65 cm · 12.07 in")
  change(m.end, "172")
  screen.getByText(/44.13 cm/)
  change(m.method, "time")
  change(m.timeUnit, "s")
  expect(screen.getByLabelText(m.time + " (s)")).toHaveProperty("value", "0.5")
  change(m.timeUnit, "ms")
  expect(screen.getByLabelText(m.time + " (ms)")).toHaveProperty("value", "500")
  screen.getByText("30.65 cm · 12.07 in")
  change(m.method, "reach")
  change(m.unit, "in")
  screen.getByText("55 cm · 21.65 in")
  change(m.unit, "cm")
  expect(screen.getByLabelText(m.standing + " (cm)")).toHaveProperty(
    "value",
    "230"
  )
  expect(screen.getByLabelText(m.jump + " (cm)")).toHaveProperty("value", "285")
  change(m.method, "frames")
  screen.getByText(/44.13 cm/)
  fireEvent.click(screen.getByText(m.reset))
  expect(document.activeElement).toBe(screen.getByLabelText(m.method))
  screen.getByText("30.65 cm · 12.07 in")
})
test("removes stale values while invalid and recovers", () => {
  render(<Client lang="en" messages={m} />)
  change(m.end, "100")
  screen.getByText(m.order)
  expect(screen.getByText(m.copy).closest("button")?.disabled).toBe(true)
  change(m.end, "")
  screen.getByText(m.empty)
  change(m.end, "101")
  screen.getByText(/0.00833 s/)
  change(m.fps, "1e-200")
  screen.getByText(m.limit)
})
test("isolates RTL measurements on copy", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="he" messages={m} />)
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText.mock.calls[0]![0]).toContain("\u206629.63–31.68 cm\u2069")
})

test("keeps reach precision and leaves unfinished fields editable", () => {
  render(<Client lang="fr" messages={m} />)
  change(m.method, "reach")
  change(m.standing + " (cm)", "225,75")
  change(m.jump + " (cm)", "")
  change(m.unit, "in")
  expect(screen.getByLabelText(m.jump + " (in)")).toHaveProperty("value", "")
  change(m.jump + " (in)", "100")
  screen.getByText(/28,25 cm/)
  change(m.unit, "cm")
  expect(screen.getByLabelText(m.standing + " (cm)")).toHaveProperty(
    "value",
    "225,75"
  )
  expect(screen.getByLabelText(m.jump + " (cm)")).toHaveProperty("value", "254")
})

test("rounds 34.925 cm consistently after switching units", () => {
  render(<Client lang="en" messages={m} />)
  change(m.method, "reach")
  change(m.unit, "in")
  change(m.standing + " (in)", "90")
  change(m.jump + " (in)", "103.75")
  screen.getByText("34.93 cm · 13.75 in")
  change(m.unit, "cm")
  screen.getByText("34.93 cm · 13.75 in")
  change(m.unit, "in")
  screen.getByText("34.93 cm · 13.75 in")
})
