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

it("merges records and makes missing fields optional", () => {
  const { code, unknown } = output(
    '[{"user_id":42,"name":"Ada","active":true},{"user_id":2,"name":null}]'
  )
  expect(code).toContain("typedef Response = List<ResponseItem>;")
  expect(code).toContain("final int userId;")
  expect(code).toContain('userId: json["user_id"] as int,')
  expect(code).toContain('"user_id": userId,')
  expect(code).toContain("final String? name;")
  expect(code).toContain("required this.name,")
  expect(code).toContain("final bool? active;")
  expect(code).not.toContain("required this.active")
  expect(code).not.toContain("Ada")
  expect(unknown).toBe(false)
})
it("decodes and encodes nullable lists of nullable models", () => {
  const { code } = output(
    '[{"users":[null,{"values":[1,2.5]}]},{"users":null}]'
  )
  expect(code).toContain("final List<UsersItem?>? users;")
  expect(code).toContain('(json["users"] as List<dynamic>?)?.map')
  expect(code).toContain("item == null ? null : UsersItem.fromJson")
  expect(code).toContain("users?.map((item) => item?.toJson()).toList()")
  expect(code).toContain("final List<num> values;")
})
it("avoids reserved identifiers, model collisions and Dart interpolation", () => {
  const { code } = output(
    JSON.stringify({
      "a-b": { id: 1 },
      "a.b": { id: 2 },
      string: { id: 3 },
      toJson: true,
      class: 0,
      "${key}": 1,
      "": true,
      語: false,
    }),
    "AB"
  )
  for (const line of [
    "AB2 aB;",
    "AB3 aB2;",
    "String2 string;",
    "bool toJsonField;",
    "int classField;",
    'json["\\${key}"]',
    'json[""]',
    'json["\\u8a9e"]',
  ])
    expect(code).toContain(line)
})
it("keeps mixed, unknown and unsafe values general", () => {
  const { code, unknown } = output(
    '{"x":[1,true],"a":[],"n":null,"huge":9223372036854776000,"empty":{},"decimal":1e2,"zero":0e300}'
  )
  expect(unknown).toBe(true)
  for (const field of [
    "List<Object?> x",
    "List<Object?> a",
    "Object? n",
    "Object? huge",
    "Map<String, dynamic> empty",
    "num decimal",
    "num zero",
  ])
    expect(code).toContain("final " + field + ";")
  expect(output("[1,null]").code).toContain("typedef Response = List<int?>;")
  expect(output("{}").code).toContain(
    "typedef Response = Map<String, dynamic>;"
  )
})
it("rejects unsupported roots, duplicate keys, reserved names and models over generator limits", () => {
  expect(generate(readSample("42"), "Data")).toEqual({ error: "root" })
  expect(generate(readSample('{"a":1,"a":2}'), "Data")).toEqual({
    error: "invalid",
  })
  for (const name of ["List", "invalid", "Map", "A".repeat(65)])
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

it("updates Dart filenames and removes stale code on errors", () => {
  render(<Client messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.sample }))
  expect(screen.getByRole("link").getAttribute("download")).toBe(
    "response.dart"
  )
  fireEvent.change(screen.getByLabelText(m.name), {
    target: { value: "Users" },
  })
  expect(screen.getByRole("link").getAttribute("download")).toBe("users.dart")
  fireEvent.change(screen.getByLabelText(m.input), { target: { value: "{" } })
  screen.getByText(m.invalid)
  expect(screen.queryByRole("link")).toBeNull()
})

it.each(["1e400", "-1e-500"])(
  "rejects out-of-range Dart numbers (%s) even in mixed lists",
  (token) => {
    expect(readSample('[true, {"price":' + token + "}]")).toEqual({
      error: "invalid",
    })
  }
)
