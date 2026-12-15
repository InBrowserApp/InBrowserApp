import { expect, test, vi } from "vitest"
import { readList, shuffle } from "./list"

test("retains every nonblank row verbatim, including duplicates", () => {
  const lines = readList(" Ann \r\n\t \n李, 红\rSam\t8\n Ann \n")
  expect(lines).toEqual([" Ann ", "李, 红", "Sam\t8", " Ann "])
  expect(shuffle(lines, () => 0)).toEqual([
    "李, 红",
    "Sam\t8",
    " Ann ",
    " Ann ",
  ])
  expect(lines[0]).toBe(" Ann ")
})

test("each possible sequence of index choices gives a distinct order", () => {
  const orders = new Set<string>()
  for (let a = 0; a < 4; a++)
    for (let b = 0; b < 3; b++)
      for (let c = 0; c < 2; c++) {
        const draws = [a, b, c]
        const result = shuffle(["a", "b", "c", "d"], () => draws.shift()!)
        orders.add(result.join(""))
      }
  expect(orders.size).toBe(24)
  expect(orders.has("abcd")).toBe(true)
})

test("discards the tail of the random range before reducing modulo three", () => {
  const next = vi
    .fn()
    .mockReturnValueOnce(0xffffffff)
    .mockReturnValueOnce(5)
    .mockReturnValueOnce(0xffffffff)
  expect(shuffle(["a", "b", "c"], next)).toEqual(["a", "b", "c"])
  expect(next).toHaveBeenCalledTimes(3)
})

test("refills Web Crypto buffers for large lists without losing rows", () => {
  const items = Array.from({ length: 20_000 }, (_, i) => String(i))
  expect(shuffle(items).sort()).toEqual([...items].sort())
})
