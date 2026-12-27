import { afterEach, expect, test, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import Calculator from "./client"
import { calculate, example, shape } from "./shaping"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("centers increases and counts repeats, including the first and last stitches", () => {
  expect(shape(60, 70, 0).pattern).toBe("K3, KFB, [K5, KFB] × 9, K2")
  expect(shape(60, 60, 2).steps).toEqual(["K60"])
  expect(shape(5, 10, 0).pattern).toBe("[KFB] × 5")
  expect(shape(10, 6, 1).pattern).toBe("K1, K2tog, [K2tog] × 3, K1")
})
test("distributes rounding over the whole row", () => {
  expect(shape(50, 43, 0).steps).toEqual([
    "K3, K2tog",
    "K5, K2tog",
    "K5, K2tog",
    "K5, K2tog",
    "K5, K2tog",
    "K5, K2tog",
    "K5, K2tog",
    "K3",
  ])
  expect(shape(13, 16, 1).steps).toEqual([
    "K2, KFB",
    "K3, KFB",
    "K3, KFB",
    "K2",
  ])
})
test("reports feasible totals for one row and protects both edges", () => {
  const run = (goal: string, edge = "2") =>
    calculate({ ...example, goal, edge }, "en")
  expect(run("31").range).toBe("32–116")
  expect(run("117").errors.goal).toBe("range")
  expect(run("32").plan?.changes).toBe(28)
  expect(run("116").plan?.changes).toBe(56)
  expect(run("60", "31").errors.edge).toBe("edges")
  expect(run("60", "-2").errors.edge).toBe("edgeError")
  for (const goal of ["0", "1e2", "1.3", "10001"])
    expect(run(goal).errors.goal).toBe("count")
  expect(run("", "").errors).toEqual({})
})
test("accepts localized digits and a blank border", () => {
  for (const [lang, goal] of [
    ["ar", "٧٠"],
    ["th", "๗๐"],
    ["hi", "७०"],
    ["ja", "７０"],
  ] as const)
    expect(calculate({ ...example, goal, edge: "" }, lang).plan?.changes).toBe(
      10
    )
})
test("steps through changes, resets on edit and copies the whole row", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const goal = (value: string) =>
    fireEvent.change(screen.getByLabelText(m.goal), { target: { value } })
  click(m.next)
  expect(screen.getByText("K5, KFB")).toBeDefined()
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("K3, KFB, [K5, KFB] × 9, K2")
  )
  goal("50")
  expect(screen.getByText("K2, K2tog")).toBeDefined()
  goal("29")
  expect(screen.getByText("30–120")).toBeDefined()
  expect(screen.queryByText(m.copy)).toBeNull()
  click(m.clear)
  expect(screen.getByText(m.prompt)).toBeDefined()
  click(m.example)
  expect(screen.getByText("K3, KFB")).toBeDefined()
})
test("changing a border resets progress even if the stitches are identical", () => {
  render(<Calculator lang="en" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.goal), { target: { value: "61" } })
  fireEvent.click(screen.getByRole("button", { name: m.next }))
  expect(screen.getByText("K29")).toBeDefined()
  fireEvent.change(screen.getByLabelText(m.edge), { target: { value: "2" } })
  expect(screen.getByText("K30, KFB")).toBeDefined()
  expect(screen.getByText(m.borderNote, { exact: false })).toBeDefined()
  expect(
    screen
      .getAllByRole("status")
      .some((node) => node.textContent?.includes("K29"))
  ).toBe(false)
})
