import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import { calculate, type Values } from "./core/regulator"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

const example = { target: "5", r1: "240", r2: "720", adj: "50" }
const solve = (v: Partial<Values>) =>
  calculate({ ...example, ...v }, "findR", "en").result!
test("compares the nearest E24 voltage with the target", () => {
  const r = solve({})
  expect(r.ideal?.toFixed(2)).toBe("713.15")
  expect(r.part?.toNumber()).toBe(680)
  expect(r.output.toFixed(5)).toBe("4.82567")
  expect(r.delta?.toFixed(5)).toBe("-0.17433")
  expect(r.load).toBe(true)
})
test("selects lower ties, exact values and next decades", () => {
  for (const [target, part] of [
    ["8.4", 680],
    ["2.25", 100],
    ["2.21", 100],
    ["1.251", 0.1],
  ] as const) {
    const r = solve({ target, r1: "125", adj: "0" })
    expect(r.part?.toNumber()).toBe(part)
    expect(r.load).toBe(false)
  }
  expect(solve({ target: "1.25" }).short).toBe(true)
})
test("uses local decimals and validates only active inputs", () => {
  const { errors, result } = calculate(
    { ...example, target: "1,25", r2: "30001" },
    "findR",
    "de"
  )
  expect(errors).toEqual({})
  expect(result?.output.toNumber()).toBe(1.25)
  expect(
    calculate(
      { ...example, r1: "x".repeat(33), r2: "30001", adj: "1.1111" },
      "findV",
      "en"
    ).errors
  ).toEqual({ r1: "precision", r2: "r2Error", adj: "precision" })
})
test("switches modes, copies the estimate, flags limits and clears", async () => {
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const edit = (index: number, value: string) =>
    fireEvent.change(screen.getAllByRole("textbox")[index]!, {
      target: { value },
    })
  click(m.findV)
  expect(screen.getByText("5.036 V")).toBeTruthy()
  click(m.copy)
  expect(await screen.findByText(m.copied)).toBeTruthy()
  expect(write.mock.calls[0]![0]).toContain("5.036 V")
  edit(2, "0")
  expect(screen.getByText("5 V")).toBeTruthy()
  edit(0, "30000")
  expect(screen.getByText(m.outside)).toBeTruthy()
  edit(0, "0")
  expect(screen.getByText(m.short)).toBeTruthy()
  click(m.findR)
  edit(0, "38")
  expect(screen.getByRole("alert").textContent).toBe(m.targetError)
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.example)
  expect(screen.getByText("680 Ω")).toBeTruthy()
})
test("isolates values in RTL summaries", async () => {
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Calculator lang="he" messages={m} />)
  fireEvent.click(screen.getByText(m.copy))
  expect(await screen.findByText(m.copied)).toBeTruthy()
  expect(write.mock.calls[0]![0]).toContain("\u2066680 Ω\u2069")
})
test("accepts the displayed R2 and preserves the side of a rounded voltage boundary", () => {
  render(<Calculator lang="de" messages={m} />)
  const edit = (index: number, value: string) =>
    fireEvent.change(screen.getAllByRole("textbox")[index]!, {
      target: { value },
    })
  edit(0, "１，５")
  expect(screen.getByText("47,544 Ω")).toBeTruthy()
  edit(0, "1,35")
  edit(1, "125,001")
  edit(2, "0")
  expect(screen.getByText("< 1,35 V")).toBeTruthy()
  edit(1, "124,999")
  expect(screen.getByText("> 1,35 V")).toBeTruthy()
  fireEvent.click(screen.getByText(m.findV))
  edit(0, "47,544")
  expect(screen.queryByRole("alert")).toBeNull()
  edit(1, "1000")
  edit(0, "28600,001")
  expect(screen.getByText("> 37 V")).toBeTruthy()
  expect(screen.getByText(m.outside)).toBeTruthy()
})
