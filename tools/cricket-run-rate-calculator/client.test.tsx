import { afterEach, test, expect, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { calculate, example } from "./rates"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function run(input: Partial<typeof example>, lang = "en") {
  return calculate({ ...example, ...input }, lang)
}
test("treats scoreboard overs as groups of six valid deliveries", () => {
  const { result: r } = run({})
  expect(r).toMatchObject({ bowled: 75, left: 45, needed: 65, current: 7.68 })
  expect(r?.required).toBeCloseTo(8 + 2 / 3, 12)
  expect(run({ overs: "12.5" }).result?.left).toBe(43)
  expect(run({ overs: "13" }).result?.left).toBe(42)
  expect(run({ overs: "19.5", runs: "160" }).result?.required).toBe(6)
})
test("projects from the exact rate only with no target", () => {
  expect(run({ target: "" }).result?.projection).toBe(154)
  expect(
    run({ runs: "1", limit: "50", overs: "0.4", target: "" }).result?.projection
  ).toBe(75)
  expect(run({ runs: "0", target: "" }).result?.projection).toBe(0)
  expect(run({}).result?.projection).toBeUndefined()
})
test("does not divide by zero or infer a match result", () => {
  const start = run({ runs: "1", overs: "0.0" }).result
  expect(start?.current).toBeUndefined()
  expect(start?.required).toBe(8)
  const end = run({ runs: "160", overs: "20" }).result
  expect(end?.required).toBeUndefined()
  expect(end).toMatchObject({ status: "finished", needed: 1 })
  expect(run({ runs: "162", overs: "20.0" }).result).toMatchObject({
    status: "reached",
    needed: 0,
  })
  expect(run({ runs: "161" }).result?.required).toBeUndefined()
})
test("rejects malformed notation and invalid allocations", () => {
  for (const overs of ["12.6", "12.30", "-1", "3e2", "12.", "3.8", "1234"])
    expect(run({ overs }).errors.overs).toBe("oversError")
  expect(run({ overs: "20.1" }).errors.overs).toBe("past")
  expect(run({ runs: "1.5", limit: "1000", target: "0" }).errors).toEqual({
    runs: "scoreError",
    limit: "limitError",
    target: "targetError",
  })
  expect(run({ target: "-2" }).result).toBeUndefined()
  expect(run({ runs: "" }).result).toBeUndefined()
})
test("supports native digits and decimal keyboards", () => {
  for (const [lang, overs] of [
    ["ar", "١٢٫٣"],
    ["hi", "१२.३"],
    ["th", "๑๒.๓"],
    ["fr", "12,3"],
    ["ja", "１２．３"],
  ] as const)
    expect(run({ overs }, lang).result?.bowled).toBe(75)
})
test("switches formats, copies the chase and recovers from invalid input", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const fill = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Required run rate (RRR): 8.67")
  )
  click("ODI · 50")
  expect(screen.getByText("225")).toBeDefined()
  fill(m.overs, "40.1")
  click("T20 · 20")
  expect(screen.getByText(m.past)).toBeDefined()
  expect(screen.queryByText(m.copy)).toBeNull()
  click(m.clear)
  expect(screen.getByText(m.prompt)).toBeDefined()
  click(m.example)
  fill(m.target, "")
  expect(screen.getByText("154")).toBeDefined()
})
test("clear retains the selected allocation but removes invalid limits", () => {
  render(<Calculator lang="en" messages={m} />)
  const limit = screen.getByLabelText<HTMLInputElement>(m.limit)
  for (const value of ["50", "17", "1000", "0"]) {
    fireEvent.change(limit, { target: { value } })
    fireEvent.click(screen.getByRole("button", { name: m.clear }))
    expect(limit.value).toBe(
      ["50", "17"].includes(value) ? value : example.limit
    )
    expect(screen.queryByRole("alert")).toBeNull()
  }
})
