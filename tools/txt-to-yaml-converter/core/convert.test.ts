import { load } from "js-yaml"
import { expect, test } from "vitest"
import { convert, maxBytes } from "./convert"

test("keeps ambiguous values as strings, including YAML syntax", () => {
  const lines = [
    "001",
    "true",
    "null",
    "2025-03-19",
    "---",
    "# tag",
    "x: y",
    "a",
    "a",
    "  東京 🎵 ",
  ]
  const input = lines.join("\r\n \r\n") + "\r\n"
  expect(load(convert(input, "list").yaml!)).toEqual(lines)
})

test("distinguishes a blank list from a multiline string", () => {
  expect(convert("", "block").yaml).toBe("")
  expect(load(convert("  \n\t", "list").yaml!)).toEqual([])
  for (const text of ["\n", "Hello\n\n", " a\n  b", "x\n\ny\n"]) {
    expect(load(convert(text.replaceAll("\n", "\r"), "block").yaml!)).toBe(text)
  }
})

test("rejects binary data, malformed Unicode and oversized input", () => {
  for (const text of ["a\0b", "\uD800"])
    expect(convert(text, "block").error).toBe("readError")
  for (const text of [
    "a".repeat(maxBytes + 1),
    "漢".repeat(maxBytes / 2),
    "\n".repeat(10001),
    "\n".repeat(10000) + "a",
  ])
    expect(convert(text, "list").error).toBe("limit")
  expect(convert("a\n".repeat(10000), "list").yaml).toBeTruthy()
})

test("quotes indented root strings to avoid ambiguous block indentation", () => {
  for (const text of [" a\n  b", "\n x\n\n", " \n@next"]) {
    const yaml = convert(text, "block").yaml!
    expect(yaml.startsWith('"')).toBe(true)
    expect(load(yaml)).toBe(text)
  }
})

test("quotes date placeholders that other readers may reject as timestamps", () => {
  for (const text of ["0000-00-00", "2023-02-30"]) {
    expect(convert(text, "block").yaml).toBe("'" + text + "'\n")
    expect(convert(text, "list").yaml).toBe("- '" + text + "'\n")
  }
})
