import { cleanup, fireEvent, render, screen, act } from "@testing-library/react"
import { afterEach, expect, it } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import { generate, maxBytes } from "./core/generate"
afterEach(cleanup)
function model(value: unknown) {
  const r = generate(JSON.stringify(value), "Record")
  if ("error" in r) throw Error(r.error)
  return r
}
it("merges records with nullable, omitted and nested fields", () => {
  const { source } = model([
    { id: 1, name: null, list: [], tags: [null, "one"] },
    { id: 2, name: "Ada", list: [{ a: true }], active: false },
  ])
  expect(source).toContain('import "encoding/json"')
  expect(source).toContain('ID json.Number `json:"id"`')
  expect(source).toContain('Name *string `json:"name"`')
  expect(source).toContain('Active *bool `json:"active,omitempty"`')
  expect(source).toContain("List []struct {")
  expect(source).toContain("Tags *[]*string")
})
it("keeps original tags and uniquely names exported fields", () => {
  const { source } = model({
    user_id: true,
    userId: false,
    "1foo": "a",
    名字: "b",
    name: null,
    items: [{}, 1],
    other: {},
  })
  expect(source).not.toContain("import")
  for (const fragment of [
    "UserID bool",
    "UserID2 bool",
    "Field1Foo string",
    'Field string `json:"名字"`',
    "Name any",
    "Items []any",
    "Other map[string]any",
  ])
    expect(source).toContain(fragment)
})
it("handles uppercase keys and stops at deep nested fields", () => {
  expect(model({ STATUS: "ready" }).code).toContain("Status string")
  expect(
    generate('{"child":'.repeat(33) + "{}" + "}".repeat(33), "Data")
  ).toEqual({ error: "limit" })
})
it("falls back to a map for keys that cannot safely be represented", () => {
  for (const key of [
    "",
    "-",
    "\n",
    'x",omitempty',
    "a,b",
    "💡",
    "a`b",
    "a".repeat(257),
  ]) {
    const r = model({ [key]: 1 })
    expect(r.fallback).toBe(true)
    expect(r.code).toBe("type Record map[string]any\n")
  }
})
it("bounds input and declarations and rejects invalid root names", () => {
  for (const [input, error] of [
    [" ", "empty"],
    ["no", "invalid"],
    ["null", "root"],
    ["1", "root"],
    ["界".repeat(350000), "limit"],
    ["[".repeat(33) + "]".repeat(33), "limit"],
    [
      JSON.stringify(
        Object.fromEntries(Array.from({ length: 2001 }, (_, i) => [i, i]))
      ),
      "limit",
    ],
  ] as const)
    expect(generate(input, "Data")).toEqual({ error })
  expect(generate("{}", "type X")).toEqual({ error: "badName" })
})
function setup() {
  const { container } = render(<Client messages={m} />)
  return {
    text: screen.getByLabelText(m.input),
    file: (f: object) =>
      fireEvent.change(container.querySelector("input[type=file]")!, {
        target: { files: [f] },
      }),
  }
}
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
it("edits a sample and clears stale downloads on invalid input", async () => {
  const { text } = setup()
  click(m.sample)
  expect((await screen.findByRole("link")).getAttribute("download")).toBe(
    "model.go"
  )
  fireEvent.change(screen.getByLabelText(m.name), { target: { value: "user" } })
  screen.getByText(m.badName)
  expect(screen.queryByRole("link")).toBeNull()
  click(m.clear)
  expect(document.activeElement).toBe(text)
  fireEvent.change(text, { target: { value: "{}" } })
  fireEvent.change(screen.getByLabelText(m.name), { target: { value: "Data" } })
  screen.getByRole("link")
})
it("loads files, reports errors and ignores outdated reads", async () => {
  const { file, text } = setup()
  click(m.sample)
  screen.getByRole("link")
  click(m.open)
  file({ size: maxBytes + 1 })
  screen.getByText(m.limit)
  expect(screen.queryByRole("link")).toBeNull()
  file({
    size: 1,
    arrayBuffer: async () => {
      throw Error()
    },
  })
  await screen.findByText(m.read)
  file({
    size: 5,
    arrayBuffer: async () => new TextEncoder().encode('{"a,b":1}').buffer,
  })
  await screen.findByText(m.fallback)
  await act(async () => {
    file({ size: 1, arrayBuffer: async () => new ArrayBuffer(1) })
    fireEvent.change(text, { target: { value: "{" } })
  })
  screen.getByText(m.invalid)
})

it("rejects duplicate decoded names and excessive depth even in unknown shapes", () => {
  expect(generate('{"id":1,"\\u0069d":"x"}', "Data")).toEqual({
    error: "invalid",
  })
  const nested = "[".repeat(32) + "]".repeat(32)
  for (const input of ["[0," + nested + "]", '{"a,b":' + nested + "}"]) {
    expect(generate(input, "Data")).toEqual({ error: "limit" })
  }
  const wide = Object.fromEntries(
    Array.from({ length: 2001 }, (_, i) => [i, i])
  )
  expect(generate(JSON.stringify([{ wide }]), "Data")).toEqual({
    error: "limit",
  })
})
it("avoids suffix collisions with existing names", () => {
  const { code } = model({ id: 1, ID: 2, ID2: 3, id_: 4 })
  for (const name of ["ID", "ID2", "ID22", "ID3"])
    expect(code).toContain("\t" + name + " json.Number")
})
