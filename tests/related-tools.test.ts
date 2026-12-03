import { toolRegistry } from "../packages/tool-registry/src/generated/registry"
import { describe, expect, test } from "vitest"
import { assertRelatedToolDeclarations } from "../packages/tool-registry/src/generate/load"
import { createRelatedToolIndex } from "../packages/tool-registry/src/related-tools"

describe("related tool recommendations", () => {
  test("prioritizes ordered pins and ranks mutual matches without duplicates", () => {
    const tools = [
      {
        slug: "source",
        relatedGroups: ["one", "two"],
        relatedTools: ["outside", "alpha"],
      },
      { slug: "charlie", relatedGroups: ["one"] },
      { slug: "alpha", relatedGroups: ["one", "two"] },
      { slug: "delta", relatedGroups: ["one", "two"] },
      { slug: "bravo", relatedGroups: ["two"] },
      { slug: "outside" },
      { slug: "singleton", relatedGroups: ["three"] },
    ]

    const index = createRelatedToolIndex(tools)

    expect(index.get("source")).toEqual([
      "outside",
      "alpha",
      "delta",
      "bravo",
      "charlie",
    ])
    expect(index.get("alpha")).toEqual(["delta", "source", "bravo", "charlie"])
    expect(index.get("outside")).toEqual([])
    expect(index.get("singleton")).toEqual([])
    expect(createRelatedToolIndex([...tools].reverse()).get("source")).toEqual(
      index.get("source")
    )
  })

  test("prioritizes same-workflow tools in the published catalog", () => {
    const index = createRelatedToolIndex(toolRegistry)

    expect(index.get("ray-optics-simulator")?.[0]).toBe("dynamic-geometry")
    expect(index.get("geotiff-viewer")?.[0]).toBe("geotiff-cropper")
    expect(index.get("chemical-structure-editor")).toContain(
      "molecular-structure-viewer"
    )
    expect(index.get("verify-pdf-signatures")).not.toContain("compare-pdf")
  })

  test("identifies missing targets and self-links together", () => {
    expect(() =>
      assertRelatedToolDeclarations([
        { slug: "source", relatedTools: ["source", "missing", "target"] },
        { slug: "target", relatedGroups: ["one"] },
      ])
    ).toThrowError(
      'tools/source/manifest.ts (relatedTools): a tool cannot recommend itself.\n- tools/source/manifest.ts (relatedTools): unknown tool "missing".'
    )
  })

  test("accepts either type of recommendation", () => {
    expect(() =>
      assertRelatedToolDeclarations([
        { slug: "group-only", relatedGroups: ["one"] },
        { slug: "pin-only", relatedTools: ["group-only"] },
      ])
    ).not.toThrow()
  })

  test.each([
    { slug: "undeclared" },
    { slug: "empty", relatedGroups: [], relatedTools: [] },
  ])("rejects $slug recommendations", (tool) => {
    expect(() => assertRelatedToolDeclarations([tool])).toThrowError(
      `tools/${tool.slug}/manifest.ts: add a relatedGroups entry or a relatedTools entry.`
    )
  })
})
