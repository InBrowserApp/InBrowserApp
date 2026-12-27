import { describe, expect, test } from "vitest"
import { parseEnv } from "./index"

describe(".env parsing", () => {
  test("preserves strings, whitespace, comments, export, BOM and line endings", () => {
    const result = parseEnv(
      '\uFEFF# header\r\n export PORT = 0030 # port\rDEBUG=false\nEMPTY=\nSPACES=  value  \nHASH=" a # b " # comment\nEQ=a=b=c\nNAME=O\'Reilly\nREF=${PORT}\nCMD=$(echo hi)\nexport=plain'
    )
    expect(result.diagnostics).toEqual([])
    expect(result.values).toEqual({
      PORT: "0030",
      DEBUG: "false",
      EMPTY: "",
      SPACES: "value",
      HASH: " a # b ",
      EQ: "a=b=c",
      NAME: "O'Reilly",
      REF: "${PORT}",
      CMD: "$(echo hi)",
      export: "plain",
    })
  })

  test("handles each quote, literal escapes, multiline values and escaped matching quotes", () => {
    const result = parseEnv(
      'A="first\\nsecond\\rthird"\nB=\'literal\\n\'\nC=`some # text`\nD="first\nsecond"\nE="a\\"b"\nF=\'path with space\\\'\nG=""\nH=\'multi\nline\'\nI=`back\nticks`'
    )
    expect(result.diagnostics).toEqual([])
    expect(result.values).toEqual({
      A: "first\nsecond\rthird",
      B: "literal\\n",
      C: "some # text",
      D: "first\nsecond",
      E: 'a\\"b',
      F: "path with space\\",
      G: "",
      H: "multi\nline",
      I: "back\nticks",
    })
  })

  test("reports duplicate definitions at physical lines with last value winning", () => {
    const result = parseEnv(
      'A="multi\nline"\nA=second\nA=third\na=other\n__proto__=safe\nconstructor=safe'
    )
    expect(result.values.A).toBe("third")
    expect(result.values.a).toBe("other")
    expect(result.values.__proto__).toBe("safe")
    expect(result.values.constructor).toBe("safe")
    expect(result.diagnostics).toEqual([
      {
        code: "duplicate",
        severity: "warning",
        key: "A",
        line: 3,
        previousLine: 1,
      },
      {
        code: "duplicate",
        severity: "warning",
        key: "A",
        line: 4,
        previousLine: 1,
      },
    ])
  })

  test("preserves spaces inside multiline quotes, including blank lines", () => {
    expect(
      parseEnv("A=\"first  \n   \n  last \"\nB=' value \nnext  '")
    ).toEqual({
      values: { A: "first  \n   \n  last ", B: " value \nnext  " },
      diagnostics: [],
    })
  })

  test.each(["'", '"', "`"])(
    "resolves escaped %s delimiters before comments and across lines",
    (quote) => {
      const path = "C:\\path\\"
      const escaped = `first \\${quote}quoted\\${quote}\nsecond`
      const result = parseEnv(
        `  export A = ${quote}${path}${quote} # ${quote}windows${quote}\nB=${quote}${escaped}${quote}\nC=after`
      )
      expect(result.diagnostics).toEqual([])
      expect(result.values).toEqual({ A: path, B: escaped, C: "after" })
    }
  )

  test("keeps diagnostics and later assignments on their physical lines", () => {
    const result = parseEnv(
      'A="first\nsecond" junk\nB=valid\nC="escaped\\"but unclosed'
    )
    expect(result.values).toEqual({ B: "valid" })
    expect(result.diagnostics.map(({ code, line }) => [code, line])).toEqual([
      ["trailingText", 1],
      ["unclosedQuote", 4],
    ])
  })

  test("finds malformed assignments, keys, trailing text and curly quotes", () => {
    const result = parseEnv(
      'missing\n=empty\n1BAD=x\nA.B=x\nA="value" junk\nB=“curly”\nC=\'ok\' # valid\nD="unterminated\nnext line'
    )
    expect(result.diagnostics.map(({ code, line }) => [code, line])).toEqual([
      ["assignment", 1],
      ["invalidKey", 2],
      ["invalidKey", 3],
      ["invalidKey", 4],
      ["trailingText", 5],
      ["smartQuote", 6],
      ["unclosedQuote", 8],
    ])
    expect(result.values).toEqual({ B: "“curly”", C: "ok" })
  })

  test.each(["'", '"', "`"])(
    "reports a missing %s closing quote at EOF",
    (quote) => {
      expect(parseEnv(`KEY=${quote}unfinished`).diagnostics).toEqual([
        {
          code: "unclosedQuote",
          severity: "error",
          line: 1,
          key: "KEY",
          quote,
        },
      ])
    }
  )
})
