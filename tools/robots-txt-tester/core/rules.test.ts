import { expect, it } from "vitest"
import { maxBytes, parseRules, testUrl } from "./rules"

const check = (rules: string, path: string, agent = "Googlebot") =>
  testUrl(parseRules(rules), path, agent)
const decide = (rules: string, path: string) =>
  check("User-agent: *\n" + rules, path)

it.each([
  ["/page", "/p", "/", true],
  ["/folder/page", "/folder", "/folder", true],
  ["/page.htm", "/page", "/*.htm", false],
  ["/page.php5", "/page", "/*.ph", true],
  ["/", "/$", "/", true],
  ["/page.htm", "/$", "/", false],
] as const)(
  "matches published precedence examples for %s",
  (path, allow, disallow, expected) => {
    const lines = ["Allow: " + allow, "Disallow: " + disallow]
    for (const rules of [lines, lines.slice().reverse()]) {
      expect(decide(rules.join("\n"), path)).toMatchObject({
        rule: { allow: expected },
      })
    }
  }
)
it("combines exact groups, ignores unrecognized fields and preserves line numbers", () => {
  const rules =
    "\ufeffUser-agent: *\r\nDisallow: /\r\n# test\r\nuser-AGENT: googlebot\nSitemap: https://example.org/sitemap.xml\nUser-agent: Bingbot\nDisallow: /shop/ # archived\nuser-agent: Googlebot\nAllow: /shop/public"
  expect(check(rules, "/shop/public/a")).toMatchObject({
    group: "Googlebot",
    rule: { allow: true, line: 9 },
  })
  expect(check(rules, "/shop/public/a", "Bingbot")).toMatchObject({
    rule: { allow: false, line: 7, text: "Disallow: /shop/" },
  })
  expect(check(rules, "/shop/public/a", "Other")).toMatchObject({
    group: "*",
    rule: { allow: false, line: 2 },
  })
  expect(check(rules, "/news")).toMatchObject({
    rule: undefined,
    reason: "noMatch",
  })
  expect(check("User-agent: bot\nDisallow: /", "/")).toMatchObject({
    reason: "noGroup",
    group: undefined,
  })
})
it("treats wildcards as ordered literal segments and preserves query strings", () => {
  const rules = "Disallow: /shop/*/item*?v=*$"
  expect(
    decide(rules, "https://example.org/shop/a/item1?v=2#details")
  ).toMatchObject({ rule: { line: 2 }, path: "/shop/a/item1?v=2" })
  for (const path of [
    "/news/",
    "/shop/item?v=1",
    "/shop/a/item",
    "/shop/a/Item?v=1",
  ])
    expect(decide(rules, path)).toMatchObject({ rule: undefined })
  expect(decide("Disallow: /*.pdf$", "/x.pdf?rev=1")).toMatchObject({
    rule: undefined,
  })
  expect(decide("Disallow: /ab*bc$", "/abc")).toMatchObject({ rule: undefined })
  expect(decide("Disallow: /ab*bc$", "/abbc")).toMatchObject({
    rule: { line: 2 },
  })
  expect(decide("Disallow: /**.php*", "/index.php?x")).toMatchObject({
    rule: { line: 2 },
  })
})
it("normalizes UTF-8 and unreserved escapes without decoding reserved separators", () => {
  expect(decide("Disallow: /猫 %7e", "/%e7%8c%ab%20~")).toMatchObject({
    rule: { line: 2 },
  })
  expect(decide("Disallow: /a/b", "/a%2fb")).toMatchObject({ rule: undefined })

  expect(decide("Disallow: /", "/robots.txt")).toMatchObject({
    rule: undefined,
    reason: "robots",
  })
})
it("matches literal operators without turning them into wildcards or anchors", () => {
  for (const path of ["/path/file-with-a-*.html", "/path/file-with-a-%2A.html"])
    expect(
      decide("Disallow: /path/file-with-a-%2a.html", path).rule?.line
    ).toBe(2)
  expect(decide("Disallow: /path/foo-%24", "/path/foo-$").rule?.line).toBe(2)
  expect(decide("Disallow: /x%2a$", "/xyz").rule).toBeUndefined()
  expect(decide("Disallow: /foo-%24", "/foo-").rule).toBeUndefined()
})
it("preserves an empty query when checking end anchors", () => {
  expect(decide("Disallow: /page$", "/page?").rule).toBeUndefined()
  expect(
    decide("Disallow: /page?", "https://example.org/page?#fragment")
  ).toMatchObject({ path: "/page?", rule: { line: 2 } })
})
it("diagnoses malformed lines and skips empty disallows", () => {
  expect(
    decide("Disallow:\nBad line\n: test\nAllow: invalid", "/")
  ).toMatchObject({ rule: undefined, ignored: 3 })
  expect(
    check(
      "Disallow: /\nUser-agent: x y\nUser-agent: *\nDisallow: /shop",
      "/shop"
    )
  ).toMatchObject({ ignored: 1, rule: { line: 4 } })
  expect(decide("Allow: relative", "/")).toMatchObject({ ignored: 2 })
  expect(check("User-agent: bad bot\nDisallow: /", "/")).toEqual({
    error: "invalidSource",
  })
  expect(check("User-agent: *", "/", "bad bot")).toEqual({
    error: "invalidAgent",
  })
  expect(decide("", "")).toEqual({ error: "empty" })
  expect(check(" ", "/")).toEqual({ error: "empty" })
  expect(check("猫".repeat(maxBytes / 2), "/")).toEqual({ error: "large" })
  for (const input of [
    "relative",
    "https://",
    "ftp://host/",
    "http://user:secret@host/",
  ])
    expect(decide("", input)).toEqual({ error: "invalidUrl" })
})
it("keeps the first line among identical rules of the same priority", () => {
  expect(decide("Disallow: /shop/\nDisallow: /shop/", "/shop/a")).toMatchObject(
    { rule: { line: 2 } }
  )
})

it("compares equivalent literal spellings at the same priority", () => {
  for (const allow of ["/x$a", "/x$ab"]) {
    const lines = ["Disallow: /x%24a", "Allow: " + allow]
    for (const rules of [lines, lines.slice().reverse()])
      expect(decide(rules.join("\n"), "/x$ab").rule?.allow).toBe(true)
  }
})
