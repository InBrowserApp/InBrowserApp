/* @vitest-environment jsdom */
import { describe, expect, it } from "vitest"
import { compareSitemaps, parseSitemap } from "./sitemap"

function document(text: string) {
  const result = parseSitemap(text)
  if ("error" in result) throw new Error(result.error)
  return result.sitemap
}

const wrapped = (paths: string[]) =>
  `<urlset>${paths.map((path) => `<url><loc>https://a.example${path}</loc></url>`).join("")}</urlset>`

describe("Sitemap XML comparison", () => {
  it("reads only page locations, decodes entities and counts occurrences", () => {
    const result = document(`<?xml version="1.0"?>
      <s:urlset xmlns:s="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
        <s:url><s:loc> https://a.example/search?a=1&amp;b=2 </s:loc><image:image><image:loc>https://a.example/image.png</image:loc></image:image><s:lastmod>2026-12-03</s:lastmod></s:url>
        <s:url><image:loc>https://a.example/ignore.png</image:loc><s:loc>https://a.example/search?a=1&amp;b=2</s:loc></s:url>
        <image:url><image:loc>https://a.example/ignore</image:loc></image:url>
      </s:urlset>`)
    expect(result).toEqual({
      type: "pages",
      urls: new Map([["https://a.example/search?a=1&b=2", 2]]),
    })
  })

  it("reads index entries and rejects mixed comparisons", () => {
    const index = document(
      "<sitemapindex><sitemap><loc>https://a.example/pages.xml</loc></sitemap></sitemapindex>"
    )
    expect(index).toEqual({
      type: "indexes",
      urls: new Map([["https://a.example/pages.xml", 1]]),
    })
    expect(compareSitemaps(index, document(wrapped([])))).toBeUndefined()
  })

  it("distinguishes malformed XML, other XML and missing or ambiguous locations", () => {
    expect(parseSitemap("<urlset><url></urlset>")).toEqual({
      error: "invalidXml",
    })
    expect(parseSitemap("<html/>")).toEqual({ error: "invalidSitemap" })
    expect(parseSitemap('<urlset xmlns="urn:other"/>')).toEqual({
      error: "invalidSitemap",
    })
    for (const entry of [
      "<url/>",
      "<url><loc> </loc></url>",
      "<url><loc>x</loc><loc>y</loc></url>",
    ]) {
      expect(parseSitemap(`<urlset>${entry}</urlset>`)).toEqual({
        error: "invalidLocation",
      })
    }
  })

  it("rejects unexpected sitemap entries and locations that are not plain single-line text", () => {
    expect(
      parseSitemap(
        '<s:urlset xmlns:s="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://a.example/</loc></url></s:urlset>'
      )
    ).toEqual({ error: "invalidSitemap" })
    expect(
      parseSitemap(
        "<urlset><sitemap><loc>https://a.example/child.xml</loc></sitemap></urlset>"
      )
    ).toEqual({ error: "invalidSitemap" })
    expect(parseSitemap(wrapped(["/<child/>"]))).toEqual({
      error: "invalidLocation",
    })
    expect(parseSitemap(wrapped(["/one\n/two"]))).toEqual({
      error: "invalidLocation",
    })
  })

  it("rejects Chromium parser errors embedded in a partially parsed root", () => {
    expect(
      parseSitemap(
        '<urlset><url><loc>https://a.example/partial</loc></url><parsererror xmlns="http://www.w3.org/1999/xhtml">Malformed</parsererror></urlset>'
      )
    ).toEqual({ error: "invalidXml" })
  })

  it("compares exact locations with independent duplicate counts", () => {
    const before = document(
      wrapped(["/twice", "/twice", "/gone", "/slash", "/same"])
    )
    const after = document(
      wrapped(["/twice", "/slash/", "/new", "/new", "/same"])
    )
    expect(compareSitemaps(before, after)).toEqual({
      type: "pages",
      groups: {
        added: [
          { url: "https://a.example/slash/", before: 0, after: 1 },
          { url: "https://a.example/new", before: 0, after: 2 },
        ],
        removed: [
          { url: "https://a.example/gone", before: 1, after: 0 },
          { url: "https://a.example/slash", before: 1, after: 0 },
        ],
        duplicate: [
          { url: "https://a.example/twice", before: 2, after: 1 },
          { url: "https://a.example/new", before: 0, after: 2 },
        ],
        shared: [
          { url: "https://a.example/twice", before: 2, after: 1 },
          { url: "https://a.example/same", before: 1, after: 1 },
        ],
      },
    })
  })
})
