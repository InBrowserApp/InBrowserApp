// @vitest-environment jsdom
import { describe, expect, it } from "vitest"
import { cleanHtml, textAsHtml } from "./clean-html"

describe("cleanHtml", () => {
  it("preserves document structure and removes imported styling and embedded content", () => {
    const result = cleanHtml(
      '<div style="font-family: Arial; font-weight: 700" id="source">' +
        '<h2 style="color: red">Notes</h2><ul class="WordList"><li>Review</li></ul>' +
        '<p><a href="https://example.com/guide" target="_blank" onclick="alert(1)">Guide</a></p>' +
        '<p><a href="javascript:alert(1)">Unsafe link</a></p>' +
        '<table style="width: 100%"><tbody><tr><td colspan="2">Total</td></tr></tbody></table>' +
        '<img src="https://example.com/image.png"><script>alert(1)</script></div>'
    )

    expect(result).toBe(
      "<div><h2>Notes</h2><ul><li>Review</li></ul>" +
        '<p><a href="https://example.com/guide">Guide</a></p><p><a>Unsafe link</a></p>' +
        '<table><tbody><tr><td colspan="2">Total</td></tr></tbody></table></div>'
    )
  })

  it("turns inline emphasis into semantic markup and removes the span", () => {
    expect(
      cleanHtml(
        '<p><span style="font-weight: bold; font-style: italic; text-decoration: underline line-through; color: blue">Marked</span></p>' +
          '<p><span style="font-weight: bolder">Bold</span> <span style="font-weight: 700; font-style: oblique">Slanted</span></p>' +
          '<p><strong style="font-weight: 700">Strong</strong> <span style="text-decoration-line: underline">Line</span></p>'
      )
    ).toBe(
      "<p><s><u><em><strong>Marked</strong></em></u></s></p>" +
        "<p><strong>Bold</strong> <em><strong>Slanted</strong></em></p>" +
        "<p><strong>Strong</strong> <u>Line</u></p>"
    )
  })

  it("keeps an explicitly normal-weight Docs wrapper from making every word bold", () => {
    expect(
      cleanHtml(
        '<b style="font-weight: normal" id="docs-guid"><p><span style="font-weight: 400">Normal</span> <span style="font-weight: 700">Bold</span></p></b>' +
          '<strong style="font-weight: 500" dir="rtl">عنوان</strong>'
      )
    ).toBe('<p>Normal <strong>Bold</strong></p><span dir="rtl">عنوان</span>')
  })
})

describe("textAsHtml", () => {
  it("keeps mixed line endings and treats typed markup as literal text", () => {
    expect(textAsHtml("<hello>\r\nA & B\rC\nD")).toBe(
      "&lt;hello&gt;<br>A &amp; B<br>C<br>D"
    )
  })
})
