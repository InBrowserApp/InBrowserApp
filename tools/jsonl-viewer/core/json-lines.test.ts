import { describe, expect, it } from "vitest"

import { formatJsonLine, parseJsonLines, searchJsonLines } from "./json-lines"

describe("parseJsonLines", () => {
  it("accepts every JSON value and keeps original line numbers across LF and CRLF", () => {
    const result = parseJsonLines(
      '{"id":1}\r\n[]\n"line\\nbreak"\r\n42\ntrue\nnull\n'
    )

    expect(result.lines.map(({ number, raw }) => [number, raw])).toEqual([
      [1, '{"id":1}'],
      [2, "[]"],
      [3, '"line\\nbreak"'],
      [4, "42"],
      [5, "true"],
      [6, "null"],
    ])
    expect(result.invalid).toEqual([])
  })

  it("reports blank lines, a BOM and malformed JSON without dropping valid neighbors", () => {
    const { lines, invalid } = parseJsonLines(
      '\uFEFF{"id":1}\n \t\n{"id":2,}\n\n42'
    )

    expect(lines).toHaveLength(5)
    expect(invalid.map(({ number, error }) => [number, error?.kind])).toEqual([
      [1, "bom"],
      [2, "blank"],
      [3, "syntax"],
      [4, "blank"],
    ])
    expect(invalid[2]?.error).toMatchObject({ message: expect.any(String) })
    expect(invalid[2]?.error).not.toMatchObject({
      message: expect.stringMatching(/line \d+ column \d+/),
    })
    expect(lines[4]).toEqual({ number: 5, raw: "42", error: null })
  })

  it("distinguishes an empty input, a blank line and a final terminator", () => {
    expect(parseJsonLines("").lines).toHaveLength(0)
    expect(parseJsonLines("\r\n").invalid).toHaveLength(1)
    expect(parseJsonLines("null\r\n").lines).toHaveLength(1)
    expect(parseJsonLines("null\n\n").invalid[0]?.number).toBe(2)
  })
})

describe("search and display", () => {
  it("searches the original text case-insensitively and keeps invalid matches", () => {
    const { lines } = parseJsonLines('{"event":"Login"}\n{"EVENT":}\nnull')

    expect(searchJsonLines(lines, " EVENT ")).toEqual(lines.slice(0, 2))
    expect(searchJsonLines(lines, "missing")).toEqual([])
    expect(searchJsonLines(lines, " ")).toBe(lines)
  })

  it("indents JSON without replacing exact numbers, duplicate keys or escaped strings", () => {
    expect(
      formatJsonLine('{"id":9007199254740993,"id":-0,"a":["\\u0061"]}')
    ).toBe(
      '{\n  "id": 9007199254740993,\n  "id": -0,\n  "a": [\n    "\\u0061"\n  ]\n}'
    )
  })
})
