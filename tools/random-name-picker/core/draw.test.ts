import { expect, test, vi } from "vitest"
import { entries, pickIndex } from "./draw"

test("each nonempty line is a ticket, including duplicates", () => {
  expect(entries("Mina\r\n\n  Alex \r Doe, Jane \nMina")).toEqual([
    "Mina",
    "Alex",
    "Doe, Jane",
    "Mina",
  ])
})
test("redraws words outside complete multiples of the list length", () => {
  const next = vi.fn().mockReturnValueOnce(0xffffffff).mockReturnValueOnce(5)
  expect(pickIndex(3, next)).toBe(2)
  expect(next).toHaveBeenCalledTimes(2)
  expect(pickIndex(4, () => 0xffffffff)).toBe(3)
})
test("picks the only entry", () => expect(pickIndex(1)).toBe(0))
