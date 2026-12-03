import { describe, expect, it } from "vitest"
import { diffSchemas, formatValue, parseSchema } from "./schema"

function parse(text: string) {
  const value = parseSchema(text)
  if ("error" in value) throw new Error(value.error)
  return value.schema
}

describe("schema diff", () => {
  it("parses boolean and object schemas and distinguishes invalid input", () => {
    expect(parseSchema("\uFEFF{}")).toEqual({ schema: {} })
    expect(parseSchema("false")).toEqual({ schema: false })
    expect(parseSchema("[}")).toEqual({ error: "invalidJson" })
    for (const text of ["[]", "null", '"object"', "1"]) {
      expect(parseSchema(text)).toEqual({ error: "invalidSchema" })
    }
  })

  it("reports property names, required fields and enum membership without confusing sets and lists", () => {
    const before = {
      properties: {
        status: { enum: ["active", "old", null, { x: [1, 2] }] },
        removed: {},
      },
      required: ["status", "removed"],
    }
    const after = {
      properties: {
        status: { enum: [null, { x: [2, 1] }, "active", "archived"] },
        new: {},
      },
      required: ["new", "status"],
    }
    expect(diffSchemas(before, after)).toEqual([
      {
        kind: "set",
        key: "properties",
        pointer: "/properties",
        added: ["new"],
        removed: ["removed"],
      },
      {
        kind: "set",
        key: "required",
        pointer: "/required",
        added: ["new"],
        removed: ["removed"],
      },
      {
        kind: "set",
        key: "enum",
        pointer: "/properties/status/enum",
        added: [{ x: [2, 1] }, "archived"],
        removed: ["old", { x: [1, 2] }],
      },
    ])
  })

  it("ignores order in keyword sets and object members", () => {
    expect(
      diffSchemas(
        {
          type: ["integer", "string"],
          required: ["a", "b"],
          enum: [null, { z: 1, a: "x" }, true],
        },
        {
          type: ["string", "integer"],
          required: ["b", "a"],
          enum: [true, { a: "x", z: 1 }, null],
        }
      )
    ).toEqual([])
    expect(
      diffSchemas({ type: "object" }, { type: ["object"], required: [] })
    ).toEqual([])
  })

  it("shows added or removed enum constraints and exact before and after types", () => {
    expect(
      diffSchemas(
        { enum: ["active"], type: "string" },
        { type: ["object", "null"] }
      )
    ).toEqual([
      {
        kind: "value",
        key: "enum",
        pointer: "/enum",
        before: ["active"],
        after: undefined,
      },
      {
        kind: "value",
        key: "type",
        pointer: "/type",
        before: "string",
        after: ["object", "null"],
      },
    ])
    expect(diffSchemas({}, { enum: [true, null] })[0]).toMatchObject({
      key: "enum",
      after: [true, null],
    })
    expect(diffSchemas({ type: "number" }, {})).toMatchObject([
      { key: "type", before: "number" },
    ])
  })

  it("keeps precise enum numbers while treating equivalent numerical spellings alike", () => {
    expect(
      diffSchemas(
        parse('{"enum":[1, -0, 1e309]}'),
        parse('{"enum":[0, 1.0, 10e308]}')
      )
    ).toEqual([])
    const [change] = diffSchemas(
      parse('{"enum":[9007199254740992]}'),
      parse('{"enum":[9007199254740993]}')
    )
    expect(change?.kind).toBe("set")
    if (change?.kind === "set") {
      expect(change.added.map(formatValue)).toEqual(["9007199254740993"])
      expect(change.removed.map(formatValue)).toEqual(["9007199254740992"])
    }
    expect(
      diffSchemas(
        parse('{"enum":[1e999999999999999999999]}'),
        parse('{"enum":[1e999999999999999999998]}')
      )
    ).toHaveLength(1)
  })

  it("formats arbitrary JSON enum objects without treating their fields as number metadata", () => {
    const [change] = diffSchemas(
      parse('{"enum":[0]}'),
      parse(
        '{"enum":[{"isLosslessNumber":true,"toString":null,"value":9007199254740993}]}'
      )
    )
    if (change?.kind !== "set")
      throw new Error("Expected an enum membership change")
    expect(change.added.map(formatValue)).toEqual([
      '{"isLosslessNumber":true,"toString":null,"value":9007199254740993}',
    ])
  })

  it("uses escaped pointers for properties, named definitions and tuple positions", () => {
    const before = parse(
      `{"properties":{"x/y~":false,"legacy":true,"skip":1,"__proto__":{"type":"object"}},"$defs":{"key":{"$ref":"#old"}},"definitions":{"old":{"type":"number"}},"items":[{},true,{}],"prefixItems":[{"type":"number"}]}`
    )
    const after = parse(
      `{"properties":{"x/y~":{"type":"object"},"skip":{},"__proto__":{"type":"array"}},"$defs":{"key":{"$ref":"#new"}},"definitions":{"old":{"type":"string"}},"items":[{"type":"number"},null],"prefixItems":[{"type":"integer"}]}`
    )
    expect(diffSchemas(before, after)).toMatchObject([
      { key: "properties", pointer: "/properties", removed: ["legacy"] },
      { key: "schema", pointer: "/properties/x~1y~0", before: false },
      { key: "type", pointer: "/properties/x~1y~0/type" },
      { key: "type", pointer: "/properties/__proto__/type" },
      {
        key: "reference",
        pointer: "/$defs/key/$ref",
        before: "#old",
        after: "#new",
      },
      { key: "type", pointer: "/definitions/old/type" },
      { key: "type", pointer: "/items/0/type" },
      { key: "schema", pointer: "/items/1", before: true, after: undefined },
      { key: "schema", pointer: "/items/2", before: {}, after: undefined },
      { key: "type", pointer: "/prefixItems/0/type" },
    ])
    expect(
      diffSchemas(
        { items: { type: "string" } },
        { items: { type: "boolean" } }
      )[0]?.pointer
    ).toBe("/items/type")
    expect(
      diffSchemas({ prefixItems: [false] }, { prefixItems: [true] })[0]?.pointer
    ).toBe("/prefixItems/0")
  })

  it("compares boolean schemas and descends into new or removed declarations", () => {
    expect(diffSchemas(true, true)).toEqual([])
    expect(diffSchemas(true, false)).toMatchObject([
      { key: "schema", pointer: "", before: true, after: false },
    ])
    expect(diffSchemas({}, false)).toMatchObject([
      { key: "schema", before: {}, after: false },
    ])
    expect(
      diffSchemas(
        {},
        { items: { type: "string" }, $defs: { record: { required: ["name"] } } }
      )
    ).toMatchObject([
      { key: "schema", pointer: "/$defs/record", before: undefined },
      { key: "required", pointer: "/$defs/record/required", added: ["name"] },
      { key: "schema", pointer: "/items", before: undefined },
      {
        key: "type",
        pointer: "/items/type",
        before: undefined,
        after: "string",
      },
    ])
    expect(
      diffSchemas(
        {
          items: true,
          prefixItems: [null, { type: "array" }],
          $defs: { invalid: null },
        },
        { items: [], prefixItems: [true] }
      )
    ).toMatchObject([
      { key: "schema", pointer: "/items", before: true, after: undefined },
      { key: "schema", pointer: "/prefixItems/1", after: undefined },
      {
        key: "type",
        pointer: "/prefixItems/1/type",
        before: "array",
        after: undefined,
      },
      {
        key: "schema",
        pointer: "/prefixItems/0",
        before: undefined,
        after: true,
      },
    ])
  })
})
