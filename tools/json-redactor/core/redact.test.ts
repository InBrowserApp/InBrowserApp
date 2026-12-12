import { expect, test, vi } from "vitest"
import { visit } from "jsonc-parser"
import { scan, redact } from "./redact"

vi.mock("jsonc-parser", { spy: true })
function analyze(input: string) {
  const result = scan(input)
  if (typeof result === "string") throw new Error(result)
  return result
}
function mask(input: string, ...fields: string[]) {
  return redact(input, analyze(input), new Set(fields))
}
test("finds escaped and duplicate keys and preserves the exact other tokens", () => {
  const original =
    ' {\r\n "email":"private1","em\\u0061il": "private2", "id":9007199254740993, "id":1.400e-35, "Email": "keep"\r\n} '
  expect(analyze(original).fields).toEqual([
    { name: "email", suggested: true, count: 2 },
    { name: "id", suggested: false, count: 2 },
    { name: "Email", suggested: true, count: 1 },
  ])
  expect(mask(original, "email")).toEqual({
    text: original
      .replace("private1", "[REDACTED]")
      .replace("private2", "[REDACTED]"),
    count: 2,
  })
})
test("masks entire objects and arrays exactly once, keeping similarly named fields", () => {
  const source =
    '[null, {"box":[{"secret":42,"box":[1,2]},{"secret":false}],"other":{"secret":null}}, {"box":{},"boxId":-0}]'
  expect(mask(source, "box", "secret")).toEqual({
    text: '[null, {"box":"[REDACTED]","other":{"secret":"[REDACTED]"}}, {"box":"[REDACTED]","boxId":-0}]',
    count: 3,
  })
  expect(mask(source, "secret").count).toBe(3)
  expect(mask(source)).toEqual({ text: "", count: 0 })
})
test("matches literal property names safely including empty names, dots and __proto__", () => {
  const source =
    '{"":"a","x.y":"b","__proto__":{"a":"c"},"x":{"y":"keep"},"🌎":"d"}'
  const result = mask(source, "", "x.y", "__proto__", "🌎")
  expect(result.count).toBe(4)
  expect(JSON.parse(result.text).x.y).toBe("keep")
  expect(result.text).not.toMatch(/"[bcd]"/)
})
test("suggests common names regardless of separator and case without matching arbitrary substrings", () => {
  expect(
    analyze(
      '{"displayName":"a","apiKey":1,"x-api-key":2,"ACCESS_TOKEN":3,"tokenCount":7}'
    )
      .fields.filter((f) => f.suggested)
      .map((f) => f.name)
  ).toEqual(["apiKey", "x-api-key", "ACCESS_TOKEN"])
})
test("rejects invalid JSON, empty field lists and incomplete scans", () => {
  expect(scan('{"a":1,}')).toBe("invalid")
  expect(scan("[0,null,[],{}]")).toBe("noFields")
  vi.mocked(visit).mockImplementationOnce((_, visitor) => {
    visitor.onError!(1, 0, 1, 0, 0)
    return []
  })
  expect(scan('{"name":"hidden"}')).toBe("failed")
})
