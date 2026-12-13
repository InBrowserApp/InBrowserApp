import { expect, it } from "vitest"
import { marked } from "marked"
import { markdown, pageMarkdown, startsItem } from "./markdown"

it("formats prominent headings, paragraphs, bullets and numbered items", () => {
  const body = pageMarkdown(
    [
      { kind: "heading", text: "River notes" },
      { kind: "paragraph", text: "On the north bank." },
      { kind: "heading", text: "Equipment" },
      { kind: "paragraph", text: "• Notebook" },
      { kind: "paragraph", text: "- Pencil" },
      { kind: "paragraph", text: "Method" },
      { kind: "paragraph", text: "1) Measure" },
      { kind: "paragraph", text: "2. Record" },
    ],
    true
  )
  expect(body).toBe(
    "# River notes\n\nOn the north bank.\n\n## Equipment\n\n- Notebook\n- Pencil\n\nMethod\n\n1. Measure\n2. Record"
  )
  expect(startsItem("-12.5")).toBe(false)
  expect(startsItem("• Notes")).toBe(true)
  expect(marked.parse(body)).toContain("<ol>")
})

it("keeps source markup literal and page indexes stable when a page is empty", () => {
  const first = pageMarkdown(
    [
      {
        kind: "paragraph",
        text: "<img src=x> [text](link) **look** &copy;\n2 + 2",
      },
    ],
    true
  )
  const last = pageMarkdown([{ kind: "heading", text: "后记" }], false)
  const source = markdown([first, "", last], true)
  expect(source).toContain("<!-- page: 2 -->\n\n<!-- page: 3 -->\n\n## 后记\n")
  expect(marked.parse(source)).not.toMatch(/<img|<a |<strong>/)
  expect(markdown([first, "", last], false)).toBe(first + "\n\n## 后记\n")
})

it("separates different list styles", () => {
  expect(
    pageMarkdown(
      [
        { kind: "paragraph", text: "• Red" },
        { kind: "paragraph", text: "1. Green" },
      ],
      false
    )
  ).toBe("- Red\n\n1. Green")
})
