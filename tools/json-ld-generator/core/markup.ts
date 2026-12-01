export type Template = "organization" | "article" | "breadcrumb"
export const articleKinds = ["Article", "BlogPosting", "NewsArticle"] as const
export const authorKinds = ["Person", "Organization"] as const

export type Organization = {
  organizationName: string
  websiteUrl: string
  logoUrl: string
  profiles: string
}
export type Article = {
  articleKind: (typeof articleKinds)[number]
  headline: string
  pageUrl: string
  imageUrl: string
  authorKind: (typeof authorKinds)[number]
  authorName: string
  authorUrl: string
  published: string
  modified: string
}
export type Crumb = { name: string; url: string }

export type Draft =
  | { template: "organization"; fields: Organization }
  | { template: "article"; fields: Article }
  | { template: "breadcrumb"; fields: Crumb[] }

type Result =
  | { status: "ok"; json: string; html: string }
  | {
      status: "empty" | "urlError" | "datesError" | "authorError" | "crumbError"
    }

export function webUrl(text: string): string | null | undefined {
  const trimmed = text.trim()
  if (!trimmed) return undefined
  if (!/^https?:\/\//i.test(trimmed)) return null
  try {
    return new URL(trimmed).href
  } catch {
    return null
  }
}

export function profileUrls(text: string) {
  return text
    .split(/\r\n|\n|\r/)
    .map(webUrl)
    .filter((url) => url !== undefined)
}

function output(type: string, properties: Record<string, unknown>): Result {
  const json = JSON.stringify(
    {
      "@context": "https://schema.org",
      "@type": type,
      ...properties,
    },
    null,
    2
  )
  const html = `<script type="application/ld+json">\n${json.replaceAll("<", "\\u003c")}\n</script>`
  return { status: "ok", json, html }
}

function organizationMarkup(fields: Organization): Result {
  const name = fields.organizationName.trim()
  if (!name) return { status: "empty" }
  const url = webUrl(fields.websiteUrl)
  const logo = webUrl(fields.logoUrl)
  const profiles = profileUrls(fields.profiles)
  if (url === null || logo === null || profiles.includes(null))
    return { status: "urlError" }
  return output("Organization", {
    name,
    url,
    logo,
    sameAs: profiles.length ? profiles : undefined,
  })
}

function articleMarkup(fields: Article): Result {
  const headline = fields.headline.trim()
  if (!headline) return { status: "empty" }
  const pageUrl = webUrl(fields.pageUrl)
  const image = webUrl(fields.imageUrl)
  const authorUrl = webUrl(fields.authorUrl)
  if (pageUrl === null || image === null || authorUrl === null)
    return { status: "urlError" }

  const authorName = fields.authorName.trim()
  if (authorUrl && !authorName) return { status: "authorError" }
  const datePublished = fields.published || undefined
  const dateModified = fields.modified || undefined
  if (
    datePublished &&
    dateModified &&
    Number(dateModified.replaceAll("-", "")) <
      Number(datePublished.replaceAll("-", ""))
  )
    return { status: "datesError" }
  return output(fields.articleKind, {
    headline,
    mainEntityOfPage: pageUrl
      ? { "@type": "WebPage", "@id": pageUrl }
      : undefined,
    image,
    author: authorName
      ? { "@type": fields.authorKind, name: authorName, url: authorUrl }
      : undefined,
    datePublished,
    dateModified,
  })
}

function breadcrumbMarkup(fields: Crumb[]): Result {
  const items = fields.map(({ name, url }, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: name.trim(),
    item: webUrl(url),
  }))
  if (items.every(({ name, item }) => !name && item === undefined))
    return { status: "empty" }
  if (
    items.length < 2 ||
    items.some(
      ({ name, item }, index) =>
        !name || (index < items.length - 1 && item === undefined)
    )
  )
    return { status: "crumbError" }
  if (items.some(({ item }) => item === null)) return { status: "urlError" }
  return output("BreadcrumbList", { itemListElement: items })
}

export function generateMarkup(draft: Draft): Result {
  switch (draft.template) {
    case "organization":
      return organizationMarkup(draft.fields)
    case "article":
      return articleMarkup(draft.fields)
    case "breadcrumb":
      return breadcrumbMarkup(draft.fields)
  }
}
