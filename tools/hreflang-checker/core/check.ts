import { iso31661Alpha2ToAlpha3 } from "iso-3166"
import ISO6391 from "iso-639-1"

import { absoluteUrl, readHtml, readSitemap } from "./source"

export type InputFormat = "html" | "sitemap"
type RowIssue =
  | "languageError"
  | "urlError"
  | "duplicateLanguage"
  | "returnMissing"
type PageIssue = "pageUrlError" | "selfMissing"
type LinkReport = {
  language: string
  href: string
  issues: RowIssue[]
  returnUnchecked: boolean
}
type PageReport = {
  location: string
  links: LinkReport[]
  issues: PageIssue[]
  selfUnchecked: boolean
}
export type Report = {
  status: "ok"
  pages: PageReport[]
  links: number
  issues: number
}
export type Analysis = Report | { status: "empty" | "noLinks" | "sitemapError" }

const scriptNames = new Intl.DisplayNames("en", {
  type: "script",
  fallback: "none",
})

function languageCode(value: string) {
  const code = value.trim().toLowerCase()
  if (code === "x-default") return code
  const match = /^([a-z]{2})(?:-([a-z]{4}))?(?:-([a-z]{2}))?$/.exec(code)
  if (!match) return undefined

  const [, language, script, region] = match
  if (!ISO6391.validate(language!)) return undefined
  if (
    script &&
    !scriptNames.of(script.charAt(0).toUpperCase() + script.slice(1))
  )
    return undefined
  if (region && !Object.hasOwn(iso31661Alpha2ToAlpha3, region.toUpperCase()))
    return undefined
  return code
}

export function checkMarkup(
  source: string,
  format: InputFormat,
  pageUrl = ""
): Analysis {
  if (!source.trim()) return { status: "empty" }
  const extracted =
    format === "html" ? [readHtml(source, pageUrl)] : readSitemap(source)
  if (!extracted) return { status: "sitemapError" }

  const pages = extracted.map(({ location, links }) => ({
    location: location.trim(),
    url: absoluteUrl(location),
    links: links.map(({ language, href }) => ({
      language: language.trim(),
      href: href.trim(),
      code: languageCode(language),
      url: absoluteUrl(href),
    })),
  }))
  const knownPages = new Map<string, Set<string>>()
  for (const page of pages) {
    if (!page.url) continue
    const alternates = knownPages.get(page.url) ?? new Set<string>()
    for (const link of page.links) {
      if (link.code && link.url) alternates.add(link.url)
    }
    knownPages.set(page.url, alternates)
  }

  const reports = pages
    .filter(({ links }) => links.length > 0)
    .map((page): PageReport => {
      const issues: PageIssue[] = []
      const seen = new Set<string>()
      const links = page.links.map((link): LinkReport => {
        const found: RowIssue[] = []
        if (!link.code) {
          found.push("languageError")
        } else if (seen.has(link.code)) {
          found.push("duplicateLanguage")
        } else {
          seen.add(link.code)
        }
        if (!link.url) found.push("urlError")

        let returnUnchecked = false
        if (link.code && link.url && link.url !== page.url) {
          const target = knownPages.get(link.url)
          if (!target || !page.url) {
            returnUnchecked = true
          } else if (!target.has(page.url)) {
            found.push("returnMissing")
          }
        }
        return {
          language: link.language,
          href: link.href,
          issues: found,
          returnUnchecked,
        }
      })
      if (page.url) {
        if (!page.links.some(({ code, url }) => code && url === page.url))
          issues.push("selfMissing")
      } else if (page.location || format === "sitemap") {
        issues.push("pageUrlError")
      }
      return {
        location: page.location,
        links,
        issues,
        selfUnchecked: !page.url && issues.length === 0,
      }
    })
  if (reports.length === 0) return { status: "noLinks" }
  return {
    status: "ok",
    pages: reports,
    links: reports.reduce((total, page) => total + page.links.length, 0),
    issues: reports.reduce(
      (total, page) =>
        total +
        page.issues.length +
        page.links.reduce((sum, link) => sum + link.issues.length, 0),
      0
    ),
  }
}
