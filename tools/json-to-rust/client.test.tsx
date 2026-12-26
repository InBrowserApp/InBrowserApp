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

it("merges records and wraps missing fields and nullable values in Option", () => {
  const { code, unknown } = output(
    '[{"userId":1,"name":"Ada","active":true},{"userId":2,"name":null}]'
  )
  expect(code).toContain("pub type Response = Vec<ResponseItem>;")
  expect(code).toContain(
    "#[derive(Debug, serde::Serialize, serde::Deserialize)]\npub struct ResponseItem {"
  )
  expect(code).toContain('#[serde(rename = "userId")]\n    pub user_id: i64,')
  expect(code).toContain("pub name: Option<String>,")
  expect(code).toContain("pub active: Option<bool>,")
  expect(code).not.toContain("Ada")
  expect(unknown).toBe(false)
})

it("handles nested arrays, Rust keywords, reserved types and name collisions", () => {
  const { code } = output(
    '{"a_b2":{"id":3},"a-b":{"list":[[1,null],[]]},"a.b":{"id":2},"type":false,"string":{"id":1},"123":true}',
    "AB"
  )
  for (const field of [
    "pub a_b: AB3",
    "pub list: Vec<Vec<Option<i64>>>",
    "pub a_b_2: AB4",
    "pub type_field: bool",
    "pub string: String2",
    "pub field_123: bool",
  ])
    expect(code).toContain(field)
  expect(output("[1,2]").code).toBe("pub type Response = Vec<i64>;\n")
})

it("escapes quotes, controls and Unicode scalar values in serde attributes", () => {
  const { code } = output(
    JSON.stringify({ 'a"b\\c\f': true, "用😀\u202e": "value", "": 1 })
  )
  expect(code).toContain("a\\u{22}b\\u{5c}c\\u{c}")
  expect(code).toContain("\\u{7528}\\u{1f600}\\u{202e}")
  expect(code).toContain('#[serde(rename = "")]')
})

it("uses exact integer ranges and falls back when types or precision conflict", () => {
  const { code, unknown } = output(
    '{"min":-9223372036854775808,"max":[0,9223372036854775807,18446744073709551615],"huge":123456789012345678901,"overflow":18446744073709551616,"signed":[-1,9223372036854775808],"price":[1,-1,2.5,-0],"wide":[9223372036854775807,2.5],"small":1e-500,"zero":0e123,"big":1e309,"items":[],"mixed":[1,true],"x":{},"n":null}'
  )
  expect(unknown).toBe(true)
  expect(code).toContain("pub min: i64")
  expect(code).toContain("pub max: Vec<u64>")
  expect(code).toContain("pub price: Vec<f64>")
  expect(code).toContain("pub zero: f64")
  for (const key of ["overflow", "huge", "big", "small", "x"])
    expect(code).toContain("pub " + key + ": serde_json::Value")
  for (const key of ["wide", "signed", "mixed", "items"])
    expect(code).toContain("pub " + key + ": Vec<serde_json::Value>")
  expect(code).toContain("pub n: Option<serde_json::Value>")
  expect(output("{}").code).toContain("pub type Response = serde_json::Value;")
})
it("shows how to preserve extreme numbers even inside heterogeneous arrays", () => {
  for (const sample of [
    "[1.7976931348623158e308]",
    "[1e999]",
    "[1e-999]",
    '[true,{"id":18446744073709551616}]',
  ]) {
    const { code, unknown } = output(sample)
    expect(unknown).toBe(true)
    expect(code).toContain(
      "// cargo add serde_json --features arbitrary_precision"
    )
    expect(code).toContain("Vec<serde_json::Value>")
  }
  expect(output("[1e200]").code).toBe("pub type Response = Vec<f64>;\n")
})

it("rejects unsupported roots, duplicate keys, reserved names and models over limits", () => {
  expect(generate(readSample("42"), "Data")).toEqual({ error: "root" })
  expect(generate(readSample('{"a":1,"a":2}'), "Data")).toEqual({
    error: "invalid",
  })
  for (const name of ["Self", "invalid", "Option", "A".repeat(65)])
    expect(generate(readSample("{}"), name)).toEqual({ error: "badName" })
  const fields = (count: number, key: string, value: unknown) =>
    Object.fromEntries(
      Array.from({ length: count }, (_, i) => [key + i, value])
    )
  for (const object of [
    fields(2001, "k", 1),
    fields(20, "v", fields(10, "k", { a: true })),
    fields(10, "v", fields(50, "語".repeat(100), 1)),
  ])
    expect(generate(readSample(JSON.stringify(object)), "Data")).toEqual({
      error: "limit",
    })
})

it("updates Rust filenames and removes stale code on errors", () => {
  render(<Client messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.sample }))
  expect(screen.getByRole("link").getAttribute("download")).toBe("Response.rs")
  fireEvent.change(screen.getByLabelText(m.name), {
    target: { value: "Users" },
  })
  expect(screen.getByRole("link").getAttribute("download")).toBe("Users.rs")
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
  expect(screen.getByRole("link").getAttribute("download")).toBe("Order.rs")
  fireEvent.change(screen.getByLabelText(m.name), { target: { value: "Cart" } })
  expect(container.querySelector("code")?.textContent).toContain(
    "pub early: i64"
  )
})
