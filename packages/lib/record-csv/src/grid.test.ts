import { expect, test } from "vitest"
import { parse } from "./grid"

test("recognizes uniform decimal comma columns without overriding explicit delimiters", () => {
  const text = "1,5;2,5\n-3,5;4,5"
  expect(parse(text, "")?.records).toEqual([
    ["1,5", "2,5"],
    ["-3,5", "4,5"],
  ])
  expect(parse(text, ",")?.width).toBe(3)
  expect(parse("sep=,\n" + text, "")?.width).toBe(3)
  expect(parse("a,b,c\n1,2,A;B", "")?.delimiter).toBe(",")
  expect(parse('a,"1,5;2,5"', "")?.records).toEqual([["a", "1,5;2,5"]])
  expect(parse("1,5\t2,5\n3,5\t4,5", "")?.delimiter).toBe("\t")
})
