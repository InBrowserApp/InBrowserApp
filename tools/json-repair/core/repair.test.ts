import { expect, test, vi } from "vitest"
import * as library from "jsonrepair"
vi.mock("jsonrepair", { spy: true })
import { repair } from "./repair"

test.each([
  ' \r\n {"id":9007199254740993, "id":-0.0e+12} \r\n',
  "true",
  "null",
  '"a\\u0020b"',
  "[1e400]",
])("preserves valid JSON text exactly: %s", (original) => {
  expect(repair(original)).toEqual({ kind: "valid", text: original })
})

test("repairs syntax, preserves number tokens and reconstructs both sides of the diff", () => {
  const source =
    "{name: 'Ada', active: True, id: 9007199254740993, id: 2.00e-7,}"
  const result = repair(source)
  if (result.kind !== "repaired") throw new Error("expected a repair")
  expect(result.text).toBe(
    '{"name": "Ada", "active": true, "id": 9007199254740993, "id": 2.00e-7}'
  )
  expect(
    result.changes
      ?.filter((part) => !part.added)
      .map((part) => part.value)
      .join("")
  ).toBe(source)
  expect(
    result.changes
      ?.filter((part) => !part.removed)
      .map((part) => part.value)
      .join("")
  ).toBe(result.text)
})

test.each([
  ["```json\n{a:1, /* note */}\n```", { a: 1 }],
  ["[1,2,3", [1, 2, 3]],
  ['{a: true b: "🌻"}', { a: true, b: "🌻" }],
])("repairs a copied snippet %s", (source, expected) => {
  const result = repair(source)
  if (result.kind !== "repaired") throw new Error("expected a repair")
  expect(JSON.parse(result.text)).toEqual(expected)
})
test("distinguishes plain strings and points to invalid object keys", () => {
  expect(repair("words")).toMatchObject({ kind: "repaired", string: true })
  expect(repair("{a:1,\n:2}")).toEqual({
    kind: "failed",
    location: { line: 2, column: 1, offset: 6 },
  })
})
test("returns the entire repair when a character diff would be expensive", () => {
  const value = "a".repeat(260000)
  expect(repair('{k:"' + value + '"}')).toEqual({
    kind: "repaired",
    text: '{"k":"' + value + '"}',
    string: false,
    changes: undefined,
  })
})
test("locates errors in the original if the proposed repair is still invalid", () => {
  expect(repair('{"id": ObjectId(}')).toEqual({
    kind: "failed",
    location: { line: 1, column: 8, offset: 7 },
  })
  expect(repair("callback(")).toEqual({
    kind: "failed",
    location: { line: 1, column: 1, offset: 0 },
  })
})
test("reports unexpected library errors without a made-up location", () => {
  vi.mocked(library.jsonrepair).mockImplementationOnce(() => {
    throw new RangeError()
  })
  expect(repair("bad")).toEqual({ kind: "failed" })
})
