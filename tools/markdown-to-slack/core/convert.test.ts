import { expect, test } from "vitest"
import { convert } from "./convert"

test.each([
  ["![](./photo.jpg)", "./photo.jpg"],
  ["# **Hello** [Docs](https://a.org)", "*Hello <https://a.org|Docs>*"],
  ["*yes* ~~no~~  \nend", "_yes_ ~no~\nend"],
  ["4. ok\n5. done\n   - child", "4. ok\n5. done\n  • child"],
  ["> a\n> b", "> a\n> b"],
  ["- [x] ready\n- [ ] wait", "☑ ready\n☐ wait"],
  [
    "[docs][d]\n\n[d]: https://a.org?a=1&b=2",
    "<https://a.org?a=1&amp;b=2|docs>",
  ],
  ["<https://a.org> a@b.com", "<https://a.org> <mailto:a@b.com>"],
  ["![**label**](<https://a.org/x y|z>)", "<https://a.org/x%20y%7Cz|label>"],
  ["[bad](javascript:alert(1)) [here](./path) [x](https://)", "bad here x"],
  [
    "Hi <@U123> <!channel> &amp; &lt;!here&gt;",
    "Hi &lt;@U123&gt; &lt;!channel&gt; &amp; &lt;!here&gt;",
  ],
  ["<script>alert(1)</script>", "&lt;script&gt;alert(1)&lt;/script&gt;"],
  ["\\* &amp; `&amp;`", "* &amp; `&amp;amp;`"],
  ["~~~js\na < b\n~~~", "```\na &lt; b\n```"],
  ["x|y\n---|---\n`a`|[b](/p)", "```\nx\ty\na\tb\n```"],
  [
    "| Image | Page |\n|---|---|\n|![](https://a.org/p.png)|[](https://a.org/?a=1&b=2)|",
    "```\nImage\tPage\nhttps://a.org/p.png\thttps://a.org/?a=1&amp;b=2\n```",
  ],
  ["[User](https://name:secret@example.org/path)", "User"],
  ["<https://name:secret@example.org/path>", "https://example.org/path"],
  ["![](https://user@example.org/img)", "https://example.org/img"],
  [
    "x|y\n---|---\n![](//name:secret@example.org/doc)|![](ftp://user:pass@example.org/img.png)",
    "```\nx\ty\n//example.org/doc\tftp://example.org/img.png\n```",
  ],
  ["[Doc](//user@example.org/file)", "Doc"],
  ["![](https://user:password@example.org:bad/)", ""],
  ["<https://user:password@example.org:bad/>", ""],
  ["---", "———"],
  ["[ref]: https://a.org", ""],
])("converts %s", (input, expected) => expect(convert(input)).toBe(expected))

test("limits expansion of repeated reference URLs", () => {
  expect(() =>
    convert("[a] ".repeat(1000) + "\n\n[a]: https://a.org/" + "a".repeat(500))
  ).toThrow(RangeError)
})

test("rejects a sparse table before the lexer expands empty cells", () => {
  const header = "x|".repeat(1000) + "\n" + "---|".repeat(1000)
  expect(() => convert(header + "\nx".repeat(600))).toThrow(RangeError)
})

test("only resolves character references in Markdown link destinations", () => {
  expect(
    convert(
      "<https://a.org/a&copy;b> https://a.org/a&copy;b [x](https://a.org/a&copy;b)"
    )
  ).toBe(
    "<https://a.org/a&amp;copy;b> <https://a.org/a&amp;copy;b> <https://a.org/a©b|x>"
  )
})

test("a wide line of pipes in a code sample is not a table delimiter", () => {
  const body = "|".repeat(500) + "\n" + "line\n".repeat(1000)
  expect(convert("~~~\n" + body + "~~~")).toBe("```\n" + body + "```")
})
