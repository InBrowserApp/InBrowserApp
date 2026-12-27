import { expect, it } from "vitest"
import { convert, limit, sample } from "./convert"

function query(source: string) {
  return JSON.parse(convert(source, false).text!)
}
it("reads a bare query, leading question mark and HTTP URL without fragments", () => {
  for (const input of [
    sample,
    "?" + sample,
    "https://example.com/path?" + sample + "#a=b",
  ]) {
    expect(query(input)).toEqual({
      q: "C++ guide",
      tag: ["web", "api"],
      page: "02",
    })
  }
  expect(
    query("name=Zo%C3%AB&city=上海&flag&&q=a=b%26c%23&x=%252B&=1")
  ).toEqual({
    name: "Zoë",
    city: "上海",
    flag: "",
    q: "a=b&c#",
    x: "%2B",
    "": "1",
  })
  expect(query("??x=y")).toEqual({ "?x": "y" })
  expect(query(" q=one&q=two  ")).toEqual({ " q": "one", q: "two  " })
})

it("keeps arbitrary names as data, including brackets and repeated encoded keys", () => {
  const text =
    "__proto__=a&item[]=b&%69tem%5B%5D=c&constructor=&a.b=01&__proto__=d"
  expect(Object.entries(query(text))).toEqual([
    ["__proto__", ["a", "d"]],
    ["item[]", ["b", "c"]],
    ["constructor", ""],
    ["a.b", "01"],
  ])
})

it("encodes exact scalar tokens and array items in order", () => {
  const source =
    '{"id":9007199254740993,"q":["1 2","+",""],"x":true,"＆":[2.00,1e+9,false,"🍐"]}'
  const text = convert(source, true).text!
  expect(text).toBe(
    "id=9007199254740993&q=1+2&q=%2B&q=&x=true&%EF%BC%86=2.00&%EF%BC%86=1e%2B9&%EF%BC%86=false&%EF%BC%86=%F0%9F%8D%90"
  )
  expect(query(text)).toMatchObject({
    id: "9007199254740993",
    q: ["1 2", "+", ""],
    x: "true",
    "＆": ["2.00", "1e+9", "false", "🍐"],
  })
})

it("rejects malformed and ambiguous data", () => {
  expect(convert(" ", false)).toEqual({ text: "" })
  expect(convert("https://example.org/#?x=1", false).error).toBe("noQuery")
  expect(convert("https://[?", false).error).toBe("invalidURL")
  expect(convert("{}", false).error).toBe("switch")
  for (const text of ["a=%GG", "%C3%28=x"])
    expect(convert(text, false).error).toBe("encoding")
  for (const text of [
    '{"a":1,"\\u0061":2}',
    '{"a":1,}',
    '{"a":1/*x*/}',
    '{"a":"\\ud800"}',
    '{"\\ud800":0}',
    "x=5",
  ])
    expect(convert(text, true).error).toBe("invalidJson")
  for (const text of [
    '{"a":null}',
    '{"a":[]}',
    '{"a":{}}',
    '{"a":[[5]]}',
    "[]",
    "{}",
    "[".repeat(30000) + "]".repeat(30000),
  ])
    expect(convert(text, true).error).toBe("shape")
})

it("bounds input, pretty printing, percent expansion and repeated long keys", () => {
  expect(convert("a".repeat(limit + 1), false).error).toBe("large")
  expect(convert("a=".repeat(limit / 2), false).error).toBe("large")
  expect(convert(JSON.stringify({ q: "魚".repeat(12000) }), true).error).toBe(
    "large"
  )
  expect(
    convert(JSON.stringify({ ["x".repeat(5000)]: Array(30).fill(1) }), true)
      .error
  ).toBe("large")
})
