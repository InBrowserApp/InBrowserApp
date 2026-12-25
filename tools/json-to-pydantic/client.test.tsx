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
it("orders dependencies and distinguishes missing, required nullable and mixed numeric fields", () => {
  const { code, unknown } = model([
    {
      userId: 1,
      name: "Ada",
      rating: 2,
      stats: { active: true },
      "first-name": "Ada",
    },
    { userId: 2, name: null, rating: 2.5, other: false },
  ])
  expect(unknown).toBe(false)
  expect(code).toContain("from pydantic import BaseModel, Field, RootModel")
  expect(code).toContain("class Stats(BaseModel):\n    active: bool")
  expect(code.indexOf("class Stats")).toBeLessThan(
    code.indexOf("class RecordItem")
  )
  expect(code).toContain('user_id: int = Field(alias="userId")')
  expect(code).toContain("name: str | None\n")
  expect(code).toContain("rating: int | float")
  expect(code).toContain("stats: Stats | None = None")
  expect(code).toContain(
    'first_name: str | None = Field(default=None, alias="first-name")'
  )
  expect(code).toContain("other: bool | None = None")
  expect(code).toContain("class Record(RootModel[list[RecordItem]]):")
})
it("handles empty and heterogeneous samples without guessing", () => {
  const r = model({
    empty: {},
    missing: null,
    arr: [],
    mixed: [1, "2"],
    floatList: [2.1, null],
  })
  expect(r.unknown).toBe(true)
  expect(r.code).toContain("from typing import Any")
  expect(r.code).toContain("class Empty(BaseModel):\n    pass")
  expect(r.code).toContain("missing: Any")
  expect(r.code).toContain("arr: list[Any]")
  expect(r.code).toContain("mixed: list[Any]")
  expect(r.code).toContain("float_list: list[float | None]")
  expect(generate('{"amount":1.00000000000000001}', "Order")).toMatchObject({
    code: expect.stringContaining("amount: float"),
  })
})
it("preserves aliases while protecting Python and Pydantic names", () => {
  const { code } = model({
    Record: { id: 1 },
    Field: {},
    class: "a",
    list: ["a"],
    "1st": true,
    "": 1,
    id: 1,
    ID: 2,
    "id!": 3,
    model_dump: 1,
    mro: 1,
    register: 1,
    register_: 2,
    'a"\n#': 1,
    用户: 2,
  })
  for (const part of [
    "class Record_2(",
    "class Field_2(",
    "class_: str",
    "list_: list[str]",
    "field_1st: bool",
    "id_2: int",
    "id_3: int",
    "field_model_dump: int",
    "mro_: int",
    'register_: int = Field(alias="register")',
    'register__2: int = Field(alias="register_")',
    'alias=""',
    'alias="a\\"\\n#"',
    'alias="\\u7528\\u6237"',
  ])
    expect(code).toContain(part)
})
it("rejects duplicate names, malformed JSON, reserved model names and resource limits", () => {
  for (const text of [
    '{"id":1,"\\u0069d":2}',
    "xxx",
    "[1,]",
    "[1e500]",
    '["\\ud800"]',
    '{"\\ud800":0}',
  ])
    expect(generate(text, "Data")).toEqual({ error: "invalid" })
  for (const name of [
    "user",
    "A b",
    "None",
    "BaseModel",
    "RootModel",
    "Field",
    "Any",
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
    "models.py"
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
