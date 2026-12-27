import { it, expect } from "vitest"
import { calculate, changeMode, example } from "./cooper"
it("uses 12 minutes for all split times", () => {
  expect(calculate(example, "en").result).toEqual({
    meters: 2400,
    total: "2,400 m",
    estimate: "42.4 mL/kg/min",
    paceKm: "5:00",
    paceMi: "8:03",
    lapTime: "2:00",
  })
})
it("rounds the distance once, converts units and keeps the same track result", () => {
  const input = { ...example, distance: "１,５", unit: "mi" as const }
  const r = calculate(input, "fr").result!
  expect(r.meters).toBe(2414)
  const track = changeMode(input, r.meters, "track", "fr")
  expect(track).toMatchObject({ laps: "6", extra: "14" })
  for (const unit of ["km", "m", "mi"] as const)
    expect(calculate(changeMode(track, 2414, unit, "fr"), "fr").result).toEqual(
      r
    )
})
it("handles partial laps and blank remainders", () => {
  const track = { ...example, track: true, laps: "6" }
  expect(calculate({ ...track, extra: "" }, "en").result?.meters).toBe(2400)
  expect(calculate({ ...track, extra: "99.5" }, "en").result?.meters).toBe(2500)
  expect(calculate({ ...track, laps: "" }, "en").result).toBeUndefined()
  for (const laps of ["-1", "2.3", "abc"])
    expect(calculate({ ...track, laps }, "en").errors.laps).toBe("lapError")
  for (const extra of ["-1", "400", "abc"])
    expect(calculate({ ...track, extra }, "en").errors.extra).toBe("extraError")
  expect(calculate({ ...track, laps: "13" }, "en").errors.laps).toBe("range")
})
it("does not return a numerical zero or accept impossible results", () => {
  const run = (distance: string) => calculate({ ...example, distance }, "en")
  expect(run("505").result?.estimate).toBe("< 0.1 mL/kg/min")
  expect(run("5000").result?.meters).toBe(5000)
  for (const x of ["0", "504", "1e4", "5001", "bad"])
    expect(run(x).errors.distance).toBe("range")
  expect(run("").result).toBeUndefined()
  expect(
    changeMode({ ...example, distance: "2.4" }, undefined, "km", "en").distance
  ).toBe("2.4")
})
