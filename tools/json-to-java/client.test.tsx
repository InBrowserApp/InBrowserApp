import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import { generate, readSample } from "./core/generate"
afterEach(cleanup)
function output(json: string, name = "Response") {
  const result = generate(readSample(json), name)
  if ("error" in result) throw Error(result.error)
  return result
}
it("merges every record including missing fields and nested arrays", () => {
  const { code, unknown } = output(
    '[{"user_id":1,"child":{"id":2},"tags":[["xx"]]}, {"user_id":2,"name":"secret","active":true}]'
  )
  for (const s of [
    "extends ArrayList<Response.Item>",
    "public static class Item",
    '@JsonProperty("user_id")',
    "Long userId;",
    "ChildModel child;",
    "List<List<String>> tags;",
    "String name;",
    "Boolean active;",
  ])
    expect(code).toContain(s)
  expect(code).not.toContain("secret")
  expect(unknown).toBe(false)
})
it("maps exact tokens and falls back for ambiguous values", () => {
  const { code, unknown } = output(
    '{"min":-9223372036854775808,"max":9223372036854775808,"big":12345678901234567890123,"price":[1,2.50,1e5],"mixed":[1,"one"],"none":null,"missing":[]}'
  )
  for (const s of [
    "Long min;",
    "BigInteger max;",
    "BigInteger big;",
    "List<BigDecimal> price;",
    "List<JsonNode> mixed;",
    "JsonNode none;",
    "List<JsonNode> missing;",
  ])
    expect(code).toContain(s)
  expect(unknown).toBe(true)
  expect(output("{}").code).toMatch(/^public class Response/)
})
it("disambiguates identifiers while preserving keys", () => {
  const { code } = output(
    JSON.stringify({
      class: 1,
      Class: 2,
      "3 cats": true,
      'a"b': 1,
      用户: [],
      "a-b": {},
      "a.b": {},
    }),
    "ABModel"
  )
  for (const s of [
    "Long class_;",
    "Long class__2;",
    "Boolean field3Cats;",
    '@JsonProperty("a\\"b")',
    "\\u7528\\u6237",
    "class ABModel_2",
    "class ABModel_3",
  ])
    expect(code).toContain(s)
})
it("rejects empty keys, duplicates, unsuitable class names and oversized models", () => {
  for (const text of ['{"":1}', '{"a":0,"a":1}'])
    expect(generate(readSample(text), "Data")).toEqual({ error: "invalid" })
  for (const name of [
    "bad",
    "List",
    "String",
    "ArrayList",
    "JsonNode",
    "A".repeat(65),
  ])
    expect(generate(readSample("{}"), name)).toEqual({ error: "badName" })
  for (const [count, value, key] of [
    [200, {}, "k"],
    [2001, 1, "k"],
    [1400, 1, "k".repeat(145)],
  ] as const) {
    const text = JSON.stringify(
      Object.fromEntries(
        Array.from({ length: count }, (_, i) => [key + i, value])
      )
    )
    expect(generate(readSample(text), "Data")).toEqual({ error: "limit" })
  }
})
it("updates the Java file name and hides stale code on invalid input", () => {
  render(<Client messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.sample }))
  expect(screen.getByRole("link").getAttribute("download")).toBe(
    "Response.java"
  )
  fireEvent.change(screen.getByLabelText(m.name), {
    target: { value: "Users" },
  })
  expect(screen.getByRole("link").getAttribute("download")).toBe("Users.java")
  fireEvent.change(screen.getByLabelText(m.input), { target: { value: "{" } })
  screen.getByText(m.invalid)
  expect(screen.queryByRole("link")).toBeNull()
})

it("bounds dense samples and numbers that Jackson cannot read", () => {
  for (const json of [
    "[" + "{},".repeat(100000) + "0]",
    "[" + "9".repeat(1001) + "]",
    "[false,1e2147483648]",
    '{"v":1.2e-2147483647}',
  ])
    expect(generate(readSample(json), "Data")).toEqual({ error: "limit" })
  expect(output("[1e2,1.123e-4]").code).toContain("ArrayList<BigDecimal>")
  expect(output("[" + "9".repeat(1000) + "]").code).toContain(
    "ArrayList<BigInteger>"
  )
})
