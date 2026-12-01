import { describe, expect, it } from "vitest"

import {
  localPointer,
  parseDocument,
  parametersFor,
  dereference,
  resolvePointer,
} from "./document"
import { schemaReferences } from "./schema"
import { sample } from "../sample"

describe("OpenAPI documents", () => {
  it("reads a YAML sample and keeps path-level parameters and reusable schemas", () => {
    const result = parseDocument(sample)
    if (!("document" in result)) throw new Error(result.error)
    const { document } = result
    expect(document.title).toBe("Bookshop API")
    expect(document.operations.map(({ key }) => key)).toEqual([
      "GET /books",
      "POST /books",
      "GET /books/{id}",
    ])
    expect(document.schemas.map(({ name }) => name)).toEqual([
      "Book",
      "NewBook",
    ])
    expect(parametersFor(document.root, document.operations[2]!)).toMatchObject(
      [{ name: "id", in: "path", required: true }]
    )
  })

  it("reports syntax, version, and document errors separately", () => {
    expect(parseDocument("openapi: [")).toEqual({ error: "invalidSyntax" })
    expect(parseDocument("swagger: '2.0'")).toEqual({
      error: "unsupportedVersion",
    })
    expect(parseDocument("openapi: 3.1.0\ninfo: {title: ' '}")).toEqual({
      error: "invalidDocument",
    })
    expect(parseDocument("openapi: 3.1.0\ninfo: {title: API}")).toEqual({
      error: "invalidDocument",
    })
  })

  it("indexes webhooks and local path items and retains external paths for recovery", () => {
    const result = parseDocument(
      JSON.stringify({
        openapi: "3.1.1",
        info: { title: "Events", version: "1" },
        paths: {
          "x-group": { get: {} },
          "/external": { $ref: "./paths.yaml" },
          "/events": {
            $ref: "#/components/pathItems/Events",
            post: { operationId: "createEvent" },
          },
        },
        webhooks: { eventPublished: { post: {} } },
        components: {
          pathItems: {
            Events: {
              get: { summary: "Read events" },
              head: [],
              options: "ignored",
            },
          },
          schemas: { "A/B~C": false },
        },
      })
    )
    if (!("document" in result)) throw new Error(result.error)
    expect(result.document.operations).toMatchObject([
      { key: "GET /events", name: "Read events" },
      { key: "POST /events", name: "createEvent" },
      { key: "webhook:POST eventPublished", name: "", webhook: true },
    ])
    expect(result.document.unresolvedPaths).toEqual(["./paths.yaml"])
    expect(result.document.schemas).toEqual([
      { key: "#/components/schemas/A~1B~0C", name: "A/B~C", value: false },
    ])
  })

  it("lets operation parameters override matching path parameters only", () => {
    const result = parseDocument(`openapi: 3.0.4
info: { title: API, version: '1' }
paths:
  /books:
    parameters:
      - { in: query, name: id, description: inherited }
      - { in: header, name: id }
    get:
      parameters:
        - { $ref: '#/components/parameters/Query' }
        - { $ref: './external.yaml' }
components:
  parameters:
    Query: { in: query, name: id, description: overridden }
`)
    if (!("document" in result)) throw new Error(result.error)
    const { document } = result
    expect(parametersFor(document.root, document.operations[0]!)).toEqual([
      { in: "query", name: "id", description: "overridden" },
      { in: "header", name: "id" },
      { $ref: "./external.yaml" },
    ])
    expect(
      parametersFor({}, { ...document.operations[0]!, pathData: {}, data: {} })
    ).toEqual([])
  })
})

describe("references", () => {
  it("reads encoded JSON Pointer fragments and ignores invalid and inherited targets", () => {
    const root = { containers: [{ "a/b~c": { inner: null } }] }
    expect(resolvePointer(root, "#")).toBe(root)
    expect(resolvePointer(root, "#%2Fcontainers%2F0%2Fa~1b~0c")).toEqual({
      inner: null,
    })
    expect(
      resolvePointer(root, "#/containers/0/a~1b~0c/inner/foo")
    ).toBeUndefined()
    expect(resolvePointer(root, "#/containers/0/toString")).toBeUndefined()
    expect(resolvePointer(root, "#/containers/length/foo")).toBeUndefined()
    expect(localPointer("#/%")).toBeUndefined()
    expect(localPointer("#section")).toBeUndefined()
    expect(localPointer("elsewhere.yaml#/containers")).toBeUndefined()
  })

  it("follows chains and applies outermost OpenAPI 3.1 reference annotations", () => {
    const root = {
      openapi: "3.1.0",
      alias: {
        $ref: "#/response",
        summary: "Alias",
        description: "Inner description",
      },
      response: { description: "Shared", content: { "application/json": {} } },
      loop: { $ref: "#/loop" },
    }
    const outer = { $ref: "#/alias", description: "Override", summary: "Outer" }
    expect(dereference(root, outer)).toEqual({
      summary: "Outer",
      description: "Override",
      content: { "application/json": {} },
    })
    expect(dereference(root, { $ref: "#/response" })).toBe(root.response)
    expect(dereference(root, root.loop)).toBe(root.loop)
    expect(dereference(root, { $ref: "#/unknown" })).toEqual({
      $ref: "#/unknown",
    })
    expect(dereference(root, { $ref: "#/loop", description: "Cycle" })).toBe(
      root.loop
    )
    expect(dereference({ ...root, openapi: "3.0.4" }, outer)).toBe(
      root.response
    )
  })

  it("collects schema links through compositions, array items, and properties, skipping examples", () => {
    const child = { $ref: "#/components/schemas/Book" }
    const value = {
      oneOf: [
        { items: child },
        { properties: { child, broken: { $ref: "schemas.yaml" } } },
        false,
      ],
      examples: [{ $ref: "literal" }],
    }
    Object.defineProperty(value, "not", { value })
    expect(new Set(schemaReferences(value))).toEqual(
      new Set([child.$ref, "schemas.yaml"])
    )
    expect(schemaReferences(null)).toEqual([])
  })
})
