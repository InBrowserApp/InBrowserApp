import { buildSchema, introspectionFromSchema } from "graphql"
import { describe, expect, it } from "vitest"

import { readSchema, schemaMatches } from "./schema"
import { sample } from "../sample"

describe("GraphQL schema explorer", () => {
  it("indexes roots, typed fields, default arguments, relations, and custom directives from SDL", () => {
    const result = readSchema(sample)
    if (!("schema" in result)) throw new Error(result.detail)
    const entries = Object.fromEntries(
      result.schema.entries.map((entry) => [entry.name, entry])
    )
    expect(result.schema.description).toBe("The Bookshop API catalog.")
    expect(result.schema.roots).toEqual([
      { kind: "query", name: "Query" },
      { kind: "mutation", name: "Mutation" },
    ])
    expect(entries.Query).toMatchObject({
      kind: "object",
      members: [
        {
          name: "book",
          type: { signature: "Book", target: "Book" },
          args: [{ name: "id", type: { signature: "ID!", target: "ID" } }],
        },
        {
          name: "books",
          type: { signature: "[Book!]!", target: "Book" },
          args: [{ name: "limit", defaultValue: "20" }, { name: "category" }],
        },
      ],
    })
    expect(entries.Book).toMatchObject({
      implements: ["CatalogItem"],
      members: expect.arrayContaining([
        {
          name: "slug",
          description: "The legacy catalog identifier.",
          deprecated: "Use id instead.",
          type: { signature: "String", target: "String" },
          args: [],
        },
      ]),
    })
    expect(entries.CatalogItem).toMatchObject({
      kind: "interface",
      possibleTypes: ["Book"],
    })
    expect(entries.NewBook).toMatchObject({
      kind: "input",
      members: expect.arrayContaining([
        expect.objectContaining({ name: "category", defaultValue: "FICTION" }),
      ]),
    })
    expect(entries["@sunset"]).toMatchObject({
      kind: "directive",
      locations: ["FIELD_DEFINITION"],
      repeatable: false,
    })
    expect(entries.Category).toMatchObject({
      kind: "enum",
      members: [
        { name: "FICTION" },
        { name: "NONFICTION" },
        { name: "POETRY" },
      ],
    })
    expect(entries.ID).toMatchObject({ kind: "scalar" })
    expect(entries.__Schema).toBeUndefined()
    expect(entries["@deprecated"]).toBeUndefined()
  })

  it("reads raw or wrapped introspection data and preserves argument defaults and members", () => {
    const schema =
      buildSchema(`directive @hint(level: Int = 2) repeatable on FIELD_DEFINITION
      input Filter @oneOf { title: String, id: ID }
      scalar Date @specifiedBy(url: "https://example.com/date")
      type Query { search(filter: String = null): Result, on(day: Date, filter: Filter): A }
      type Subscription { event: A }
      union Result = A | B
      type A { id: ID }
      type B { enabled: Boolean }`)
    const data = introspectionFromSchema(schema)
    const direct = readSchema(JSON.stringify(data))
    expect(readSchema(JSON.stringify({ data }))).toEqual(direct)
    expect(readSchema(JSON.stringify({ ...data, data: null }))).toEqual(direct)
    if (!("schema" in direct)) throw new Error(direct.detail)
    expect(direct.schema.byName.get("Filter")).toMatchObject({
      annotation: "@oneOf",
    })
    expect(direct.schema.byName.get("Date")).toMatchObject({
      annotation: '@specifiedBy(url: "https://example.com/date")',
    })
    expect(direct.schema.roots).toEqual([
      { kind: "query", name: "Query" },
      { kind: "subscription", name: "Subscription" },
    ])
    expect(
      direct.schema.entries.find(({ name }) => name === "Result")
    ).toMatchObject({ kind: "union", possibleTypes: ["A", "B"] })
    expect(
      direct.schema.entries.find(({ name }) => name === "@hint")
    ).toMatchObject({
      repeatable: true,
      members: [{ name: "level", defaultValue: "2" }],
    })
    expect(
      direct.schema.byName
        .get("Query")
        ?.members?.find(({ name }) => name === "search")
    ).toMatchObject({
      args: [{ defaultValue: "null" }],
    })
  })

  it("reports SDL and introspection errors and accepts a schema fragment without roots", () => {
    expect(readSchema("schema { query: Root } scalar Root")).toMatchObject({
      error: "invalidSDL",
    })
    expect(readSchema("query Books { books }")).toMatchObject({
      error: "invalidSDL",
    })
    expect(readSchema("extend type Query { books: String }")).toMatchObject({
      error: "invalidSDL",
    })
    expect(
      readSchema(
        "type Query { books: String } extend type Query { title: String }"
      )
    ).toMatchObject({ schema: { roots: [{ name: "Query" }] } })
    expect(readSchema("type Query {")).toMatchObject({ error: "invalidSDL" })
    expect(readSchema("{")).toMatchObject({ error: "invalidJSON" })
    expect(readSchema("[]")).toMatchObject({ error: "invalidJSON" })
    expect(readSchema('{"data":{"book":{"id":"42"}}}')).toMatchObject({
      error: "invalidJSON",
    })
    expect(readSchema('{"__schema":{"types":[]}}')).toMatchObject({
      error: "invalidJSON",
    })
    expect(readSchema("type Book { title: String }")).toMatchObject({
      schema: { roots: [] },
    })
  })

  it("matches type, field, argument, enum value, and custom directive names", () => {
    const result = readSchema(sample)
    if (!("schema" in result)) throw new Error(result.detail)
    const names = (word: string) =>
      result.schema.entries
        .filter((entry) => schemaMatches(entry, [word]))
        .map(({ name }) => name)
    expect(names("limit")).toContain("Query")
    expect(names("author")).toContain("Book")
    expect(names("poetry")).toEqual(["Category"])
    expect(names("sunset")).toEqual(["@sunset"])
    expect(names("string")).toContain("String")
    expect(names("no such field")).toEqual([])
  })
})
