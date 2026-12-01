import { parse } from "papaparse"
import { describe, expect, it } from "vitest"

import { convertJsonlToCsv, type ConversionOptions } from "./convert"

const defaults: ConversionOptions = { delimiter: ",", escapeFormulas: true }

describe("JSONL to CSV", () => {
  it("unions headers in first-seen order and keeps nested JSON and exact numbers", () => {
    const result = convertJsonlToCsv(
      [
        '\uFEFF{"id":900719925474099312345,"text":"a, \\"quote\\"", "tags": ["a", 12345678901234567890]}',
        "",
        '{"id":-1.0e+21,"2":{"raw":1e400},"0":true,"__proto__":"safe"}',
        '{"text":"first\\nsecond","2":null,"id":1,"id":2}',
      ].join("\r\n"),
      defaults
    )
    expect(result).toMatchObject({ kind: "success", rows: 3, columns: 6 })
    if (result.kind !== "success") return
    expect(parse<string[]>(result.csv).data).toEqual([
      ["id", "text", "tags", "2", "0", "__proto__"],
      [
        "900719925474099312345",
        'a, "quote"',
        '["a", 12345678901234567890]',
        "",
        "",
        "",
      ],
      ["-1.0e+21", "", "", '{"raw":1e400}', "true", "safe"],
      ["2", "first\nsecond", "", "", "", ""],
    ])
  })

  it("escapes formula-like strings and headers while preserving numeric tokens", () => {
    const input = '{"=HEADER":"=1+1","number":-42,"text":"-3","tab":"\\t=1"}'
    expect(convertJsonlToCsv(input, { ...defaults, delimiter: ";" })).toEqual({
      kind: "success",
      csv: "'=HEADER;number;text;tab\r\n'=1+1;-42;'-3;'\t=1",
      rows: 1,
      columns: 4,
    })
    expect(
      convertJsonlToCsv(input, { delimiter: "\t", escapeFormulas: false })
    ).toMatchObject({
      csv: '=HEADER\tnumber\ttext\ttab\r\n=1+1\t-42\t-3\t"\t=1"',
    })
  })

  it("keeps empty one-column records in the output", () => {
    expect(
      convertJsonlToCsv('{"":null}\n{}\n{"":"v"}', defaults)
    ).toMatchObject({
      csv: '""\r\n""\r\n""\r\nv',
    })
  })

  it.each([
    "{",
    '{"id":1,}',
    '{"id":01}',
    '{"id":1/* comment */}',
    '{"id":"\\x"}',
    '{"id":1}{}',
    "NaN",
  ])("reports the physical line of invalid JSON (%s)", (invalid) => {
    expect(
      convertJsonlToCsv(`{"id":1}\n\n${invalid}\n{"id":2}`, defaults)
    ).toEqual({
      kind: "invalidJson",
      line: 3,
    })
  })

  it.each(["null", "[]", '"text"', "0", "true"])(
    "rejects a non-object record (%s)",
    (source) => {
      expect(convertJsonlToCsv(source, defaults)).toEqual({
        kind: "notObject",
        line: 1,
      })
    }
  )

  it("reports when there are no records or no fields", () => {
    expect(convertJsonlToCsv(" \r\n \t", defaults)).toEqual({
      kind: "noRecords",
    })
    expect(convertJsonlToCsv("{}\n{}", defaults)).toEqual({ kind: "noColumns" })
  })
})

it("keeps distinct headers when spreadsheet escaping adds an apostrophe", () => {
  const result = convertJsonlToCsv(
    JSON.stringify({ "=x": 1, "'=x": 2 }),
    defaults
  )
  expect(result).toMatchObject({ csv: "'=x,''=x\r\n1,2" })
})

it("quotes a literal header that looks like a separator directive", () => {
  expect(convertJsonlToCsv('{"sep=;":"value"}', defaults)).toMatchObject({
    csv: '"sep=;"\r\nvalue',
  })
})
