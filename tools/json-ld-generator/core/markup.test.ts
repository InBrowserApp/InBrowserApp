import { describe, expect, it } from "vitest"

import {
  emptyArticle,
  emptyCrumbs,
  emptyOrganization,
  sampleArticle,
  sampleCrumbs,
  sampleOrganization,
} from "../samples"
import { generateMarkup, profileUrls, webUrl } from "./markup"

import type { Article, Crumb, Draft, Organization } from "./markup"

function org(patch: Partial<Organization> = {}) {
  return generateMarkup({
    template: "organization",
    fields: { ...emptyOrganization, ...patch },
  })
}
function article(patch: Partial<Article> = {}) {
  return generateMarkup({
    template: "article",
    fields: { ...emptyArticle, ...patch },
  })
}
function crumbs(fields: Crumb[]) {
  return generateMarkup({ template: "breadcrumb", fields })
}
function json(draft: Draft) {
  const result = generateMarkup(draft)
  if (result.status !== "ok") throw new Error(result.status)
  return JSON.parse(result.json)
}

describe("structured data URLs", () => {
  it("distinguishes optional, malformed, and absolute HTTP(S) URLs", () => {
    expect(webUrl("  ")).toBeUndefined()
    expect(webUrl("/relative")).toBeNull()
    expect(webUrl("javascript:0")).toBeNull()
    expect(webUrl("https://")).toBeNull()
    expect(webUrl(" http://example.com/a ")).toBe("http://example.com/a")
    expect(profileUrls("https://a.example\r\n\rhttp://b.example\n")).toEqual([
      "https://a.example/",
      "http://b.example/",
    ])
  })
})

describe("Organization markup", () => {
  it("uses the name and omits blank optional properties", () => {
    expect(org().status).toBe("empty")
    expect(
      json({
        template: "organization",
        fields: { ...emptyOrganization, organizationName: "  示例机构 " },
      })
    ).toEqual({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "示例机构",
    })
  })

  it("uses optional website, logo, and public profiles in Schema.org fields", () => {
    expect(
      json({ template: "organization", fields: sampleOrganization })
    ).toEqual({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Example Studio",
      url: "https://example.com/",
      logo: "https://example.com/logo.png",
      sameAs: ["https://social.example/studio"],
    })
  })

  it("reports an invalid optional website, logo, or public profile", () => {
    for (const fields of [
      { websiteUrl: "/home" },
      { logoUrl: "https://" },
      { profiles: "https://valid.example\n/invalid" },
    ]) {
      expect(org({ organizationName: "Example", ...fields }).status).toBe(
        "urlError"
      )
    }
  })
})

describe("Article markup", () => {
  it("uses the headline with only the provided optional data", () => {
    expect(article().status).toBe("empty")
    expect(
      json({
        template: "article",
        fields: { ...emptyArticle, headline: "An article" },
      })
    ).toEqual({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "An article",
    })
  })

  it("supports article subtypes, authors, main pages, images, and dates", () => {
    expect(
      json({
        template: "article",
        fields: { ...sampleArticle, authorKind: "Organization" },
      })
    ).toEqual({
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "A guide to responsive layouts",
      mainEntityOfPage: { "@type": "WebPage", "@id": sampleArticle.pageUrl },
      image: sampleArticle.imageUrl,
      author: {
        "@type": "Organization",
        name: sampleArticle.authorName,
        url: sampleArticle.authorUrl,
      },
      datePublished: "2026-04-02",
      dateModified: "2026-04-18",
    })
    expect(
      json({
        template: "article",
        fields: {
          ...emptyArticle,
          headline: "News",
          articleKind: "NewsArticle",
          authorName: "Lee",
        },
      })
    ).toMatchObject({
      "@type": "NewsArticle",
      author: { "@type": "Person", name: "Lee" },
    })
  })

  it("reports invalid URLs and profile URLs without an author name", () => {
    for (const fields of [
      { pageUrl: "/article" },
      { imageUrl: "data:image/png,placeholder" },
      { authorUrl: "https://" },
    ]) {
      expect(article({ headline: "Article", ...fields }).status).toBe(
        "urlError"
      )
    }
    expect(
      article({
        headline: "Article",
        authorUrl: "https://example.com/authors/lee",
      }).status
    ).toBe("authorError")
  })

  it("keeps valid optional dates and rejects a modification before publication", () => {
    expect(article({ ...sampleArticle, modified: "2026-04-01" }).status).toBe(
      "datesError"
    )
    expect(
      article({ headline: "Article", published: "2026-04-02" }).status
    ).toBe("ok")
    expect(
      article({ headline: "Article", modified: "2026-04-02" }).status
    ).toBe("ok")
    expect(
      article({
        ...sampleArticle,
        published: "9999-12-31",
        modified: "10000-01-01",
      }).status
    ).toBe("ok")
    expect(
      article({ ...sampleArticle, modified: sampleArticle.published }).status
    ).toBe("ok")
  })
})

describe("BreadcrumbList markup", () => {
  it("omits only the final URL and numbers entries in navigation order", () => {
    expect(json({ template: "breadcrumb", fields: sampleCrumbs })).toEqual({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://example.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Guides",
          item: "https://example.com/guides",
        },
        { "@type": "ListItem", position: 3, name: "Responsive layouts" },
      ],
    })
    expect(
      crumbs([
        { name: "Home", url: "https://example.com/" },
        { name: "Here", url: "https://example.com/here" },
      ]).status
    ).toBe("ok")
  })

  it("handles empty, incomplete, and malformed breadcrumb entries", () => {
    expect(crumbs(emptyCrumbs).status).toBe("empty")
    expect(crumbs([{ name: "Home", url: "https://example.com/" }]).status).toBe(
      "crumbError"
    )
    expect(
      crumbs([
        { name: "Home", url: "" },
        { name: "Current", url: "" },
      ]).status
    ).toBe("crumbError")
    expect(
      crumbs([
        { name: "Home", url: "https://example.com/" },
        { name: "", url: "" },
      ]).status
    ).toBe("crumbError")
    expect(
      crumbs([
        { name: "Home", url: "https://example.com/" },
        { name: "Current", url: "/current" },
      ]).status
    ).toBe("urlError")
  })
})

it("round-trips literal script delimiters and escapes them only inside the HTML tag", () => {
  const name = 'A </sCrIpT><div data-probe="example"> & "quote"'
  const result = org({ organizationName: name })
  if (result.status !== "ok") throw new Error(result.status)
  expect(JSON.parse(result.json).name).toBe(name)
  expect(result.html.match(/<\/script>/gi)).toEqual(["</script>"])
  expect(result.html).toContain("\\u003c/sCrIpT>")
  expect(JSON.parse(result.html.split("\n").slice(1, -1).join("\n")).name).toBe(
    name
  )
})
