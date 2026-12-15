import { expect, test } from "vitest"
import { extractUrls } from "./extract"

test("keeps original spelling, order, repeated parameters and fragments", () => {
  const first = "HTTPS://Example.com:443/page?q=x%2fy&q=2+3#part"
  const second = "www.example.org/page?x=@user"
  expect(extractUrls(first + "\n" + second + " " + first)).toEqual([
    first,
    second,
    first,
  ])
})

test("excludes Markdown brackets, preserves nested pairs and recognizes adjacent links", () => {
  expect(
    extractUrls(
      "Read [wiki](https://example.org/a(b(c))?tags[]=abc). <https://example.com>,www.example.org;http://[::1]:8888/data"
    )
  ).toEqual([
    "https://example.org/a(b(c))?tags[]=abc",
    "https://example.com",
    "www.example.org",
    "http://[::1]:8888/data",
  ])
  expect(
    extractUrls("**https://example.com/path** [http://localhost:3000]")
  ).toEqual(["https://example.com/path", "http://localhost:3000"])
})

test("retains redirect parameters and URL punctuation inside paths and queries", () => {
  const address =
    "https://example.org/r?dest=https://www.example.com/a,b;c&lang=es#go"
  expect(extractUrls("Visit (" + address + ")!")).toEqual([address])
})

test("recognizes Unicode domains and separates surrounding prose across scripts", () => {
  expect(
    extractUrls(
      "请看https://例子.测试/指南，或（https://example.org/文档）。还有www.example.org！"
    )
  ).toEqual([
    "https://例子.测试/指南",
    "https://example.org/文档",
    "www.example.org",
  ])
  expect(
    extractUrls(
      "«https://example.com/café» انظر https://example.com/دليل، https://example.org/सूची।"
    )
  ).toEqual([
    "https://example.com/café",
    "https://example.com/دليل",
    "https://example.org/सूची",
  ])
})

test("ignores prose, relative paths, unsupported schemes, email addresses and broken hosts", () => {
  const text = [
    "example.org /docs/index.html /www.example.com/test",
    "someone@www.example.org www.mail.test@example.com",
    "ftp://www.example.org nothttps://example.org",
    "www. www.invalid https:// http:///missing http://?query",
    "https://example.org:99000 https://not%a%host",
  ]
  expect(extractUrls(text.join("\n"))).toEqual([])
})

test("skips long strings of punctuation and continues with the next match", () => {
  const first = "https://example.org"
  expect(extractUrls(first + ".".repeat(50000) + " https://a.example")).toEqual(
    [first, "https://a.example"]
  )
})

test("keeps apostrophes in names and separates Markdown table cells", () => {
  expect(
    extractUrls(
      "https://example.org/wiki/O'Reilly|[Docs](https://example.org/docs)|'https://example.org'"
    )
  ).toEqual([
    "https://example.org/wiki/O'Reilly",
    "https://example.org/docs",
    "https://example.org",
  ])
})
