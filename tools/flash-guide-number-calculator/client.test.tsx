import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import { calculate, example, defaults } from "./flash"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function run(
  input: Partial<typeof example> = {},
  settings: Partial<typeof defaults> = {},
  lang = "en"
) {
  return calculate({ ...example, ...input }, { ...defaults, ...settings }, lang)
}
test("range scales with the square roots of power and ISO", () => {
  const rows = run().rows!
  expect(rows).toHaveLength(8)
  expect(rows[0]?.value.toNumber()).toBe(8)
  expect(rows[1]?.value.toNumber()).toBeCloseTo(8 / Math.sqrt(2))
  expect(rows[2]?.value.toNumber()).toBe(4)
  expect(rows[7]?.power).toBe("1/128")
  expect(run({ iso: "400" }).rows?.[2]?.value.toNumber()).toBe(8)
})
test("converts guide number units before solving for distance or f-number", () => {
  expect(run({ gn: "100" }, { gnUnit: "ft" }).rows?.[0]?.value.toNumber()).toBe(
    7.62
  )
  expect(
    run(
      { gn: "100", distance: "3.81" },
      { find: "aperture", gnUnit: "ft" }
    ).rows?.[2]?.value.toNumber()
  ).toBe(4)
  expect(
    run({ gn: "30.48" }, { distanceUnit: "ft" }).rows?.[0]?.value.toNumber()
  ).toBe(25)
  expect(
    run(
      { gn: "30.48", distance: "25" },
      { find: "aperture", distanceUnit: "ft" }
    ).rows?.[0]?.value.toNumber()
  ).toBe(4)
})
test("ignores inactive input, supports localized digits and decimals", () => {
  expect(
    run(
      { aperture: "2,5", distance: "-1" },
      {},
      "de"
    ).rows?.[0]?.value.toNumber()
  ).toBe(12.8)
  expect(
    run(
      { iso: "٤٠٠", distance: "٤", aperture: "" },
      { find: "aperture" },
      "ar"
    ).rows?.[2]?.value.toNumber()
  ).toBe(8)
  expect(run({ gn: "３２．０" }, {}, "ja").rows?.[0]?.value.toNumber()).toBe(8)
})
test("prevents invalid exposure results", () => {
  expect(run({ aperture: "0", gn: "-1", iso: "1,000" }).errors).toEqual({
    aperture: "positive",
    gn: "positive",
    iso: "number",
  })
  expect(run({ distance: "" }, { find: "aperture" }).rows).toBeUndefined()
  expect(run({ iso: "1".repeat(25) }).errors.iso).toBe("tooLong")
})
test("switches the known input and copies all eight power settings", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  click(m.aperture)
  expect(screen.getByText("f/4")).toBeDefined()
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("1/4\t16 m\tf/4")
  )
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("1/128\t"))
  fireEvent.change(screen.getByLabelText(m.distance), {
    target: { value: "0" },
  })
  expect(screen.getByRole("alert").textContent).toBe(m.positive)
  expect(screen.queryByRole("table")).toBeNull()
  click(m.clear)
  expect(screen.getByText(m.prompt)).toBeDefined()
  click(m.example)
  expect(
    screen.getByText("8 m", { selector: "td:last-child bdi" })
  ).toBeDefined()
})

test("output units never reinterpret a saved flash distance", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  click(m.aperture)
  fireEvent.change(screen.getByLabelText(m.distance), {
    target: { value: "5" },
  })
  click(m.distance)
  fireEvent.change(screen.getByLabelText(m.distanceUnit), {
    target: { value: "ft" },
  })
  expect(screen.getByText("26.25 ft")).toBeDefined()
  click(m.aperture)
  expect(screen.getByDisplayValue("5")).toBeDefined()
  expect(screen.getByText("f/6.4")).toBeDefined()
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Flash distance: 5 m")
  )
  click(m.distance)
  expect(screen.getByText("26.25 ft")).toBeDefined()
})
