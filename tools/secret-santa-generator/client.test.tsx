import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { draw, roster, type Pair } from "./core/draw"
import Maker from "./client"
import m from "./messages/en.json"

afterEach(cleanup)

test("recognizes distinct names, blank lines, and spreadsheet input", () => {
  expect(roster("Ana María\r\n\u200b\n Kim, Dan \nO'Neil")).toEqual({
    names: ["Ana María", "Kim, Dan", "O'Neil"],
    pairs: [],
  })
  for (const names of ["Sam Lee\nSam  Lee", "Sam\nSam\u200b"])
    expect(roster(names).error).toBe("duplicate")
  expect(
    roster("Sam\nJo\nLee", [
      ["Pat", "Lee"],
      ["Sam", "Kim"],
    ]).pairs
  ).toEqual([])
  expect(roster("José\nJOSE\u0301").error).toBe("duplicate")
  for (const s of ["A\tB", '"A\nB"']) expect(roster(s).error).toBe("invalid")
  for (const s of ["A\n".repeat(101), "🙂".repeat(81)])
    expect(roster(s).error).toBe("limit")
})

test("finds a full draw exactly when an allowed permutation exists", () => {
  const names = ["a", "b", "c", "d", "e"]
  const edges = names.flatMap((a, i) =>
    names.slice(i + 1).map((b): Pair => [a, b])
  )
  function permutations(items: string[]): string[][] {
    if (!items.length) return [[]]
    return items.flatMap((a) =>
      permutations(items.filter((b) => b !== a)).map((tail) => [a, ...tail])
    )
  }
  const possible = permutations(names).filter((p) =>
    p.every((a, i) => a !== names[i])
  )
  for (let mask = 0; mask < 2 ** edges.length; mask++) {
    const pairs = edges.filter((_, i) => mask & (1 << i))
    const legal = possible.filter((p) =>
      pairs.every(
        ([a, b]) => p[names.indexOf(a)] !== b && p[names.indexOf(b)] !== a
      )
    )
    const result = draw(names, pairs)
    if (!legal.length) expect(result).toBeNull()
    else expect(legal).toContainEqual(names.map((n) => result?.get(n)))
  }
})

const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const fill = (value: string) =>
  fireEvent.change(screen.getByLabelText(m.names), { target: { value } })
test("recovers from an impossible draw and hides each assignment before handoff", () => {
  render(<Maker messages={m} lang="en" />)
  expect(screen.getByRole("button", { name: m.draw })).toHaveProperty(
    "disabled",
    true
  )
  click(m.example)
  click(m.clear)
  fill("Alex\nSam\nPat")
  fireEvent.click(screen.getByText(m.exclusions))
  fireEvent.change(screen.getByLabelText(m.second), {
    target: { value: "Sam" },
  })
  click(m.add)
  expect(screen.getByRole("button", { name: m.add })).toHaveProperty(
    "disabled",
    true
  )
  fill("ALEX\nSam\nPat")
  click(m.draw)
  expect(screen.getByRole("alert").textContent).toBe(m.impossible)
  fill("Alex\nSam\nPat\nJo")
  click(m.draw)
  click("Alex")
  expect(screen.queryByText(m.recipient)).toBeNull()
  click(m.back)
  click("Alex")
  click(m.reveal)
  expect(screen.getByRole("status").textContent).toMatch(/Pat|Jo/)
  fireEvent(document, new Event("visibilitychange"))
  expect(screen.queryByRole("status")).toBeNull()
  click(m.reveal)
  click(m.hide)
  expect(screen.queryByText(m.recipient)).toBeNull()
  expect(screen.getByText("Viewed by 1 of 4")).toBeTruthy()
  fireEvent.click(screen.getByText(m.end))
  click(m.reset)
  click(m.remove + " Alex ↔ Sam")
  expect(screen.getByLabelText(m.names)).toHaveProperty(
    "value",
    "Alex\nSam\nPat\nJo"
  )
})
