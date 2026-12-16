import { expect, test } from "vitest"
import { emailKey, extractEmails } from "./extract"

test("handles common recipient lists, punctuation and ASCII IDNs", () => {
  expect(
    extractEmails(
      "To: <ana+work@news.example.org>, 'o'connor@example.com'; (a_b@xn--bcher-kva.de).\n联系：user@site.xn--p1ai。"
    )
  ).toEqual([
    "ana+work@news.example.org",
    "o'connor@example.com",
    "a_b@xn--bcher-kva.de",
    "user@site.xn--p1ai",
  ])
  expect(extractEmails("support!team@example.org a/b@example.net")).toEqual([
    "support!team@example.org",
    "a/b@example.net",
  ])
  expect(extractEmails("mailto:help@example.com?subject=Hi")).toEqual([
    "help@example.com",
  ])
})
test("never returns fragments of malformed, oversized or internationalized addresses", () => {
  const long = "x".repeat(64)
  expect(
    extractEmails(
      [
        ".a@b.com",
        "a..b@c.net",
        "a.@c.org",
        "a@@b.com",
        "a@b@c.com",
        "a@-bad.net",
        "a@bad-.net",
        "a@a..net",
        "a@local",
        "a@domain.c",
        "x@127.0.0.1",
        "a@b.com_bad",
        "élise@example.com",
        "x@foo.café",
        "x" + long + "@a.org",
        "a@" + long + ".com",
        long + "@" + ("z".repeat(63) + ".").repeat(3) + "com",
        "a@" + ".".repeat(100000) + "x.com",
      ].join(" ")
    )
  ).toEqual([])
  expect(extractEmails(long + "@a.org")).toEqual([long + "@a.org"])
})
test("folds only domain case", () => {
  expect(emailKey("Ana+Tag@Example.COM")).toBe("Ana+Tag@example.com")
})
test("rejects suffixes after apostrophes within unsupported local parts", () => {
  expect(
    extractEmails(
      [
        "O’Connor@example.org",
        "josé.o'connor@example.com",
        "x".repeat(64) + "'bob@example.org",
      ].join(" ")
    )
  ).toEqual([])
  expect(extractEmails("'o'connor@example.org' ‘a@b.com’")).toEqual([
    "o'connor@example.org",
    "a@b.com",
  ])
})
test("recognizes Markdown emphasis and adjacent table addresses", () => {
  expect(
    extractEmails("**ana@example.com**\n|Name|ana@example.org|sam@example.org|")
  ).toEqual(["ana@example.com", "ana@example.org", "sam@example.org"])
  expect(extractEmails("ana@example.org|sam@example.org")).toEqual([
    "ana@example.org",
    "sam@example.org",
  ])
  expect(extractEmails("one*two@example.com abc|def@example.com")).toEqual([
    "one*two@example.com",
    "abc|def@example.com",
  ])
})
