import { describe, expect, it } from "vitest"

import { calculateSpecificity } from "./specificity"

const identity = (selector: string) => selector

function rows(input: string) {
  const result = calculateSpecificity(input, identity)
  if (result.status !== "ok") throw new Error(result.status)
  return result.rows
}

describe("CSS selector specificity", () => {
  it("counts IDs, classes, attributes, types, pseudo-classes, and pseudo-elements", () => {
    expect(rows("#app .list[data-state=open] a:hover::before")).toEqual([
      {
        selector: "#app .list[data-state=open] a:hover::before",
        a: 1,
        b: 3,
        c: 2,
        highest: false,
      },
    ])
  })

  it("counts universal selectors and combinators as zero", () => {
    expect(rows("* > *")).toMatchObject([{ a: 0, b: 0, c: 0 }])
    expect(rows("svg|circle, svg|*")).toMatchObject([
      { a: 0, b: 0, c: 1, highest: true },
      { a: 0, b: 0, c: 0, highest: false },
    ])
  })

  it("takes the strongest argument for functional pseudo-classes and zero for where", () => {
    expect(
      rows(":is(a, #link), :not(.x, p), h2:has(+ #teaser), :where(#main) a")
    ).toMatchObject([
      { a: 1, b: 0, c: 0, highest: false },
      { a: 0, b: 1, c: 0, highest: false },
      { a: 1, b: 0, c: 1, highest: true },
      { a: 0, b: 0, c: 1, highest: false },
    ])
  })

  it("adds the pseudo-class for nth-child and nth-last-child of a selector list", () => {
    expect(
      rows(
        "li:nth-child(2n of .item, #first), :nth-last-child(odd of :where(#last), .item)"
      )
    ).toMatchObject([
      { a: 1, b: 1, c: 1 },
      { a: 0, b: 2, c: 0 },
    ])
  })

  it("keeps commas in attribute values and escaped identifiers inside one selector", () => {
    expect(rows('[title="a,b"], .menu\\,item')).toMatchObject([
      { selector: '[title="a,b"]', a: 0, b: 1, c: 0, highest: true },
      { selector: ".menu\\,item", a: 0, b: 1, c: 0, highest: true },
    ])
  })

  it("compares tuple components from left to right and marks tied maxima", () => {
    expect(rows(`#a, ${".class".repeat(12)}, #b`)).toMatchObject([
      { a: 1, b: 0, c: 0, highest: true },
      { a: 0, b: 12, c: 0, highest: false },
      { a: 1, b: 0, c: 0, highest: true },
    ])
  })

  it("treats blank text as an empty result", () => {
    expect(calculateSpecificity("  \n", identity)).toEqual({ status: "empty" })
  })

  it("reports a malformed list, invalid browser syntax, or changed record count", () => {
    for (const input of ["a,", "[id='x"]) {
      expect(calculateSpecificity(input, identity)).toEqual({
        status: "invalid",
      })
    }
    expect(calculateSpecificity("a >", () => undefined)).toEqual({
      status: "invalid",
    })
    expect(calculateSpecificity("a, #main", () => "a")).toEqual({
      status: "invalid",
    })
  })

  it("scores the browser's escaped and forgiving selector normalization", () => {
    const input = String.raw`h1:\69s(#main), :is(.item, > #invalid)`
    const result = calculateSpecificity(input, () => "h1:is(#main), :is(.item)")
    expect(result).toMatchObject({
      status: "ok",
      rows: [
        { selector: String.raw`h1:\69s(#main)`, a: 1, b: 0, c: 1 },
        { selector: ":is(.item, > #invalid)", a: 0, b: 1, c: 0 },
      ],
    })
  })

  it("retains non-ASCII selector characters and collects namespaces for parsing", () => {
    const result = calculateSpecificity(
      " svg|circle, \u00a0 ",
      (source, prefixes) => {
        expect(source).toBe("svg|circle, \u00a0")
        expect([...prefixes]).toEqual(["svg"])
        return source
      }
    )
    expect(result).toMatchObject({
      status: "ok",
      rows: [
        { selector: "svg|circle", c: 1 },
        { selector: "\u00a0", c: 1 },
      ],
    })
  })

  it("requires a parent context for nesting, including inside functional selectors", () => {
    expect(calculateSpecificity("& .child", identity)).toEqual({
      status: "nesting",
    })
    expect(calculateSpecificity(":is(&, .child)", identity)).toEqual({
      status: "nesting",
    })
    expect(rows('[title="&"]')).toMatchObject([{ a: 0, b: 1, c: 0 }])
  })
})
