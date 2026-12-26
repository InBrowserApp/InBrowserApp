import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import { calculate, duration, type Inputs } from "./uptime"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function run(overrides: Partial<Inputs> = {}, lang = "en") {
  return calculate(
    { target: "99.9", days: "30", minutes: "", ...overrides },
    lang
  )
}

test("uses exact days and preserves fractional seconds down to eight nines", () => {
  for (const [days, expected] of [
    ["1", "1 min 26.4 sec"],
    ["7", "10 min 4.8 sec"],
    ["30", "43 min 12 sec"],
    ["31", "44 min 38.4 sec"],
    ["365", "8 hr 45 min 36 sec"],
    ["366", "8 hr 47 min 2.4 sec"],
  ] as const)
    expect(duration(run({ days }).result!.allowed, "en")).toBe(expected)
  expect(
    duration(run({ days: "1", target: "99.999999" }).result!.allowed, "en")
  ).toBe("0.000864 sec")
  expect(duration(run({ target: "100" }).result!.allowed, "en")).toBe("0 sec")
})

test("distinguishes an omitted outage from zero and handles exact and exceeded limits", () => {
  expect(run().result?.actual).toBeUndefined()
  expect(run({ minutes: "0", target: "100" }).result?.actual).toEqual({
    used: 0,
    balance: 0,
    uptime: 1,
  })
  expect(run({ minutes: "43.2" }).result?.actual?.balance).toBe(0)
  expect(run({ minutes: "43.199" }).result?.actual?.balance).toBe(60000)
  const outage = run({ minutes: "45" }).result?.actual
  expect(outage?.balance).toBe(-108000000)
  expect(outage?.uptime).toBeCloseTo(0.998958333333333, 12)
  expect(run({ minutes: "43200", target: "0" }).result?.actual?.uptime).toBe(0)
})

test("accepts local digits and decimal separators without treating a group as a decimal", () => {
  const standard = run({ minutes: "43.2" })
  for (const [lang, target] of [
    ["en", "99.9%"],
    ["fr", "99,9 %"],
    ["tr", "%99,9"],
    ["ja", "９９．９％"],
    ["ar", "٩٩٫٩٪\u061c"],
  ] as const)
    expect(run({ target }, lang)).toEqual(run())
  expect(run({ target: "99,9", minutes: "43,2" }, "de")).toEqual(standard)
  expect(run({ target: "٩٩٫٩", days: "٣٠", minutes: "٤٣٫٢" }, "ar")).toEqual(
    standard
  )
  expect(run({ target: "９９．９", minutes: "４３．２" }, "ja")).toEqual(
    standard
  )
  expect(run({ target: "99.999" }, "de").errors.target).toBe("targetError")
})

test("validates each field independently and keeps the allowance on an invalid outage", () => {
  for (const target of ["-1", "99%%", "9%9", "100.01", "99.1234567", "1e1"])
    expect(run({ target }).errors.target).toBe("targetError")
  for (const days of ["0", "367", "2.5"])
    expect(run({ days }).errors.days).toBe("daysError")
  expect(run({ days: "", target: "" }).errors).toEqual({
    days: null,
    target: null,
    minutes: null,
  })
  for (const minutes of ["-2", "1.1234", "abc"])
    expect(run({ minutes }).errors.minutes).toBe("minutesError")
  expect(run({ minutes: "43200.001" })).toMatchObject({
    errors: { minutes: "tooLong" },
    result: { allowed: 2592000000 },
  })
})

test("updates the comparison, copies an outage summary and resets after errors", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  function change(label: string, value: string) {
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  }
  change(m.minutes, "45")
  expect(screen.getByText(m.excess)).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  expect(await screen.findByText(m.copied)).toBeTruthy()
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Over the limit by: 1 min 48 sec")
  )
  change(m.target, "99")
  expect(screen.getByText(m.remaining)).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: "99.999%" }))
  expect(screen.getByText("0.864 sec")).toBeTruthy()
  change(m.days, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.daysError)
  expect(screen.queryByText(m.copy)).toBeNull()
  fireEvent.click(screen.getByText(m.reset))
  expect(screen.getAllByText("43 min 12 sec")).toHaveLength(2)
  expect(screen.queryByText(m.measured)).toBeNull()
})

test("rounds actual availability once at a decimal midpoint", () => {
  const { result } = run({ days: "32", minutes: "138.699" })
  expect(result?.actual?.uptime).toBe(0.9969900390625)
})
