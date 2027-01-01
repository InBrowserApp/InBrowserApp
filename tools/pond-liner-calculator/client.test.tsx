import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { calculate, example, type Plan } from "./core/liner"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(() => {
  vi.restoreAllMocks()
  cleanup()
})
const plan = example("metric", "en")
const calc = (values: Partial<Plan>) =>
  calculate({ ...plan, ...values }, "estimate", "en")
test("adds each side twice and uses the shortest feasible roll direction", () => {
  expect(calc({}).result).toEqual({
    length: 6.6,
    width: 5.1,
    area: 33.66,
    minimum: 5.1,
    cut: 6.6,
    order: 39.6,
    narrow: false,
  })
  expect(calc({ roll: "7" }).result).toMatchObject({ cut: 5.1, order: 35.7 })
  expect(calc({ roll: "6.6", width: "4", length: "2.5" }).result?.cut).toBe(5.1)
  expect(calc({ roll: "6.599" }).result?.cut).toBe(6.6)
  expect(calc({ roll: "5.1" }).result?.cut).toBe(6.6)
  expect(calc({ roll: "5.099" }).result?.narrow).toBe(true)
  expect(calc({ roll: "", edge: "0" }).result).toMatchObject({
    length: 6,
    width: 4.5,
    narrow: false,
    cut: undefined,
  })
  expect(
    calc({ length: ".1", width: "0.1", depth: ".1", edge: "0", roll: "0.3" })
      .result?.cut
  ).toBe(0.3)
})
test("measured spans exclude depth and accept localized input", () => {
  expect(
    calculate(
      { ...example("metric", "de"), depth: "bad", roll: "４，６" },
      "contour",
      "de"
    ).result
  ).toMatchObject({ length: 6.2, width: 4.6, area: 28.52, cut: 6.2 })
  for (const value of ["0", "-1", "1.0001", "1,000", "1e3", "10000", "!"])
    expect(calc({ width: value }).errors.has("width")).toBe(true)
  for (const field of ["width", "length", "depth", "edge"])
    expect(calc({ [field]: "" }).result).toBeUndefined()
})
test("keeps separate drafts, reports narrow rolls and clears stale results", async () => {
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Calculator lang="en" messages={m} />)
  const btn = (name: string) => screen.getByRole("button", { name })
  const edit = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label + " (m)"), {
      target: { value },
    })
  edit(m.roll, "0")
  expect(screen.queryByText(m.empty)).toBeNull()
  edit(m.roll, "\u202E4")
  expect(screen.getByText(m.narrow)).toBeTruthy()
  fireEvent.click(btn(m.copy))
  expect(await screen.findByText(m.copied)).toBeTruthy()
  expect(write.mock.calls[0]![0]).toContain(m.narrow)
  expect(write.mock.calls[0]![0]).not.toContain("\u202E")
  edit(m.roll, "")
  expect(screen.queryByText(m.cut)).toBeNull()
  edit(m.length, "0")
  edit(m.edge, "-1")
  expect(screen.getAllByRole("alert")).toHaveLength(2)
  expect(btn(m.copy).hasAttribute("disabled")).toBe(true)
  fireEvent.click(btn(m.contour))
  fireEvent.click(btn(m.example))
  expect(screen.getByText("6.2 × 4.6 m")).toBeTruthy()
  fireEvent.click(btn(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.along + " (m)"))
  fireEvent.click(btn(m.estimate))
  expect(screen.getAllByRole("alert")).toHaveLength(2)
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "us" } })
  fireEvent.click(btn(m.example))
  expect(screen.getByText("20 × 16 ft")).toBeTruthy()
})
test("isolates measurements in RTL clipboard plans", async () => {
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Calculator lang="he" messages={m} />)
  fireEvent.click(screen.getByText(m.copy))
  expect(await screen.findByText(m.copied)).toBeTruthy()
  expect(write.mock.calls[0]![0]).toContain("\u20666.6 × 5.1 m\u2069")
})
