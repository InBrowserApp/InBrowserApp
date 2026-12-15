import { expect, test } from "vitest"
import { convert } from "./convert"

test("escapes text into a complete JSON literal and decodes just one layer", () => {
  const plain = 'She said "Hi".\nC:\\notes\\plan.txt'
  const json = String.raw`"She said \"Hi\".\nC:\\notes\\plan.txt"`
  expect(convert("plain", plain)).toEqual({ plain, json })
  expect(convert("json", json)).toEqual({ plain, json })
  expect(convert("json", String.raw`"A\\nB"`).plain).toBe("A\\nB")
})

test("handles quoted values or raw fragments without losing spaces", () => {
  const fragment = String.raw`  \t\u00e9\/\uD83D\uDE80\\  `
  expect(convert("json", fragment)).toEqual({
    plain: "  \té/🚀\\  ",
    json: fragment,
  })
  expect(convert("json", ' \n "x" \t').plain).toBe("x")
  expect(convert("json", " 123 ").plain).toBe(" 123 ")
  expect(convert("json", "null").plain).toBe("null")
  expect(convert("json", '""').plain).toBe("")
  expect(convert("json", "")).toEqual({ plain: "", json: "" })
})

test("keeps nested JSON intact, including whitespace, duplicate keys and large numbers", () => {
  const plain = '{ "id":9007199254740993, "id": 1.00 }'
  const json = String.raw`"{ \"id\":9007199254740993, \"id\": 1.00 }"`
  expect(convert("plain", plain).json).toBe(json)
  expect(convert("json", json).plain).toBe(plain)
})

test("round trips control characters, accents, RTL and emoji without ASCII escaping", () => {
  const plain = "\0\b\t\n\f\r\u001f/é e\u0301 العربية 🚀"
  const json = String.raw`"\u0000\b\t\n\f\r\u001f/é é العربية 🚀"`
  expect(convert("plain", plain).json).toBe(json)
  expect(convert("json", json).plain).toBe(plain)
})

test.each([
  '"unfinished',
  "trailing\\",
  "\\u123",
  "\\x20",
  "\\q",
  "a\nb",
  'a"b',
  '"one" "two"',
  '{"a":1}',
])("retains invalid input and produces no decoded value for %j", (json) => {
  expect(convert("json", json)).toEqual({ plain: null, json, error: "invalid" })
})

test("does not silently replace unpaired surrogates on the clipboard", () => {
  for (const json of ['"\\ud800"', "a\\uDC00b"]) {
    expect(convert("json", json)).toEqual({
      plain: null,
      json,
      error: "unpaired",
    })
  }
  expect(convert("json", "\\uD83D\\uDE80").plain).toBe("🚀")
})
