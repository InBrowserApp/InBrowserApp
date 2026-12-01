import { defaultTreeAdapter, parse } from "parse5"
import { SaxesParser } from "saxes"

type Annotation = { language: string; href: string }
type SourcePage = { location: string; links: Annotation[] }

const sitemapNamespace = "http://www.sitemaps.org/schemas/sitemap/0.9"
const htmlNamespace = "http://www.w3.org/1999/xhtml"

function hasRel(value: string | undefined, name: string) {
  return (
    value
      ?.toLowerCase()
      .split(/[\t\n\f\r ]+/)
      .includes(name) ?? false
  )
}

function addAlternate(
  links: Annotation[],
  { rel, hreflang, href }: { rel?: string; hreflang?: string; href?: string }
) {
  if (hreflang !== undefined && hasRel(rel, "alternate"))
    links.push({ language: hreflang, href: href ?? "" })
}

export function absoluteUrl(value: string) {
  const text = value.trim()
  if (!/^https?:\/\//i.test(text)) return undefined
  try {
    return new URL(text).href
  } catch {
    return undefined
  }
}

export function readHtml(source: string, pageUrl: string): SourcePage {
  const document = parse(source)
  const html = document.childNodes.find(defaultTreeAdapter.isElementNode)!
  const head = html.childNodes
    .filter(defaultTreeAdapter.isElementNode)
    .find((node) => node.tagName === "head")!
  const links: Annotation[] = []
  const canonicals = new Set<string>()
  for (const node of head.childNodes) {
    if (!defaultTreeAdapter.isElementNode(node) || node.tagName !== "link")
      continue
    const attributes = Object.fromEntries(
      node.attrs.map(({ name, value }) => [name, value])
    )
    const { href, rel } = attributes
    if (
      hasRel(rel, "canonical") &&
      !["hreflang", "lang", "media", "type"].some((key) => key in attributes)
    ) {
      const url = absoluteUrl(href ?? "")
      if (url) canonicals.add(url)
    }
    addAlternate(links, attributes)
  }
  const canonical = canonicals.size === 1 ? [...canonicals][0]! : ""
  return { location: pageUrl.trim() || canonical, links }
}

export function readSitemap(source: string): SourcePage[] | undefined {
  const parser = new SaxesParser({ xmlns: true })
  const pages: SourcePage[] = []
  let current: { location?: string | null; links: Annotation[] } | undefined
  let depth = 0
  let rootIsSitemap = false
  let readingLocation = false

  parser.on("opentag", (tag) => {
    depth++
    if (depth === 1) {
      rootIsSitemap = tag.local === "urlset" && tag.uri === sitemapNamespace
    }
    if (
      depth === 2 &&
      rootIsSitemap &&
      tag.local === "url" &&
      tag.uri === sitemapNamespace
    ) {
      current = { links: [] }
    }
    if (!current) return
    if (readingLocation && depth > 3) current.location = null
    if (depth !== 3) return

    if (tag.local === "loc" && tag.uri === sitemapNamespace) {
      readingLocation = true
      current.location = current.location === undefined ? "" : null
    }
    if (tag.local === "link" && tag.uri === htmlNamespace) {
      addAlternate(current.links, {
        rel: tag.attributes.rel?.value,
        hreflang: tag.attributes.hreflang?.value,
        href: tag.attributes.href?.value,
      })
    }
  })
  function addLocationText(value: string) {
    if (readingLocation && typeof current?.location === "string")
      current.location += value
  }
  parser.on("text", addLocationText)
  parser.on("cdata", addLocationText)
  parser.on("closetag", () => {
    if (depth === 3) readingLocation = false
    if (depth === 2 && current) {
      pages.push({ location: current.location ?? "", links: current.links })
      current = undefined
    }
    depth--
  })

  try {
    parser.write(source).close()
    return rootIsSitemap ? pages : undefined
  } catch {
    return undefined
  }
}
