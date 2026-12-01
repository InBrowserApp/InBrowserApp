import { describe, expect, it } from "vitest"

import { checkMarkup } from "./check"
import { absoluteUrl, readHtml, readSitemap } from "./source"
import { samples } from "../samples"

const en = "https://example.com/en/"
const fr = "https://example.com/fr/"
const de = "https://example.com/de/"
const xmlns =
  'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:h="http://www.w3.org/1999/xhtml"'
const xml = (body: string) => `<urlset ${xmlns}>${body}</urlset>`
const entry = (location: string, links: string) =>
  `<url><loc>${location}</loc>${links}</url>`
const xmlLink = (language: string, href: string) =>
  `<h:link rel="alternate" hreflang="${language}" href="${href}"/>`
const link = (language: string, href: string) =>
  `<link rel="alternate" hreflang="${language}" href="${href}">`

function report(source: string, format: "html" | "sitemap", pageUrl?: string) {
  const result = checkMarkup(source, format, pageUrl)
  if (result.status !== "ok") throw new Error(result.status)
  return result
}

describe("source markup", () => {
  it("reads the head's alternate links and absolute canonical URL", () => {
    const source = `<!doctype html><html><head>
      <meta charset="utf-8"><!-- ignored -->
      <link rel="stylesheet" href="style.css">
      <link rel="canonical" href="/relative">
      <link rel="canonical" href="${en}">
      <link rel=" Alternate other " hreflang="en" href="${en}">
      <link hreflang="de" href="${de}">
      <link rel="alternate" href="/feed.xml">
      <link rel="alternate" hreflang="fr">
    </head><body>${link("es", "https://example.com/es/")}</body></html>`
    expect(readHtml(source, "")).toEqual({
      location: en,
      links: [
        { language: "en", href: en },
        { language: "fr", href: "" },
      ],
    })
    expect(readHtml(source, ` ${fr} `).location).toBe(fr)
    expect(readHtml('<link rel="canonical">', "")).toEqual({
      location: "",
      links: [],
    })
  })

  it("uses only a unique canonical URL and tokenizes rel with HTML whitespace", () => {
    const canonical = (href: string) => `<link rel="canonical" href="${href}">`
    const source =
      canonical(en) +
      canonical(en) +
      `<link rel="canonical" media="print" href="${fr}"><link rel="alternate&nbsp;other" hreflang="en" href="${en}">`
    expect(readHtml(source, "")).toEqual({ location: en, links: [] })
    expect(readHtml(source + canonical(fr), "")).toEqual({
      location: "",
      links: [],
    })
    expect(readHtml(source + canonical(fr), de).location).toBe(de)
  })

  it("reads namespace aliases, character data, and ignores other XML elements", () => {
    const source = xml(`
      <extension:thing xmlns:extension="urn:example"/>
      <outer:url xmlns:outer="urn:outer"><loc>ignored</loc></outer:url>
      <url xmlns:other="urn:other">
        <other:loc>ignored</other:loc>
        <loc><![CDATA[https://example.com/a]]>?x=1&amp;y=2</loc>
        <other:link rel="alternate" hreflang="fr" href="${fr}"/>
        <h:link rel="alternate" href="/ignored-feed"/>
        <h:link rel="stylesheet" hreflang="it" href="ignored"/>
        <h:link hreflang="nl" href="ignored"/>
        <h:link rel="alternate" hreflang="en"/>
        ${xmlLink("fr", fr)}
      </url>`)
    expect(readSitemap(source)).toEqual([
      {
        location: "https://example.com/a?x=1&y=2",
        links: [
          { language: "en", href: "" },
          { language: "fr", href: fr },
        ],
      },
    ])
  })

  it("leaves malformed sitemap locations unavailable without inventing a URL", () => {
    for (const loc of [
      `<loc>${en}</loc><loc>${fr}</loc>`,
      "<loc>https://example.com/<b>en</b>/</loc>",
    ]) {
      const source = xml(`<url>${loc}${xmlLink("en", en)}</url>`)
      expect(readSitemap(source)?.[0]?.location).toBe("")
      expect(report(source, "sitemap").pages[0]?.issues).toEqual([
        "pageUrlError",
      ])
    }
  })

  it("reports malformed or unsupported sitemap roots", () => {
    expect(readSitemap("<urlset><url/></urlset>")).toBeUndefined()
    expect(
      readSitemap(
        '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"/>'
      )
    ).toBeUndefined()
    expect(readSitemap(xml("<url>"))).toBeUndefined()
    expect(readSitemap(xml(""))).toEqual([])
    expect(checkMarkup("<not-a-sitemap/>", "sitemap")).toEqual({
      status: "sitemapError",
    })
  })

  it("recognizes absolute web URLs and normalizes their standard representation", () => {
    expect(absoluteUrl(" HTTP://EXAMPLE.COM:80/en ")).toBe(
      "http://example.com/en"
    )
    for (const invalid of [
      "https://",
      "",
      "/en",
      "//example.com/",
      "ftp://example.com",
    ]) {
      expect(absoluteUrl(invalid)).toBeUndefined()
    }
  })
})

describe("annotation checks", () => {
  it("distinguishes a blank source from one with no hreflang links", () => {
    expect(checkMarkup(" \n", "html")).toEqual({ status: "empty" })
    expect(checkMarkup("<style>.a {color:red}</style>", "html")).toEqual({
      status: "noLinks",
    })
    expect(checkMarkup(xml(entry(en, "")), "sitemap")).toEqual({
      status: "noLinks",
    })
  })

  it("accepts ISO locale codes, scripts and case-insensitive x-default", () => {
    const source = [
      "en",
      "en-gb",
      "zh-Hans",
      "zh-Hant-TW",
      "X-Default",
      "sr-Latn-RS",
    ]
      .map((language) => link(language, en))
      .join("")
    const result = report(source, "html", en)
    expect(result.issues).toBe(0)
    expect(result.links).toBe(6)
    expect(
      result.pages[0]?.links.every(({ returnUnchecked }) => !returnUnchecked)
    ).toBe(true)
  })

  it("reports unsupported codes, duplicate languages, and invalid URLs", () => {
    const source =
      link("EN-GB", en) +
      link("en-gb", "/other") +
      ["en_US", "zz", "es-419", "en-UK", "en-ZZ", "en-Qqqq", ""]
        .map((language) => link(language, fr))
        .join("")
    const result = report(source, "html", en)
    expect(result.issues).toBe(9)
    expect(result.pages[0]?.links[1]?.issues).toEqual([
      "duplicateLanguage",
      "urlError",
    ])
    expect(result.pages[0]?.links.slice(2).map(({ issues }) => issues)).toEqual(
      Array.from({ length: 7 }, () => ["languageError"])
    )
  })

  it("checks self-reference when the page URL is known", () => {
    expect(report(link("fr", fr), "html", en).pages[0]?.issues).toEqual([
      "selfMissing",
    ])
    expect(report(samples.html, "html").pages[0]?.issues).toEqual([])
    const unknown = report(link("fr", fr), "html").pages[0]
    expect(unknown?.issues).toEqual([])
    expect(unknown?.selfUnchecked).toBe(true)
    expect(unknown?.links[0]?.returnUnchecked).toBe(true)
  })

  it("reports a bad supplied page URL or a sitemap URL with no location", () => {
    expect(
      report(link("fr", fr), "html", "/relative").pages[0]?.issues
    ).toEqual(["pageUrlError"])
    const noLoc = `<url>${xmlLink("en", en)}</url>`
    expect(report(xml(noLoc), "sitemap").pages[0]?.issues).toEqual([
      "pageUrlError",
    ])
  })

  it("compares return links only where both sitemap pages are supplied", () => {
    const incomplete = report(samples.sitemap, "sitemap")
    expect(incomplete.issues).toBe(1)
    expect(incomplete.pages[0]?.links[1]).toEqual({
      language: "fr",
      href: fr,
      issues: ["returnMissing"],
      returnUnchecked: false,
    })

    const verified = report(
      xml(
        entry(en, xmlLink("en", en) + xmlLink("fr", fr) + xmlLink("de", de)) +
          entry(fr, xmlLink("fr", fr)) +
          entry(fr, xmlLink("en", en))
      ),
      "sitemap"
    )
    expect(verified.pages[0]?.links[1]).toEqual({
      language: "fr",
      href: fr,
      issues: [],
      returnUnchecked: false,
    })
    expect(verified.pages[0]?.links[2]).toEqual({
      language: "de",
      href: de,
      issues: [],
      returnUnchecked: true,
    })
  })

  it("knows a supplied alternate page even when it has no hreflang annotations", () => {
    const result = report(
      xml(entry(en, xmlLink("en", en) + xmlLink("fr", fr)) + entry(fr, "")),
      "sitemap"
    )
    expect(result.pages).toHaveLength(1)
    expect(result.pages[0]?.links[1]?.issues).toEqual(["returnMissing"])
  })
})
