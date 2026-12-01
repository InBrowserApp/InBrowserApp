import { describe, expect, it } from "vitest"

import { minifyHtml } from "./html"

describe("HTML minification", () => {
  it("compacts tag syntax while preserving attribute values and document text", () => {
    const input =
      '<!doctype html>\r\n<body  >\n<div\n  class = "a  b"\n  data-code = "x = y" hidden \n > A  B </div  ></body>'
    expect(minifyHtml(input)).toBe(
      '<!doctype html>\r\n<body>\n<div class="a  b" data-code="x = y" hidden> A  B </div></body>'
    )
  })

  it("preserves inline spacing, SVG text, and preformatted nodes", () => {
    const input =
      '<span>Hi</span> <span>World</span>\n<svg><text xml:space="preserve">a  b</text></svg><pre> x  y</pre><div style="white-space: pre">hello  world</div>'
    expect(minifyHtml(input)).toBe(input)
  })

  it("minifies tags in templates and leaves script, textarea, and style content alone", () => {
    const input =
      '<template><p  hidden >Hello</p  ></template><script>const html = "<br   >  ";   </script><style>p { color: red; }  </style><textarea> some   text</textarea>'
    expect(minifyHtml(input)).toBe(
      input.replace("<p  hidden >Hello</p  >", "<p hidden>Hello</p>")
    )
  })

  it("retains a separator before a self-closing slash and handles void tags", () => {
    expect(
      minifyHtml("<img   src=logo.svg  /><br  />\n<img src=other.svg/>")
    ).toBe("<img src=logo.svg /><br/>\n<img src=other.svg/>")
  })

  it("compacts ordinary comments and keeps directives and markup markers", () => {
    const input =
      '<!-- Heading --><!DOCTYPE html><!--[if IE]>ABC<![endif]--><!--#include virtual="/menu"--><!--$?--><!----><!--ngh=1--><!--nghm--><!--ngetn--><!--ngtns--><!--teleport start--><!--react-text: 1--><!--/react-text--><!--lit-part xyz--><!--/lit-part--><!--lit-node 1--><?xml processing?><p>hi</p>'
    expect(minifyHtml(input)).toBe(
      input.replace("<!-- Heading -->", "<!-- -->")
    )
  })

  it("keeps text fragments and comments without a normal closer", () => {
    expect(minifyHtml(" leading text   ")).toBe(" leading text   ")
    expect(minifyHtml("<p>hi</p><!-- unfinished")).toBe(
      "<p>hi</p><!-- unfinished"
    )
  })
})

it("keeps comment token boundaries where deleting a comment changes visible text", () => {
  const source =
    "<p>&<!-- note -->amp; <<!-- note -->strong></p><pre><!-- note -->\nfoo</pre>"
  expect(minifyHtml(source)).toBe(
    source.replaceAll("<!-- note -->", "<!-- -->")
  )
})

it("keeps parser-recovered adjacency and nonstandard comment syntax", () => {
  expect(minifyHtml('<div id="x"class="y" ><!bogus></div>')).toBe(
    '<div id="x"class="y"><!bogus></div>'
  )
})
