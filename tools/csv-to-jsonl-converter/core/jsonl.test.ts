import { expect, it } from "vitest"
import { convert } from "./jsonl"
import { limit } from "../limit"

it("preserves CSV strings, physical line breaks and ordered, unusual keys", () => {
  const table =
    '\ufeffsep=;\r\n2;1;__proto__\r\n001;"a;b";"x""y"\r\n\r\ntrue;;"é\r\n🎈"\r\n'
  expect(convert(table, "", true, false)).toEqual({
    text: '{"2":"001","1":"a;b","__proto__":"x\\"y"}\n{"2":"true","1":"","__proto__":"é\\r\\n🎈"}\n',
    rows: 2,
    columns: 3,
    delimiter: ";",
  })
  expect(convert('\n""\n', ",", false, false)).toMatchObject({
    text: '{"column1":""}\n',
  })
})
it("detects only complete JSON scalar tokens without rounding", () => {
  const literals = [
    "true",
    "false",
    "null",
    "-0",
    "90071992547409931",
    "-1.25e+45",
    "0.00",
  ]
  const strings = [
    "01",
    "-01",
    "1.",
    "+2",
    " 1",
    "1 ",
    "NULL",
    "TRUE",
    "",
    "[]",
    "1e",
    "NaN",
  ]
  const line = [...literals, ...strings].join("|")
  const expected = [...literals, ...strings.map((x) => JSON.stringify(x))].map(
    (x, i) => '"column' + (i + 1) + '":' + x
  )
  expect(convert(line, "|", false, true)).toMatchObject({
    text: "{" + expected.join(",") + "}\n",
  })
})
it("rejects missing or duplicate keys without dropping values", () => {
  for (const h of ["a,a", "a,", " ,b"])
    expect(convert(h + "\nx,y", ",", true, false)?.error).toBe("keys")
  expect(convert("x\n1\n2", "", true, true)).toMatchObject({
    text: '{"x":1}\n{"x":2}\n',
  })
  expect(convert("x,y;z\n1,2;3", "", true, true)?.error).toBe("ambiguous")
  expect(convert('x,y\n1,"2', "", true, true)?.error).toBe("invalid")
  expect(convert("\n", "", true, false)).toBeNull()
})
it("bounds UTF-8 input and repeated key expansion", () => {
  for (const input of [
    "a".repeat(limit + 1),
    "茶".repeat(limit / 2),
    "a,".repeat(100),
  ])
    expect(convert(input, ",", true, false)?.error).toBe("large")
  expect(
    convert("🧪".repeat(3000) + "\n" + "x\n".repeat(700), ",", true, false)
      ?.error
  ).toBe("big")
})

it("detects spreadsheet columns after leading blank lines", () => {
  for (const d of [";", "\t"])
    expect(
      convert(
        "\ufeff" + "\r\n".repeat(25) + "a" + d + "b\n1" + d + "2",
        "",
        true,
        true
      )
    ).toEqual({ columns: 2, rows: 1, delimiter: d, text: '{"a":1,"b":2}\n' })
})
