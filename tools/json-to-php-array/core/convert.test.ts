import { expect, it } from "vitest"
import { convert, limit } from "./convert"
it("keeps input key order, nested containers and PHP types", () => {
  expect(
    convert('{"2":null,"1":[true,false,{},[]],"__proto__":"008"}')
  ).toEqual({
    code: '[\n    "2" => null,\n    "1" => [\n        true,\n        false,\n        [],\n        [],\n    ],\n    "__proto__" => "008",\n]',
  })
})
it("escapes PHP interpolation, slashes, controls and quotes in keys and values", () => {
  expect(
    convert(JSON.stringify({ '$x"': "{$name}\\\n\r\t\0\u202e🎈" }))
  ).toEqual({
    code: '[\n    "\\$x\\"" => "{\\$name}\\\\\\n\\r\\t\\u{0}\\u{202e}🎈",\n]',
  })
})
it("preserves numeric tokens and rejects overflow instead of silently rounding", () => {
  expect(
    convert("[9007199254740993,-9223372036854775808,2.00,1e-3,0e12]")
  ).toEqual({
    code: "[\n    9007199254740993,\n    (-9223372036854775807 - 1),\n    2.00,\n    1e-3,\n    0e12,\n]",
  })
  for (const token of [
    "9223372036854775808",
    "-9223372036854775809",
    "123456789012345678901",
    "1e400",
    "1e-500",
  ])
    expect(convert("[" + token + "]")).toEqual({ error: "number" })
})
it("detects duplicate keys, broken strings, unsupported roots and malformed input", () => {
  expect(convert(" \r\n")).toBeUndefined()
  for (const bad of [
    '{"a":1,"\\u0061":2}',
    '["\\ud800"]',
    '{"\\udfff":1}',
    "[] []",
    "[1,]",
    "[01]",
    "[/*x*/]",
    "{",
    "abc",
  ])
    expect(convert(bad)).toEqual({ error: "invalidJson" })
  expect(convert('"text"')).toEqual({ error: "root" })
})
it("bounds bytes, depth and generated entries", () => {
  expect(convert(JSON.stringify(Array(20000).fill(0)))).toHaveProperty("code")
  for (const big of [
    "a".repeat(limit + 1),
    "字".repeat(limit / 2),
    "[".repeat(33) + "]".repeat(33),
    JSON.stringify(Array(20001).fill(0)),
  ])
    expect(convert(big)).toEqual({ error: "large" })
})
