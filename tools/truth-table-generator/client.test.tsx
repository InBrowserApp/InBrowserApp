import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import { calculate } from "./core/truth"
afterEach(cleanup)

test("accepts equivalent notations, preserves precedence and groups implications to the right", () => {
  const groups = [
    ["P AND Q", "P && Q", "P & Q"],
    ["!P", "~P", "NOT p"],
    ["Q | P", "Q || P", "Q OR P"],
    ["p ^ q", "P XOR Q"],
    ["P -> Q", "P => Q"],
    ["p IFF q", "p <-> q", "p <=> q"],
  ]
  for (const group of groups)
    for (const expr of group)
      expect(calculate(expr, true)).toEqual(calculate(group[0]!, true))
  expect(calculate("p -> q -> r", false)).toMatchObject({
    formula: "(P → (Q → R))",
    count: 7,
  })
  expect(calculate("a iff b -> c | d ^ e & !f", true)).toMatchObject({
    formula: "(A ↔ (B → (C ∨ (D ⊕ (E ∧ ¬F)))))",
  })
  expect(calculate("p -> q", false)).toMatchObject({
    headers: ["P", "Q"],
    rows: [
      [0, 0, 1],
      [0, 1, 1],
      [1, 0, 0],
      [1, 1, 1],
    ],
    kind: "contingency",
  })
  expect(calculate("0", true)).toMatchObject({
    rows: [[0]],
    kind: "contradiction",
  })
  expect(calculate("(p & q) iff (p & q)", true)).toMatchObject({
    headers: ["P", "Q", "(P ∧ Q)"],
    kind: "tautology",
  })
})
test("rejects malformed expressions and bounds table size", () => {
  for (const [s, key] of [
    ["P Q", "operator"],
    ["(P Q)", "operator"],
    ["(P", "missing"],
    ["P)", "extra"],
    ["P+Q", "unknown"],
    ["AB", "unknown"],
    ["P ||", "operand"],
    ["()", "operand"],
    ["A&B&C&D&E&F&G&H&I", "limit"],
    ["!".repeat(33) + "P", "limit"],
    ["X".repeat(161), "limit"],
  ] as const)
    expect(calculate(s, true)).toMatchObject({ error: key })
  expect(calculate("(P + Q)", true)).toMatchObject({
    error: "unknown",
    position: 4,
  })
  expect(calculate("(P Q)", true)).toMatchObject({
    error: "operator",
    position: 4,
  })
  expect(calculate("P ∧ @", true)).toMatchObject({ position: 5 })
  expect(calculate("A&B&C&D&E&F&G&H", false)).toMatchObject({ count: 1 })
})
test("edits at the cursor, hides intermediate columns, clears and restores an example", async () => {
  render(<Client lang="en" messages={m} />)
  const input = screen.getByRole("textbox") as HTMLInputElement
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  screen.getByText(m.tautology)
  expect(screen.getAllByRole("columnheader")).toHaveLength(6)
  fireEvent.click(screen.getByRole("checkbox"))
  expect(screen.getAllByRole("columnheader")).toHaveLength(3)
  click(m.clear)
  expect(screen.queryByRole("table")).toBeNull()
  fireEvent.change(input, { target: { value: "\u202eP Q" } })
  expect(screen.queryByRole("table")).toBeNull()
  await screen.findByText(m.operator.replace("{n}", "3"))
  input.setSelectionRange(1, 2)
  click(m.xor)
  expect(input.value).toBe("P⊕Q")
  expect((screen.getByRole("checkbox") as HTMLInputElement).disabled).toBe(true)
  screen.getByText(m.contingency)
  click(m.clear)
  click(m.example)
  screen.getByText(m.tautology)
})
test("does not report unexpected tokenizer failures as user syntax errors", () => {
  const tokenizer = vi
    .spyOn(String.prototype, "matchAll")
    .mockImplementationOnce(() => {
      throw new Error("Tokenizer failure")
    })
  try {
    expect(() => calculate("P", true)).toThrow("Tokenizer failure")
  } finally {
    tokenizer.mockRestore()
  }
})
