import { describe, expect, it } from "vitest"

import { compareSpecifications } from "./compare"
import { sample } from "../sample"

const head = { openapi: "3.1.0", info: { title: "API", version: "1" } }
function compare(
  baseline: Record<string, unknown>,
  candidate: Record<string, unknown>
) {
  return compareSpecifications(
    JSON.stringify({ ...head, ...baseline }),
    JSON.stringify({ ...head, ...candidate })
  )
}

describe("OpenAPI Diff", () => {
  it("locates endpoint, schema, and document changes in the YAML sample", () => {
    const result = compareSpecifications(sample.baseline, sample.candidate)
    expect(result).toMatchObject({
      changes: [
        {
          label: "GET /featured",
          group: "endpoints",
          kind: "removed",
          before: { summary: "List featured books" },
        },
        {
          label: "schemas/Book",
          group: "components",
          kind: "modified",
          after: { properties: { author: { type: "string" } } },
        },
        {
          label: "info",
          group: "document",
          kind: "modified",
          before: { version: "1.0.0" },
          after: { version: "1.1.0" },
        },
        {
          label: "POST /books",
          group: "endpoints",
          kind: "added",
          after: { summary: "Add a book" },
        },
      ],
    })
  })

  it("ignores formatting and map key order while preserving list order and type", () => {
    const baseline = {
      security: [{ scheme: ["first", "second"] }],
      "x-label": { one: 1, two: 2 },
      "x-boolean": false,
    }
    const equivalent = {
      "x-boolean": false,
      "x-label": { two: 2, one: 1 },
      security: [{ scheme: ["first", "second"] }],
    }
    expect(compare(baseline, equivalent)).toEqual({ changes: [] })
    expect(
      compareSpecifications(
        'openapi: 3.1.0\ninfo: {title: API, version: "1"}',
        JSON.stringify(head)
      )
    ).toEqual({ changes: [] })
    expect(
      compare(baseline, {
        ...equivalent,
        security: [{ scheme: ["second", "first"] }],
        "x-boolean": null,
      })
    ).toMatchObject({
      changes: [
        { label: "security", kind: "modified" },
        { label: "x-boolean", kind: "modified", after: null },
      ],
    })
    expect(
      compare({ "x-values": [1] }, { "x-values": { 0: 1 } })
    ).toMatchObject({ changes: [{ label: "x-values" }] })
    expect(compare({ "x-values": [1] }, { "x-values": [1, 2] })).toMatchObject({
      changes: [{ label: "x-values" }],
    })
    expect(
      compare({ "x-values": { first: 1 } }, { "x-values": { second: 1 } })
    ).toMatchObject({ changes: [{ label: "x-values" }] })
    expect(
      compare({ "x-values": { first: null } }, { "x-values": { first: {} } })
    ).toMatchObject({ changes: [{ label: "x-values" }] })
    expect(
      compare({ "x-values": { first: {} } }, { "x-values": { first: null } })
    ).toMatchObject({ changes: [{ label: "x-values" }] })
    expect(
      compare(
        { "x-values": { first: {} } },
        { "x-values": { first: "changed" } }
      )
    ).toMatchObject({ changes: [{ label: "x-values" }] })
  })

  it("preserves path metadata, webhooks, custom operations, and extension data", () => {
    const result = compare(
      {
        openapi: "3.2.0",
        paths: {
          "/books": { summary: "Books" },
          "/empty": {},
          "x-options": { get: {} },
        },
        webhooks: { orderPlaced: { post: { summary: "Before" } } },
        components: { schemas: { Book: true }, "x-note": { value: 1 } },
      },
      {
        openapi: "3.2.0",
        paths: {
          "/books": {
            summary: "Books",
            additionalOperations: { PURGE: { summary: "Clear books" } },
            query: {},
          },
          "/empty": { get: {} },
          "/invalid": null,
          "x-options": { get: { modified: true } },
        },
        webhooks: { orderPlaced: { post: { summary: "After" } } },
        components: {
          schemas: { Book: false },
          "x-note": { value: 2 },
          examples: null,
        },
      }
    )
    expect(result).toMatchObject({
      changes: [
        { group: "endpoints", label: "x-options", kind: "modified" },
        { group: "webhooks", label: "POST orderPlaced", kind: "modified" },
        { group: "components", label: "schemas/Book", kind: "modified" },
        { group: "components", label: "x-note", kind: "modified" },
        { group: "endpoints", label: "PURGE /books", kind: "added" },
        { group: "endpoints", label: "QUERY /books", kind: "added" },
        { group: "endpoints", label: "GET /empty", kind: "added" },
        { group: "endpoints", label: "/invalid", kind: "added" },
        { group: "components", label: "examples", kind: "added" },
      ],
    })
  })

  it("assigns errors independently to the document that needs correction", () => {
    const good = JSON.stringify(head)
    expect(compareSpecifications("openapi: [", good)).toEqual({
      errors: { baseline: "invalidSyntax", candidate: undefined },
    })
    expect(
      compareSpecifications(good, JSON.stringify({ ...head, openapi: "2.0.0" }))
    ).toEqual({
      errors: { baseline: undefined, candidate: "invalidDocument" },
    })
    for (const invalid of [
      "null",
      "{}",
      JSON.stringify({ ...head, info: {} }),
      JSON.stringify({ ...head, info: { title: "API" } }),
    ]) {
      expect(compareSpecifications(invalid, good)).toMatchObject({
        errors: { baseline: "invalidDocument" },
      })
    }
  })

  it("compares YAML aliases without looping", () => {
    const source = `openapi: 3.1.0
info: {title: API, version: '1'}
components:
  schemas:
    Tree: &tree
      properties:
        child: *tree
`
    expect(compareSpecifications(source, source)).toEqual({ changes: [] })
    expect(
      compareSpecifications(
        source,
        source.replace(
          "        child: *tree",
          "        child: *tree\n        label: {}"
        )
      )
    ).toMatchObject({ changes: [{ label: "schemas/Tree", kind: "modified" }] })
  })

  it("reports non-mapping sections rather than silently discarding them", () => {
    expect(
      compare({ webhooks: [] }, { webhooks: ["value"], paths: false })
    ).toMatchObject({
      changes: [
        { label: "webhooks", kind: "modified" },
        { label: "paths", kind: "added" },
      ],
    })
  })
})

it("preserves empty sections and compares x-prefixed webhooks by operation", () => {
  expect(compare({}, { paths: {}, components: { schemas: {} } })).toMatchObject(
    {
      changes: [
        { label: "schemas", group: "components", kind: "added", after: {} },
        { label: "paths", group: "document", kind: "added", after: {} },
      ],
    }
  )
  expect(
    compare(
      { webhooks: { "x-subscriber": { post: { summary: "old" } } } },
      { webhooks: { "x-subscriber": { post: { summary: "new" } } } }
    )
  ).toMatchObject({
    changes: [
      { label: "POST x-subscriber", group: "webhooks", kind: "modified" },
    ],
  })
})

it("distinguishes decimal integers beyond JavaScript's safe integer range", () => {
  const spec = (value: string) => `openapi: 3.1.0
info: {title: API, version: '1'}
components:
  schemas:
    Counter:
      type: integer
      format: int64
      example: ${value}`
  expect(
    compareSpecifications(spec("9007199254740992"), spec("9007199254740993"))
  ).toMatchObject({
    changes: [
      {
        before: { example: 9007199254740992n },
        after: { example: 9007199254740993n },
      },
    ],
  })
})
