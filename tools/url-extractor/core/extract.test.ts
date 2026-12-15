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

test("keeps international path characters including joiners and in-word apostrophes", () => {
  expect(extractUrls("'https://example.org/abc'")).toEqual([
    "https://example.org/abc",
  ])
  const urls = [
    "https://example.org/👩‍💻?lang=zh#chapter",
    "https://example.org/l’amour?x=%20#chapter",
    "https://example.org/می\u200cروم",
    "https://example.org/词条（数学）#简介",
  ]
  expect(
    extractUrls(urls.map((url) => "[link](" + url + ")").join(" "))
  ).toEqual(urls)
  expect(
    extractUrls(
      "‘https://example.org/guide’ و \u2066https://example.org/a\u2069。"
    )
  ).toEqual(["https://example.org/guide", "https://example.org/a"])
})

test("keeps neighboring email addresses and possessives out of the hostname", () => {
  expect(
    extractUrls(
      "https://example.org,alice@example.com;www.example.org;name@host.org"
    )
  ).toEqual(["https://example.org", "www.example.org"])
  expect(
    extractUrls("See https://example.org's guide, https://example.org（网站）.")
  ).toEqual(["https://example.org", "https://example.org"])
  expect(extractUrls("https://example.org/guide,jane@example.org")).toEqual([
    "https://example.org/guide",
  ])
})

test("keeps address lists in query parameters together", () => {
  const url = "https://example.org/?sites=www.one.org,www.two.org&lang=de"
  expect(extractUrls("[Report](" + url + ")")).toEqual([url])
})

test("distinguishes quoted URLs from quotes within the URL itself", () => {
  const url = "https://example.org/search?tag='foo'&q=2"
  expect(extractUrls(url)).toEqual([url])
  expect(extractUrls("'https://a.example/x','https://b.example/y'")).toEqual([
    "https://a.example/x",
    "https://b.example/y",
  ])
})
