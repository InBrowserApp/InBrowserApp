import { describe, expect, test } from "vitest"

import {
  toolDefinitionSchema,
  toolManifestSchema,
  toolMetaSchema,
  toolSlugSchema,
} from "./schema"

describe("toolSlugSchema", () => {
  test("accepts valid kebab-case slug", () => {
    expect(toolSlugSchema.safeParse("my-tool").success).toBe(true)
  })

  test("accepts single word", () => {
    expect(toolSlugSchema.safeParse("tool").success).toBe(true)
  })

  test("rejects uppercase", () => {
    expect(toolSlugSchema.safeParse("MyTool").success).toBe(false)
  })

  test("rejects spaces", () => {
    expect(toolSlugSchema.safeParse("my tool").success).toBe(false)
  })

  test("rejects empty string", () => {
    expect(toolSlugSchema.safeParse("").success).toBe(false)
  })

  test("trims whitespace before validation", () => {
    expect(toolSlugSchema.safeParse("  tool  ").success).toBe(true)
  })
})

describe("toolMetaSchema", () => {
  test("accepts valid meta", () => {
    const result = toolMetaSchema.safeParse({
      name: "Tool",
      description: "A tool",
    })
    expect(result.success).toBe(true)
  })

  test("rejects empty name", () => {
    expect(
      toolMetaSchema.safeParse({ name: "", description: "A tool" }).success
    ).toBe(false)
  })

  test("rejects empty description", () => {
    expect(
      toolMetaSchema.safeParse({ name: "Tool", description: "" }).success
    ).toBe(false)
  })
})

describe("toolDefinitionSchema", () => {
  test("accepts valid definition with tags", () => {
    const result = toolDefinitionSchema.safeParse({
      category: "text",
      icon: "binary",
      tags: ["a", "b"],
    })
    expect(result.success).toBe(true)
  })

  test("accepts definition without tags", () => {
    const result = toolDefinitionSchema.safeParse({
      category: "text",
      icon: "binary",
    })
    expect(result.success).toBe(true)
  })

  test("accepts distinct secondary categories", () => {
    const result = toolDefinitionSchema.parse({
      category: "geo",
      secondaryCategories: ["json", "developer"],
      icon: "map",
    })

    expect(result.secondaryCategories).toEqual(["json", "developer"])
  })

  test.each([
    { reason: "repeats the primary category", secondaryCategories: ["geo"] },
    {
      reason: "repeats a secondary category",
      secondaryCategories: [" json ", "json"],
    },
    { reason: "uses an invalid slug", secondaryCategories: ["JSON & Data"] },
  ])("rejects a list that $reason", ({ secondaryCategories }) => {
    expect(
      toolDefinitionSchema.safeParse({
        category: "geo",
        secondaryCategories,
        icon: "map",
      }).success
    ).toBe(false)
  })

  test("deduplicates tags", () => {
    const result = toolDefinitionSchema.parse({
      category: "text",
      icon: "binary",
      tags: ["a", "a", "b"],
    })
    expect(result.tags).toEqual(["a", "b"])
  })

  test.each(["relatedGroups", "relatedTools"] as const)(
    "validates unique kebab-case slugs in %s",
    (field) => {
      const definition = { category: "text", icon: "binary" }
      expect(
        toolDefinitionSchema.safeParse({
          ...definition,
          [field]: ["first", "second-tool"],
        }).success
      ).toBe(true)
      expect(
        toolDefinitionSchema.safeParse({
          ...definition,
          [field]: ["tool", " tool "],
        }).success
      ).toBe(false)
      expect(
        toolDefinitionSchema.safeParse({ ...definition, [field]: ["bad slug"] })
          .success
      ).toBe(false)
    }
  )
})

describe("toolManifestSchema", () => {
  test("is the same as toolDefinitionSchema", () => {
    expect(toolManifestSchema).toBe(toolDefinitionSchema)
  })
})
