import { expect, test } from "vitest"
import { convert } from "./tcsv"
const parse = (source: string, index = 0) => convert({ source, index })
test("reads header, body and footer order, merges within groups, and pads uneven rows", () => {
  const html =
    '<table id="a"><tfoot><tr><td>End</tfoot><thead><tr><th colspan=3>Q1</thead><tbody><tr><td rowspan=0>A<td>B<tr><td colspan=2>C</tbody><tbody><tr><td>D</table>'
  const { labels, data } = parse(html)
  expect(labels).toEqual(["a"])
  expect(data?.preview).toEqual([
    ["Q1", "", ""],
    ["A", "B", ""],
    ["", "C", ""],
    ["D", "", ""],
    ["End", "", ""],
  ])
  expect(data?.columns).toBe(3)
})
test("normalizes text and excludes nested, hidden and active content", () => {
  const html =
    '<table hidden><tr><td>Hidden</table><table><caption>Sales</caption><tr><td><a href="/">Tea &amp; milk</a><br> "hot", please<script>bad</script><table><tr><td>inner</table><td><p>1</p><div>2</div><span hidden>3</span></table>'
  expect(parse(html).data?.csv).toBe('"Tea & milk\n""hot"", please","1 2"')
  expect(parse(html, 1).data?.csv).toBe('"inner"')
  expect(parse(html).labels).toEqual(["Sales", ""])
})
test("protects formula-like text while preserving negative decimal values", () => {
  const data = parse(
    "<table><tr><td> =1+1<td>-12.30<td>\u200b@foo<td>＋123<td>-1+2"
  ).data
  expect(data?.protected).toBe(true)
  expect(data?.preview[0]).toEqual([
    "'=1+1",
    "-12.30",
    "'\u200b@foo",
    "'＋123",
    "'-1+2",
  ])
})
test("reports structural limits without returning a partial CSV", () => {
  expect(parse("<p>No table</p>").error).toBe("none")
  expect(parse("<table></table>").error).toBe("emptyTable")
  expect(parse("<table></table>".repeat(51)).error).toBe("large")
  expect(parse("<table><tr><td colspan=9999999999>").error).toBe("grid")
  expect(parse("<table><tr><td colspan=100>" + "<tr>".repeat(501)).error).toBe(
    "grid"
  )
  expect(
    parse("<table><tr><td>A<td rowspan=2>B<tr><td colspan=2>C").error
  ).toBe("overlap")
  const data = parse("<table>" + "<tr><td>x".repeat(11)).data
  expect(data?.preview).toHaveLength(10)
  expect(data?.rows).toBe(11)
})

test("ignores non-cell children and bounds trailing blank row groups", () => {
  expect(parse("<table><tr><input type=hidden><td>A").data?.preview).toEqual([
    ["A"],
  ])
  expect(
    parse(
      "<table><tbody><tr><td colspan=200></tbody><tbody>" + "<tr>".repeat(250)
    ).error
  ).toBe("grid")
})

test("separates block text and falls back when a selected table was removed", () => {
  expect(
    parse(
      "<table><tr><td>12<hr>34<td><dl><dt>Price</dt><dd>10</dd></dl><td>49<b>.99</b><td>A<table></table>B",
      3
    ).data?.preview
  ).toEqual([["12 34", "Price 10", "49.99", "A B"]])
})
