import { expect, test } from "vitest"
import { convert } from "./convert"

const json = (input: string) => convert({ input, from: "JSON" })
const lines = (input: string) => convert({ input, from: "JSONL" })

test("only removes the outer array and insignificant whitespace", () => {
  const input = String.raw`[
    { "large": 9007199254740993, "amount": 29.50, "exp": 1e+400 },
    [ "a, b", { "x": " } \" [ ", "x": "first\nlast" } ],
    true, null, -0, "", [], {}
  ]`
  const text = String.raw`{"large":9007199254740993,"amount":29.50,"exp":1e+400}
["a, b",{"x":" } \" [ ","x":"first\nlast"}]
true
null
-0
""
[]
{}
`
  expect(json(input)).toEqual({ kind: "success", text, count: 8 })
  const back = lines(text)
  expect(back.kind).toBe("success")
  if (back.kind === "success") expect(json(back.text)).toEqual(json(input))
})

test("a non-array document becomes one record, even for a scalar", () => {
  for (const value of ['{"n":1}', '"[x],  y"', "false", "42", "null"]) {
    expect(json("\uFEFF " + value + "\n")).toEqual({
      kind: "success",
      text: value + "\n",
      count: 1,
    })
  }
})

test("supports empty collections and line endings", () => {
  expect(json("[ ]")).toEqual({ kind: "success", text: "", count: 0 })
  expect(lines(" \r\n\t")).toEqual({ kind: "success", text: "[]\n", count: 0 })
  expect(lines('\uFEFF [1,2] \r\n\r\n{"n":5.000}\n')).toEqual({
    kind: "success",
    text: '[\n  [1,2],\n  {"n":5.000}\n]\n',
    count: 2,
  })
})

test("reports the original line and never returns partial output", () => {
  expect(lines('true\r\n\t\n{"n":}\n0')).toEqual({
    kind: "invalidJsonl",
    line: 3,
  })
  expect(json('[\n  {"valid":true},\n  {"broken":}\n]')).toEqual({
    kind: "invalidJson",
    line: 3,
  })
  expect(json("[\n // comment\n 1]")).toEqual({ kind: "invalidJson", line: 2 })
  expect(json("[1,]")).toMatchObject({ kind: "invalidJson" })
  expect(json("{}\n{}")).toEqual({ kind: "invalidJson", line: 2 })
})

test("keeps the earliest error line when a JSON file has several mistakes", () => {
  expect(json('[\r\n  {"a":},\r\n  {"b":}\r\n]')).toEqual({
    kind: "invalidJson",
    line: 2,
  })
})
