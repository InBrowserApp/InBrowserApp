import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import { calculate, degrees, type Input } from "./angles"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
const sample = {
  corner: "90",
  spring: "38",
  projection: "4",
  drop: "4",
  measure: false,
}
const read = (update: Partial<Input> = {}, lang = "en") =>
  calculate({ ...sample, ...update }, lang)

test("matches compound saw reference readings and splits the turn from a square crosscut", () => {
  const right = read().result!
  expect(right.miter).toBeCloseTo(31.62, 2)
  expect(right.bevel).toBeCloseTo(33.86, 2)
  expect(right.nested).toBe(45)
  expect(read({ corner: "270" }).result).toEqual({
    ...right,
    corner: 270,
    inside: false,
  })
  expect(read({ corner: "135" }).result!.nested).toBe(22.5)
  expect(read({ corner: "225" }).result!.nested).toBe(22.5)
  const measured = read({ measure: true, spring: "" }).result!
  expect(measured.spring).toBeCloseTo(45, 10)
  expect(measured.miter).toBeCloseTo(35.26, 2)
  expect(measured.bevel).toBeCloseTo(30, 10)
  const acute = read({ corner: "80", spring: "45" }).result!
  expect(acute.miter).toBeCloseTo(40.12, 2)
  expect(acute.bevel).toBeCloseTo(32.8, 2)
})

test("uses the vertical wall as reference and accepts localized measurements", () => {
  const s = read(
    { measure: true, corner: "８８，５°", projection: "3,5", drop: "7" },
    "de"
  ).result!
  expect(s.spring).toBeCloseTo(26.56505, 5)
  expect(s.corner).toBe(88.5)
  expect(read({ corner: "٢٧٠", spring: "٣٨٫٥" }, "ar").result!.spring).toBe(
    38.5
  )
  expect(degrees(0.004, String)).toBe("<0.01°")
  expect(degrees(89.999, String)).toBe(">89.99°")
  expect(degrees(0, String)).toBe("0°")
})
test("rejects unsupported angles and invalid lengths only in the active mode", () => {
  for (const corner of [
    "-1",
    "0",
    "180",
    "360",
    "999",
    "88.001",
    "90°°",
    "1e2",
  ])
    expect(read({ corner }).errors.corner).toBe("badCorner")
  for (const spring of ["0", "90", "invalid", "1,234"])
    expect(read({ spring }).errors.spring).toBe("badSpring")
  for (const drop of ["0", "9999.1", "1.2345", "12°"])
    expect(read({ measure: true, drop }).errors.drop).toBe("badLength")
  expect(
    read({ measure: true, projection: "0.001", drop: "9999" }).result!.spring
  ).toBeGreaterThan(0)
})

const button = (name: string) => screen.getByRole("button", { name })
const edit = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
const results = () =>
  screen
    .getAllByRole("cell")
    .map((cell) => cell.textContent)
    .filter(Boolean)
test("updates the diagrams, keeps both modes editable, and recovers after reset", () => {
  render(<Calculator messages={m} lang="en" />)
  expect(results()).toEqual(["31.62°", "33.86°", "45°", "0°"])
  const [plan, section] = screen.getAllByRole("img")
  const inside = plan!.innerHTML
  const profile = section!.innerHTML
  fireEvent.click(button("270°"))
  expect(plan!.innerHTML).not.toBe(inside)
  expect(screen.getByText(m.outside)).toBeTruthy()
  fireEvent.click(button("52°"))
  expect(section!.innerHTML).not.toBe(profile)
  fireEvent.click(screen.getByRole("checkbox"))
  expect(results()).toEqual(["35.26°", "30°", "45°", "0°"])
  edit(m.projection, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.badLength)
  expect(screen.queryByRole("table")).toBeNull()
  expect(screen.queryByText(m.copy)).toBeNull()
  fireEvent.click(screen.getByRole("checkbox"))
  expect(screen.getByDisplayValue("52")).toBeTruthy()
  fireEvent.click(button(m.reset))
  expect(document.activeElement).toBe(screen.getByLabelText(m.corner + " (°)"))
  expect(screen.getAllByText(m.missing)).toHaveLength(2)
  fireEvent.click(button(m.example))
  expect(screen.getAllByRole("img")).toHaveLength(2)
})
test("copies both methods with their reference angles and can retry a failed copy", async () => {
  const write = vi
    .spyOn(navigator.clipboard, "writeText")
    .mockRejectedValueOnce(Error())
    .mockResolvedValue()
  render(<Calculator messages={m} lang="de" />)
  const copy = button(m.copy)
  fireEvent.click(copy)
  expect(await screen.findByText(m.failed)).toBeTruthy()
  fireEvent.click(copy)
  expect(await screen.findByText(m.copied)).toBeTruthy()
  const text = write.mock.calls[1]![0]
  for (const line of [
    m.inside,
    "90°",
    "38°",
    m.flat,
    "31,62°",
    "33,86°",
    m.nested,
    "45°",
    "0°",
    m.note,
  ])
    expect(text).toContain(line)
  edit(m.corner + " (°)", "180")
  expect(screen.getByRole("alert").textContent).toBe(m.badCorner)
})

test("rounds mirrored corners identically at half-hundredth degree boundaries", () => {
  const fmt = new Intl.NumberFormat("en", { maximumFractionDigits: 2 }).format
  for (const corner of ["89.99", "270.01"]) {
    const nested = read({ corner }).result!.nested
    expect(nested).toBe(45.005)
    expect(degrees(nested, fmt)).toBe("45.01°")
  }
})
