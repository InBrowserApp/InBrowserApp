import { cleanup, fireEvent, render, screen, act } from "@testing-library/react"
import { afterEach, expect, it } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import { generate as renderCode, readSample, maxBytes } from "./core/generate"
afterEach(cleanup)
const generate = (text: string, name: string) =>
  renderCode(readSample(text), name)
it("reuses a sample while disambiguating repeated aliases against the root name", () => {
  const parsed = readSample(
    JSON.stringify(
      Object.fromEntries(
        Array.from({ length: 1000 }, (_, i) => [
          String.fromCharCode(0x4e00 + i),
          i,
        ])
      )
    )
  )
  expect(renderCode(parsed, "Field")).toMatchObject({
    code: expect.stringContaining("long Field_1001 "),
  })
  expect(renderCode(parsed, "Response")).toMatchObject({
    code: expect.stringContaining("long Field "),
  })
})
function model(value: unknown) {
  const r = generate(JSON.stringify(value), "Record")
  if ("error" in r) throw Error(r.error)
  return r
}
it("merges records and keeps missing properties nullable", () => {
  const { code, unknown } = model([
    {
      userId: 2,
      name: "Ada",
      stats: { active: true },
      score: 1,
      items: [1, 2],
      optional: [1],
    },
    { userId: 3, name: null, items: [3], score: 2.5 },
  ])
  expect(unknown).toBe(false)
  for (const fragment of [
    '[JsonPropertyName("userId")]',
    "long UserId",
    "string? Name",
    "StatsModel? Stats",
    "bool Active",
    "decimal Score",
    "List<long> Items { get; set; } = null!;",
    "List<long>? Optional",
    "class Record : List<RecordItem>",
  ])
    expect(code).toContain(fragment)
})
it("uses exact numeric tokens or preserves undetermined values", () => {
  const r = generate("[1,9223372036854775808,2.25]", "Data")
  expect(r).toMatchObject({
    unknown: false,
    code: expect.stringContaining("List<decimal>"),
  })
  for (const token of ["1e-29", "1e100", "1".repeat(65), "null", '1,"x"', ""]) {
    expect(generate("[" + token + "]", "Data")).toMatchObject({
      unknown: true,
      code: expect.stringContaining("List<JsonElement"),
    })
  }
  expect(generate("[1e-28]", "Data")).toMatchObject({ unknown: false })
})
it("escapes aliases and disambiguates member and model names", () => {
  const { code } = model({
    Record: {},
    id: 1,
    ID: 2,
    "id!": 3,
    "": 4,
    "1 item": 5,
    toString: "x",
    '\n"用户': 6,
    "😄": false,
    list: [{ data: { a: 1 } }],
    data: { b: true },
    items: null,
  })
  for (const fragment of [
    "Record_2",
    "Id_2",
    "Id_3",
    "long Field",
    "Field1Item",
    "ToString_2",
    '\\n\\"\\u7528\\u6237',
    "\\ud83d\\ude04",
    "DataModel_2",
    "JsonElement? Items",
  ])
    expect(code).toContain(fragment)
})
it("rejects duplicate names, malformed JSON, reserved model names and resource limits", () => {
  for (const text of [
    '{"id":1,"\\u0069d":2}',
    "xxx",
    "[1,]",
    '["\\ud800"]',
    '{"\\ud800":0}',
  ])
    expect(generate(text, "Data")).toEqual({ error: "invalid" })
  for (const name of [
    "user",
    "A b",
    "System",
    "List",
    "JsonPropertyName",
    "Program",
    "JsonElement",
    "A".repeat(65),
  ])
    expect(generate("{}", name)).toEqual({ error: "badName" })
  for (const value of ["null", "true", "1"])
    expect(generate(value, "Data")).toEqual({ error: "root" })
  const many = (n: number, key: string, v: unknown) =>
    JSON.stringify(
      Object.fromEntries(Array.from({ length: n }, (_, i) => [key + i, v]))
    )
  for (const text of [
    "a".repeat(maxBytes + 1),
    "界".repeat(350000),
    "[".repeat(33) + "]".repeat(33),
    many(2001, "k", 1),
    many(200, "k", {}),
    many(1, "x".repeat(256), 1),
    many(1500, "x".repeat(145), 1),
  ])
    expect(generate(text, "Data")).toEqual({ error: "limit" })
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
    "Models.cs"
  )
  fireEvent.change(screen.getByLabelText(m.name), { target: { value: "user" } })
  screen.getByText(m.badName)
  expect(screen.queryByText(m.empty)).toBeNull()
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
    arrayBuffer: async () => new TextEncoder().encode('{"a,b":null}').buffer,
  })
  await screen.findByText(m.unknown)
  await act(async () => {
    file({ size: 1, arrayBuffer: async () => new ArrayBuffer(1) })
    fireEvent.change(text, { target: { value: "{" } })
  })
  screen.getByText(m.invalid)
})
