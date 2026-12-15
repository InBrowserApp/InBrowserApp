import { expect, test } from "vitest"
import { convert } from "./convert"

const text = (source: string, includeUrls = false) =>
  convert({ source, includeUrls })

test("keeps paragraphs, hard and soft breaks, entities, escapes and quoted content", () => {
  expect(
    text(
      "\uFEFFTitle\r\n=====\r\n\r\n# **A** &amp; _B_\n\n> ~~old~~  \n> new\n> next\n\n---\n\n\\*literal\\*"
    )
  ).toBe("Title\n\nA & B\n\nold\nnew\nnext\n\n*literal*")
  expect(text("a\n\n---\n\nb")).toBe("a\n\nb")
  expect(text("---\n\n[unused]: /path\n\n<!-- nothing -->")).toBe("")
})

test("retains numbering, nested bullets and task status even in loose lists", () => {
  expect(
    text(
      "3. **Start**\n   - Step\n     - [X] check\n4. Next\n\n- [ ] tea\n\n- [x] coffee"
    )
  ).toBe("3. Start\n  • Step\n    ☑ check\n4. Next\n\n☐ tea\n☑ coffee")
})

test("keeps indentation, symbols and literal markup inside code", () => {
  const code = '   **title**\n    <img src="a"> &amp;\n\n  # comment'
  expect(text("Use `**bold**`.\n\n```md\n" + code + "\n```")).toBe(
    "Use **bold**.\n\n" + code
  )
  expect(text("    if x:\n        run()")).toBe("if x:\n    run()")
})

test("uses tabs between table cells, including empty cells", () => {
  const source =
    "| **first** | second | third |\n|--|--|--|\n||[リンク](/a)||\n|文||1\\|2|"
  expect(text(source, true)).toBe(
    "first\tsecond\tthird\n\tリンク (/a)\t\n文\t\t1|2"
  )
})

test("keeps labels and alt text, optionally adds inline and reference targets", () => {
  const source =
    "[**site**](https://example.org/a?q=1&b=2) [guide][ref] ![nice *view*](a.jpg)\n\n[ref]: /notes#start"
  expect(text(source)).toBe("site guide nice view")
  expect(text(source, true)).toBe(
    "site (https://example.org/a?q=1&b=2) guide (/notes#start) nice view"
  )
  expect(text("[](/a) <a>no href</a>", true)).toBe("/a no href")
})

test("does not repeat addresses in automatic or explicitly labelled links", () => {
  const addresses =
    "https://example.org/a?b=1&c=d www.example.org hello@example.org"
  expect(text(addresses, true)).toBe(addresses)
  expect(text("<https://example.org/中文> [a](a)", true)).toBe(
    "https://example.org/中文 a"
  )
})

test("only extracts readable content from embedded HTML", () => {
  const source = [
    '<div><p>red <i>and</i> blue<br>😀<input value="hidden"></p><p><img alt="map" src="a"><img src="b"></p></div>',
    "<script>alert(1)</script>",
    '<iframe src="https://example.org/">ignore me</iframe>',
    "<style>body { color: red }</style>",
    "<template>ignore</template><noscript>ignored</noscript>",
  ].join("\n\n")
  expect(text(source)).toBe("red and blue\n😀\n\nmap")
})

test("retains whitespace inside inline code at the edges of a paragraph", () => {
  expect(text("  `  return x` ")).toBe("  return x")
  expect(text("`x  `")).toBe("x  ")
  expect(text("` `")).toBe(" ")
})

test("keeps cell content in a single column and row without dropping blank rows", () => {
  const source =
    "|item|size|price|\n|--|--|--|\n|Tea|hot<br>iced|$4|\n|Coffee|small\tlarge||"
  expect(text(source)).toBe(
    "item\tsize\tprice\nTea\thot iced\t$4\nCoffee\tsmall large\t"
  )
  expect(text("|x|\n|--|\n||\n|after|")).toBe("x\n\nafter")
  expect(text("one<br>two")).toBe("one\ntwo")
})

test("keeps a caption above the rows of an embedded HTML table", () => {
  const source =
    "<table><caption>Week <b>one</b></caption><tr><td>Tea</td><td>4</td></tr></table>"
  expect(text(source)).toBe("Week one\nTea\t4")
})
