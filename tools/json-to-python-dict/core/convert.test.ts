import { expect, it } from "vitest"
import { convert, limit } from "./convert"

it("converts values without rewriting strings or reordering numeric-looking keys", () => {
  expect(
    convert('{"2":true,"1":["false",null,false,{},[]],"__proto__":"007"}')
  ).toEqual({
    code: '{\n    "2": True,\n    "1": [\n        "false",\n        None,\n        False,\n        {},\n        [],\n    ],\n    "__proto__": "007",\n}',
  })
})
it("quotes Python source controls and escapes without erasing non-BMP text", () => {
  expect(convert(JSON.stringify({ 'a"\\': "\u202e\u{E0061}\n\0🎈" }))).toEqual({
    code: '{\n    "a\\"\\\\": "\\u202e\\U000e0061\\n\\u0000🎈",\n}',
  })
})
it("keeps numeric tokens intact and rejects overflowing or underflowing floats", () => {
  const big = "-" + "9".repeat(4300)
  expect(convert("[9007199254740993,2.00,1e-12,0e-500," + big + "]")).toEqual({
    code:
      "[\n    9007199254740993,\n    2.00,\n    1e-12,\n    0e-500,\n    " +
      big +
      ",\n]",
  })
  for (const token of [big + "0", "1e400", "1e-400"])
    expect(convert("[" + token + "]")).toEqual({ error: "number" })
})
it("rejects duplicate decoded keys, invalid strings, scalars and JSON extensions", () => {
  expect(convert("  ")).toBeUndefined()
  expect(convert("true")).toEqual({ error: "root" })
  for (const text of [
    '{"x":1,"\\u0078":2}',
    '["\\ud800"]',
    "[01]",
    "[1,]",
    "[/* comment */2]",
    "[] {}",
    "{",
  ])
    expect(convert(text)).toEqual({ error: "invalidJson" })
})
it("limits bytes, depth and combined list and dict entries", () => {
  expect(convert(JSON.stringify(Array(20000).fill(0)))).toHaveProperty("code")
  for (const text of [
    "x".repeat(limit + 1),
    "字".repeat(limit / 2),
    "[".repeat(33) + "]".repeat(33),
    JSON.stringify({ x: Array(20000).fill(0) }),
  ])
    expect(convert(text)).toEqual({ error: "large" })
})
