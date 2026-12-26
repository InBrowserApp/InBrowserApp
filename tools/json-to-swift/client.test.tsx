import { renderToString } from "react-dom/server"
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

it("merges records and preserves wire keys without leaking sample values", () => {
  const { code, unknown } = output(
    '[{"user_id":1,"name":"Ada","active":true},{"user_id":2,"name":null}]'
  )
  for (const s of [
    "typealias Response = [ResponseItem]",
    "struct ResponseItem: Codable",
    "let userId: Int64",
    "let active: Bool?",
    "let name: String?",
    'case userId = "user_id"',
    "case active",
  ])
    expect(code).toContain(s)
  expect(code).not.toContain("Ada")
  expect(unknown).toBe(false)
})

it("handles collisions, nested optional arrays, Swift keywords and standard types", () => {
  const { code } = output(
    '{"a-b":{"list":[[1,null],[]]},"a.b":{"id":2},"self":false,"string":{"id":1}}',
    "AB"
  )
  for (const s of [
    "let aB: AB_2",
    "let list: [[Int64?]]",
    "let aB_2: AB_3",
    "let self_: Bool",
    "let string: String_2",
  ])
    expect(code).toContain(s)
  expect(output("[1,2]").code).toBe("typealias Response = [Int64]\n")
})

it("quotes Swift interpolation, supplementary scalars and control characters", () => {
  const { code } = output(
    JSON.stringify({ "\\(secret)": 1, 'a"b\\c\f': true, "🐝": 1, "": 1 })
  )
  for (const s of [
    "\\u{5c}(secret)",
    "a\\u{22}b\\u{5c}c\\u{c}",
    "\\u{1f41d}",
    '= ""',
  ])
    expect(code).toContain(s)
})

it("handles signed, unsigned and mixed numbers without rounding wide integers into Double", () => {
  const { code, unknown } = output(
    '{"min":-9223372036854775808,"max":18446744073709551615,"price":[1,2.5],"wide":[9223372036854775807,2.5],"zero":0e123,"items":[],"mixed":[1,true],"x":{},"n":null}'
  )
  expect(unknown).toBe(true)
  for (const s of [
    "min: Int64",
    "max: UInt64",
    "price: [Double]",
    "zero: Double",
    "n: JSONValue?",
    "enum JSONValue: Codable",
  ])
    expect(code).toContain(s)
  expect(code).toContain("let x: JSONValue")
  for (const k of ["wide", "mixed", "items"])
    expect(code).toContain("let " + k + ": [JSONValue]")
  expect(output("{}").code).toContain("typealias Response = JSONValue")
})

it("rejects out-of-range numbers and overlapping keys even in mixed arrays", () => {
  expect(output('[true,{"é":1},{"e\\u0301":2}]').unknown).toBe(true)
  for (const value of [
    "18446744073709551616",
    "-9223372036854775809",
    "123456789012345678901",
    "1e-500",
    "1e309",
    '{"items":[{"é":1,"e\\u0301":2}]}',
  ]) {
    expect(generate(readSample("[true," + value + "]"), "Response")).toEqual({
      error: "invalid",
    })
  }
})

it("rejects ambiguous Swift keys, reserved names and excessive generated models", () => {
  expect(generate(readSample("42"), "Response")).toEqual({ error: "root" })
  for (const text of ['{"a":1,"a":2}', '[{"é":1},{"e\\u0301":2}]'])
    expect(generate(readSample(text), "Response")).toEqual({ error: "invalid" })
  for (const name of ["Self", "String", "JSONValue", "invalid", "A".repeat(65)])
    expect(generate(readSample("{}"), name)).toEqual({ error: "badName" })
  const fields = (count: number, key: string, value: unknown) =>
    Object.fromEntries(
      Array.from({ length: count }, (_, i) => [key + i, value])
    )
  for (const object of [
    fields(201, "v", { a: true }),
    fields(500, "語".repeat(100), 1),
  ])
    expect(generate(readSample(JSON.stringify(object)), "Response")).toEqual({
      error: "limit",
    })
})

it("updates Swift filenames and removes stale code on errors", () => {
  render(<Client messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.sample }))
  expect(screen.getByRole("link").getAttribute("download")).toBe(
    "Response.swift"
  )
  fireEvent.change(screen.getByLabelText(m.name), {
    target: { value: "Users" },
  })
  expect(screen.getByRole("link").getAttribute("download")).toBe("Users.swift")
  fireEvent.change(screen.getByLabelText(m.input), { target: { value: "{" } })
  screen.getByText(m.invalid)
  expect(screen.queryByRole("link")).toBeNull()
})

it("keeps a pasted sample and root name entered before hydration", () => {
  const container = document.body.appendChild(document.createElement("div"))
  const app = <Client messages={m} />
  container.innerHTML = renderToString(app)
  container.querySelector("textarea")!.value = '{"early":42}'
  screen.getByLabelText<HTMLInputElement>(m.name).value = "Order"
  render(app, { container, hydrate: true })
  expect(screen.getByRole("link").getAttribute("download")).toBe("Order.swift")
  fireEvent.change(screen.getByLabelText(m.name), { target: { value: "Cart" } })
  expect(container.querySelector("code")?.textContent).toContain(
    "let early: Int64"
  )
})
