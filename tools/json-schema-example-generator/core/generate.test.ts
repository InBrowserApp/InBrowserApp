import * as faker from "json-schema-faker"
import { describe, expect, it, vi } from "vitest"
import { generateExample } from "./generate"

const fromSchema = (schema: unknown) =>
  generateExample(JSON.stringify(schema), 42)

vi.mock(import("json-schema-faker"), { spy: true })

describe("schema examples", () => {
  it("generates a formatted result using local definitions, formats and tuple constraints", () => {
    const result = fromSchema({
      $schema: "http://json-schema.org/draft/2020-12/schema#",
      type: "object",
      properties: {
        email: { type: "string", format: "email" },
        roles: { $ref: "#/$defs/roles" },
        active: { type: "boolean", default: true },
      },
      required: ["email", "roles", "active"],
      additionalProperties: false,
      $defs: {
        roles: {
          type: "array",
          prefixItems: [{ const: "member" }, { const: "editor" }],
          minItems: 2,
          items: false,
        },
      },
    })
    expect(result).toMatchObject({ kind: "success" })
    if (result.kind !== "success") return
    expect(JSON.parse(result.json)).toEqual({
      email: expect.stringMatching(/^[^@]+@[^@]+$/u),
      roles: ["member", "editor"],
      active: true,
    })
    expect(result.json).toContain('\n  "email"')
  })

  it("generates example data for Draft 7 definitions", () => {
    expect(
      fromSchema({
        $schema: "https://json-schema.org/draft-07/schema",
        definitions: { role: { const: "member" } },
        $ref: "#/definitions/role",
      })
    ).toEqual({ kind: "success", json: '"member"' })
  })

  it("prefers valid examples and retries without invalid schema hints", () => {
    expect(fromSchema({ type: "string", examples: ["reuse"] })).toEqual({
      kind: "success",
      json: '"reuse"',
    })
    expect(
      fromSchema({ type: "integer", minimum: 10, maximum: 10, default: "10" })
    ).toEqual({
      kind: "success",
      json: "10",
    })
  })

  it("retries without optional fields when the allowed property count is restricted", () => {
    expect(
      fromSchema({
        type: "object",
        maxProperties: 1,
        required: ["id"],
        properties: { id: { const: 10 }, optional: { const: 11 } },
      })
    ).toEqual({ kind: "success", json: '{\n  "id": 10\n}' })
  })

  it("reports no example if the generator provides no serializable match", () => {
    vi.mocked(faker.generateSync)
      .mockReturnValueOnce(undefined)
      .mockReturnValueOnce(undefined)
      .mockReturnValueOnce(undefined)
    expect(fromSchema({ type: "string" })).toEqual({ kind: "noExample" })
  })

  it("supports Boolean schemas and limits unsupported or invalid input", () => {
    expect(fromSchema(true)).toMatchObject({ kind: "success" })
    expect(fromSchema(false)).toEqual({ kind: "noExample" })
    expect(generateExample("{", 42)).toMatchObject({
      kind: "invalidJson",
      detail: expect.any(String),
    })
    for (const invalid of [null, 42, [], { $schema: 42 }]) {
      expect(fromSchema(invalid)).toEqual({ kind: "invalidSchema" })
    }
    expect(
      fromSchema({ $schema: "https://json-schema.org/draft/2019-09/schema" })
    ).toEqual({
      kind: "unsupportedDraft",
    })
    expect(
      fromSchema({ $ref: "https://example.invalid/schema" })
    ).toMatchObject({
      kind: "invalidSchema",
      detail: expect.stringContaining("example.invalid/schema"),
    })
  })
})
