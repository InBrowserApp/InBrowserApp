import { describe, expect, it } from "vitest"

import { parseSyntaxTree } from "./syntax-tree"
import { layoutSyntaxTree } from "./tree-layout"

describe("parseSyntaxTree", () => {
  it("preserves sibling order, Unicode, and multiword terminals", () => {
    const result = parseSyntaxTree(
      "(NP\n  (Det la) (N crème  glacée) (PLOC 東京))"
    )
    expect(result).toEqual({
      kind: "tree",
      tree: {
        label: "NP",
        children: [
          { label: "Det", children: [{ label: "la", children: [] }] },
          { label: "N", children: [{ label: "crème glacée", children: [] }] },
          { label: "PLOC", children: [{ label: "東京", children: [] }] },
        ],
      },
    })
  })

  it("keeps an unexpanded node and text after a sibling", () => {
    expect(parseSyntaxTree("[S earlier [NP] later]")).toEqual({
      kind: "tree",
      tree: {
        label: "S",
        children: [
          { label: "earlier", children: [] },
          { label: "NP", children: [] },
          { label: "later", children: [] },
        ],
      },
    })
    expect(parseSyntaxTree("\n ")).toEqual({ kind: "empty" })
  })

  it.each([
    ["[[N cat]]", "missingLabel", 1],
    ["[ ]", "missingLabel", 2],
    ["[S)", "wrongClose", 2],
    ["[NP cat]]", "unexpectedClose", 8],
    ["[S] [NP]", "extraContent", 4],
    ["\n cat", "extraContent", 2],
    ["[S\n  [NP cat", "unclosed", 5],
  ])("reports the location of %s", (input, error, offset) => {
    expect(parseSyntaxTree(input)).toEqual({ kind: "error", error, offset })
  })
})

describe("layoutSyntaxTree", () => {
  it("positions every child in order with enough space for a longer label", () => {
    const layout = layoutSyntaxTree({
      label: "S",
      children: [
        { label: "short", children: [] },
        { label: "long multiword terminal", children: [] },
        { label: "終", children: [] },
      ],
    })
    expect(layout.nodes).toHaveLength(4)
    const root = layout.nodes[0]!
    const first = layout.nodes[1]!
    const middle = layout.nodes[2]!
    const last = layout.nodes[3]!

    expect(root.x).toBe(layout.width / 2)
    expect(first.x).toBeLessThan(middle.x)
    expect(middle.x).toBeLessThan(last.x)
    expect(first.y).toBe(last.y)
    expect(first.y).toBeGreaterThan(root.y)
    expect(layout.width).toBeGreaterThan(400)
    expect(layout.edges.map(({ to }) => to)).toEqual([
      { x: first.x, y: first.y },
      { x: middle.x, y: middle.y },
      { x: last.x, y: last.y },
    ])
  })
})
