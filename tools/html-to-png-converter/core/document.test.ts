import { describe, expect, it } from "vitest"

import { dimensionsFor, svgForHtml } from "./document"

describe("image dimensions", () => {
  it("accepts positive whole numbers within the edge and area limits", () => {
    expect(dimensionsFor("800", "450")).toEqual({ width: 800, height: 450 })
    expect(dimensionsFor("16384", "1024")).toEqual({
      width: 16384,
      height: 1024,
    })
    expect(dimensionsFor("1024", "16384")).toEqual({
      width: 1024,
      height: 16384,
    })
  })

  it("rejects missing, fractional, oversized, and nonnumeric dimensions", () => {
    for (const [width, height] of [
      ["", "450"],
      ["800", ""],
      ["NaN", "450"],
      ["800", "4.5"],
      ["1.5", "450"],
      ["16385", "1"],
      ["1", "16385"],
      ["4097", "4097"],
    ] as const) {
      expect(dimensionsFor(width, height)).toBeUndefined()
    }
  })
})

describe("HTML image source", () => {
  const size = { width: 320, height: 200 }
  it("builds a viewport and serializes HTML and text with XML escaping", () => {
    const source =
      '<!doctype html><html lang="ja"><head><style>p::before{content:"&lt;&gt;";}</style></head><body><p title="A &quot;B&quot;">青 &amp; &lt;人&gt;</p></body></html>'
    const result = svgForHtml(source, size)
    expect(result).toContain(
      'viewBox="0 0 320 200"><foreignObject width="320" height="200">'
    )
    expect(result).toContain('<html xmlns="http://www.w3.org/1999/xhtml"')
    expect(result).toContain('lang="ja"')
    expect(result).toContain(
      "<style>html{height:100%}body{margin:0;min-height:100%}</style>"
    )
    expect(result).toContain(
      "<style>p::before{content:&quot;&amp;lt;&amp;gt;&quot;;}</style>"
    )
    expect(result).toContain(
      '<p title="A &quot;B&quot;">青 &amp; &lt;人&gt;</p>'
    )
  })

  it("supports embedded SVG namespaces and other safe inline resources", () => {
    const source =
      '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1 1"><image xlink:href="data:image/png;base64,YQ=="/></svg>'
    const result = svgForHtml(source, size)
    expect(result).toContain(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1">'
    )
    expect(result).toContain(
      '<image xlink:href="data:image/png;base64,YQ=="></image>'
    )
    expect(result.match(/xmlns:xlink=/g)).toHaveLength(1)
  })

  it("omits executable nodes and preserves visible text in recovery cases", () => {
    const source =
      '<base href="https://example.com/"><script>alert(1)</script><iframe src="https://example.com/"></iframe><noscript><p>Fallback</p></noscript><bad@tag data:unknown="x">Visible</bad@tag><p data:extra="x">More</p><!-- comment -->'
    const result = svgForHtml(source, size)
    for (const omitted of [
      "<base",
      "<script",
      "<iframe",
      "bad@tag",
      "data:extra",
      "comment",
    ]) {
      expect(result).not.toContain(omitted)
    }
    expect(result).toContain(
      "<noscript><p>Fallback</p></noscript>Visible<p>More</p>"
    )
  })
})

it("preserves attribute whitespace and replaces characters XML cannot decode", () => {
  const svg = svgForHtml('<p data-note="a\tb\nc&#13;d">x\u0001\ud800😀y</p>', {
    width: 2,
    height: 2,
  })
  expect(svg).toContain('data-note="a&#9;b&#10;c&#13;d"')
  expect(svg).toContain("x\ufffd\ufffd😀y")
})
