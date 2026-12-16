import { expect, test } from "vitest"
import { convert } from "./convert"
import m from "../messages/en.json"

const read = (source: string, includeUrls = false) =>
  convert({ source, includeUrls })

test("extracts body text without interpreting Markdown or loading embedded content", () => {
  expect(
    read(`<!doctype html><title>head</title><style>ignore</style>
 <body><script>nope</script><div hidden>secret</div><template>ignore</template>
 <p># **A** &amp; <strong>B</strong>&nbsp; &lt;c&gt;</p>
 <p>First <i>two
 words<br>next</i> line</p>
 <iframe src="https://example.org">ignore</iframe><noscript>no</noscript>
 <svg><text>ignore</text></svg><img src="x"><!-- comment -->`)
  ).toBe("# **A** & B <c>\n\nFirst two words\nnext line")
  expect(read("<html hidden><body>secret</body></html>")).toBe("")
  expect(read("<body hidden>secret")).toBe("")
  expect(read("<frameset></frameset>")).toBe("")
  expect(read("<p>one<p>two")).toBe("one\n\ntwo")
  expect(read("<custom><div>X</div><div>Y</div></custom>")).toBe("X\n\nY")
})
test("preserves list structure, custom numbering and table columns", () => {
  expect(
    read(
      "<ol start=4><li>Tea<ul><li>Green</li></ul><li value=8>Coffee<li></ol>"
    )
  ).toBe("4. Tea\n  • Green\n8. Coffee")
  expect(read("<ol reversed><li>α<li>β</ol>")).toBe("2. α\n1. β")
  expect(
    read(
      "<table><caption>T</caption><thead><tr><th>A<th>B<th>C<tbody><tr><td><td>1<br>2<td></table>"
    )
  ).toBe("T\nA\tB\tC\n\t1 2\t")
  expect(read("<pre>  a\n  <code>&lt;b&gt;\n</code></pre>")).toBe(
    "  a\n  <b>\n"
  )
})
test("keeps image descriptions and optionally includes destinations without repetition", () => {
  expect(read(m.sample)).toBe(
    "Arts & crafts\n\nMeet at the studio.\n\n• Paper\n• Paint"
  )
  expect(read(m.sample, true)).toContain("studio (https://example.org/map)")
  expect(
    read('<a href="/a"><img alt="Map"></a> <a href="/b"></a> <a>here</a>', true)
  ).toBe("Map (/a) /b here")
  expect(
    read('<a href="mailto:a@b.com">a@b.com</a> <a href="/b">/b</a>', true)
  ).toBe("a@b.com /b")
})

test("ignores empty blocks and inline comments without joining words at link boundaries", () => {
  expect(read('<p></p><b>A<!--note--></b><a href="/b"> B </a>C', true)).toBe(
    "A B (/b) C"
  )
  expect(read("<pre>   </pre>")).toBe("")
  expect(read("<table><colgroup><col></colgroup><tr><td>X</table>")).toBe("X")
})

test("supplies context for pasted rows and only reads actual cells", () => {
  expect(read("<tr><td>Tea<td>2</tr><tr><td>Coffee<td>3</tr>")).toBe(
    "Tea\t2\nCoffee\t3"
  )
  expect(read("\uFEFF  <TH>Name</TH><td>Price")).toBe("Name\tPrice")
  expect(
    read("<table><tr><td>A</td><script>bad</script><td>B</td></tr></table>")
  ).toBe("A\tB")
})

test("keeps blocks inside wrappers and links within preformatted text", () => {
  expect(read("<custom>A<pre>  x</pre>B</custom>")).toBe("A\n\n  x\n\nB")
  expect(read('<a href="/x">Start<ul><li>A<li>B</ul>End</a>', true)).toBe(
    "Start\n• A\n• B\nEnd (/x)"
  )
  expect(read('<pre>  <a href="/x">Code</a>  </pre>', true)).toBe(
    "  Code (/x)  "
  )
})
