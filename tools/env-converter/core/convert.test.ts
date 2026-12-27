import { describe, expect, test } from "vitest"
import { load, JSON_SCHEMA } from "js-yaml"
import { convert, jsonErrorLine } from "./convert"
import { parseEnv } from "@workspace/dotenv"
import { interpolate, type Format } from "../types"

describe("conversion", () => {
  test.each(["", " \n\t"])(
    "returns an empty state for blank input",
    (input) => {
      expect(convert(input, "env", "json")).toEqual({
        state: "empty",
        output: "",
        values: {},
        diagnostics: [],
      })
    }
  )

  test("keeps warnings exportable and errors clear the output", () => {
    expect(convert("A=one\nA=two", "env", "json")).toMatchObject({
      state: "converted",
      output: '{\n  "A": "two"\n}',
    })
    expect(convert('A="bad', "env", "json")).toMatchObject({
      state: "error",
      output: "",
    })
    expect(convert("# only comments", "env", "json").output).toBe("{}")
    expect(convert("{}", "json", "env").output).toBe("")
  })

  test("quotes YAML strings and preserves their exact values on return", () => {
    const yaml = convert(
      "A=0012\nB=false\nC=null\nD=2026-01-01\nE=on\nF=",
      "env",
      "yaml"
    )
    expect(yaml.state).toBe("converted")
    expect(load(yaml.output, { schema: JSON_SCHEMA })).toEqual({
      A: "0012",
      B: "false",
      C: "null",
      D: "2026-01-01",
      E: "on",
      F: "",
    })
    expect(convert(yaml.output, "yaml", "env").values).toEqual(yaml.values)
  })

  test.each(["json", "yaml"] as const)(
    "accepts flat %s scalars and validates the object shape",
    (format) => {
      const input =
        format === "json"
          ? '{"PORT":3000,"DEBUG":false,"ENABLED":true,"EMPTY":""}'
          : 'PORT: 3000\nDEBUG: false\nENABLED: true\nEMPTY: ""'
      expect(convert(input, format, "env")).toMatchObject({
        state: "converted",
        output: "PORT=3000\nDEBUG=false\nENABLED=true\nEMPTY=",
      })
      for (const invalid of ["null", "[]", "1", '"string"', "true"]) {
        expect(convert(invalid, format, "env").diagnostics[0]?.code).toBe(
          "rootObject"
        )
      }
    }
  )

  test("YAML dates stay strings; null, nested values, invalid keys and nonfinite numbers are errors", () => {
    expect(convert("DATE: 2026-01-01", "yaml", "env").output).toBe(
      "DATE=2026-01-01"
    )
    const result = convert(
      "BAD-KEY: x\nNULL: null\nARRAY: []\nNESTED: {}",
      "yaml",
      "env"
    )
    expect(result.state).toBe("error")
    expect(result.diagnostics.map((item) => item.code)).toEqual([
      "invalidKey",
      "invalidValue",
      "invalidValue",
      "invalidValue",
    ])
    expect(
      convert('{"INFINITE":1e999}', "json", "env").diagnostics[0]?.code
    ).toBe("invalidValue")
    expect(convert("# no mapping", "yaml", "env").diagnostics[0]?.code).toBe(
      "syntax"
    )
  })

  test.each([
    ["json", '{"A":"1","A":"2"}', 1],
    ["json", '{"A":"1","\\u0041":"2"}', 1],
    ["yaml", "A: one\nA: two", 2],
    ["yaml", "A: [", 1],
    ["json", '{"A":1,}', 1],
    ["json", "{'A':1}", 1],
    ["json", "// comment\n{}", undefined],
    ["json", "{", 1],
  ] as [Format, string, number | undefined][])(
    "rejects invalid or duplicate %s keys",
    (format, input, line) => {
      const result = convert(input, format, "env")
      expect(result.state).toBe("error")
      expect(result.output).toBe("")
      expect(result.diagnostics).toMatchObject([
        {
          code: "syntax",
          severity: "error",
          format: format.toUpperCase(),
          line,
        },
      ])
    }
  )

  test("serializes difficult values without changing their contents", () => {
    const values = {
      EMPTY: "",
      SIMPLE: "a=b",
      HASH: "a#b",
      SPACE: " a ",
      SINGLE: "it's #fine",
      BACKTICK: "both'\" #yes",
      SLASH: "a space\\",
      LITERAL: "literal\\n",
      MIXED: "all'\"`",
      SMART: "“value”",
      CR: "a\rb",
      NEWLINE: "a\nb",
      TWO: "'\\n #hash",
      ALL_QUOTES_SPACES: 'He said "it\'s `fine`"',
    }
    const env = convert(JSON.stringify(values), "json", "env")
    expect(env.state).toBe("converted")
    expect(convert(env.output, "env", "json").values).toEqual(values)
    expect(convert(env.output, "env", "json").diagnostics).toEqual([])
  })

  test("reports values that cannot be represented in the supported dotenv syntax", () => {
    for (const value of [
      "all'\"` #hash",
      "'\"\r",
      "'\"\\n #hash`",
      "'\"`\nmultiline",
    ]) {
      const result = convert(JSON.stringify({ KEY: value }), "json", "env")
      expect(result).toMatchObject({
        state: "error",
        output: "",
        diagnostics: [
          { code: "unrepresentable", severity: "error", key: "KEY" },
        ],
      })
    }
  })

  test.each([" #space\\", "it's #space\\", "both'\" #space\\"])(
    "keeps later assignments after a quoted trailing backslash",
    (value) => {
      const values = { A: value, B: "#hash", C: "foo'\"`", D: "next" }
      const result = convert(JSON.stringify(values), "json", "env")
      expect(result.state).toBe("converted")
      expect(parseEnv(result.output)).toEqual({ values, diagnostics: [] })
    }
  )

  test("keeps special object keys as data through every format", () => {
    const env = "__proto__=safe\nconstructor=also_safe\ntoString=value"
    const json = convert(env, "env", "json").output
    expect(JSON.parse(json)).toEqual(
      JSON.parse(
        '{"__proto__":"safe","constructor":"also_safe","toString":"value"}'
      )
    )
    const yaml = convert(json, "json", "yaml").output
    expect(convert(yaml, "yaml", "env").output).toBe(env)
  })

  test("formats localized diagnostic placeholders without touching unknown tokens", () => {
    expect(interpolate("{key}, {line}, {missing}", { key: "A", line: 3 })).toBe(
      "A, 3, {missing}"
    )
  })

  test("locates JSON errors and keeps the parser explanation", () => {
    const result = convert('{\n  "A": 1\n  "B": 2\n}', "json", "env")
    expect(result.diagnostics[0]).toMatchObject({ code: "syntax", line: 3 })
    expect(result.diagnostics[0]?.detail).toContain("JSON")
    expect(jsonErrorLine("Unexpected token at position 4", "{\r\n A}")).toBe(2)
    expect(jsonErrorLine("Unexpected end of JSON input", "{\n")).toBe(2)
    expect(
      jsonErrorLine("JSON.parse: unexpected character at line 3 column 1", "")
    ).toBe(3)
    expect(
      jsonErrorLine("Unexpected token, input is not valid JSON", "bad")
    ).toBeUndefined()
    expect(
      jsonErrorLine(
        'Unexpected token, "line 999 column 1" is not valid JSON',
        "bad"
      )
    ).toBeUndefined()
  })
})
