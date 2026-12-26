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

it("distinguishes an absent key from a required nullable one", () => {
  const { code, unknown } = output(
    '[{"user_id":1,"name":"Ada","active":true},{"user_id":2,"name":null}]'
  )
  expect(code).toContain("typealias Response = List<ResponseItem>")
  expect(code).toContain("@Serializable\ndata class ResponseItem(")
  expect(code).toContain('@SerialName("user_id")\n    val userId: Long,')
  expect(code).toContain("val name: String?,")
  expect(code).toContain("val active: Boolean? = null,")
  expect(code).not.toContain("Ada")
  expect(unknown).toBe(false)
})

it("merges nested arrays, preserves nullable items and disambiguates model names", () => {
  const { code } = output(
    '{"a-b":{"list":[[1,null],[]]},"a.b":{"id":2},"val":false,"string":{"id":1}}',
    "AB"
  )
  for (const field of [
    "val aB: AB_2",
    "val list: List<List<Long?>>",
    "val aB_2: AB_3",
    "val val_: Boolean",
    "val string: String_2",
  ])
    expect(code).toContain(field)
  expect(output("[1,2]").code).toBe("typealias Response = List<Long>\n")
})

it("escapes templates, controls and non-ASCII keys without losing the original wire names", () => {
  const { code } = output(
    JSON.stringify({ "${secret}": 1, 'a"b\\c\f': true, 用户: "value", "": 1 })
  )
  expect(code).toContain("\\u0024{secret}")
  expect(code).toContain("a\\u0022b\\u005cc\\u000c")
  expect(code).toContain("\\u7528\\u6237")
  expect(code).toContain('@SerialName("")')
})

it("keeps ambiguous data and numbers beyond the inferred range as JsonElement", () => {
  const { code, unknown } = output(
    '{"min":-9223372036854775808,"max":9223372036854775808,"huge":123456789012345678901,"price":[1,2.5],"wide":[9223372036854775807,2.5],"small":1e-500,"zero":0e123,"big":1e309,"items":[],"mixed":[1,true],"x":{},"n":null}'
  )
  expect(unknown).toBe(true)
  expect(code).toContain("val min: Long")
  expect(code).toContain("val price: List<Double>")
  expect(code).toContain("val zero: Double")
  for (const key of ["max", "huge", "big", "small", "x"])
    expect(code).toContain("val " + key + ": JsonElement")
  for (const key of ["wide", "mixed", "items"])
    expect(code).toContain("val " + key + ": List<JsonElement>")
  expect(code).toContain("val n: JsonElement?")
  expect(output("{}").code).toContain("typealias Response = JsonElement")
})

it("rejects unsupported roots, duplicate keys, reserved names and models over JVM limits", () => {
  expect(generate(readSample("42"), "Data")).toEqual({ error: "root" })
  expect(generate(readSample('{"a":1,"a":2}'), "Data")).toEqual({
    error: "invalid",
  })
  for (const name of ["List", "invalid", "JsonElement", "A".repeat(65)])
    expect(generate(readSample("{}"), name)).toEqual({ error: "badName" })
  const fields = (count: number, key: string, value: unknown) =>
    Object.fromEntries(
      Array.from({ length: count }, (_, i) => [key + i, value])
    )
  for (const object of [
    fields(101, "k", 1),
    fields(20, "v", fields(10, "k", { a: true })),
    fields(10, "v", fields(50, "語".repeat(100), 1)),
  ])
    expect(generate(readSample(JSON.stringify(object)), "Data")).toEqual({
      error: "limit",
    })
})

it("updates Kotlin filenames and removes stale code on errors", () => {
  render(<Client messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.sample }))
  expect(screen.getByRole("link").getAttribute("download")).toBe("Response.kt")
  fireEvent.change(screen.getByLabelText(m.name), {
    target: { value: "Users" },
  })
  expect(screen.getByRole("link").getAttribute("download")).toBe("Users.kt")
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
  expect(screen.getByRole("link").getAttribute("download")).toBe("Order.kt")
  fireEvent.change(screen.getByLabelText(m.name), { target: { value: "Cart" } })
  expect(container.querySelector("code")?.textContent).toContain(
    "val early: Long"
  )
})

it("does not shadow nested records with the serialization plugin's companion object", () => {
  const { code } = output('{"companion":{"id":1}}')
  expect(code).toContain("val companion: Companion_2,")
  expect(code).toContain("data class Companion_2(")
})
