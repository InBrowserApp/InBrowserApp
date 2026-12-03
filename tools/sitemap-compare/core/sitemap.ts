const sitemapNamespace = "http://www.sitemaps.org/schemas/sitemap/0.9"

type Sitemap = { type: "pages" | "indexes"; urls: Map<string, number> }
type SitemapError = "invalidXml" | "invalidSitemap" | "invalidLocation"
export type SitemapResult = { sitemap: Sitemap } | { error: SitemapError }

export function parseSitemap(text: string): SitemapResult {
  const xml = new DOMParser().parseFromString(text, "application/xml")
  const root = xml.documentElement
  const name = root?.localName
  if (!root || name === "parsererror") return { error: "invalidXml" }
  if (
    (name !== "urlset" && name !== "sitemapindex") ||
    (root.namespaceURI !== null && root.namespaceURI !== sitemapNamespace)
  ) {
    return { error: "invalidSitemap" }
  }

  const isIndex = name === "sitemapindex"
  const urls = new Map<string, number>()
  const entryName = isIndex ? "sitemap" : "url"
  for (const entry of root.children) {
    if (
      entry.localName !== entryName ||
      entry.namespaceURI !== root.namespaceURI
    )
      continue
    const locations = Array.from(entry.children).filter(
      (child) =>
        child.localName === "loc" && child.namespaceURI === root.namespaceURI
    )
    const location = locations[0]?.textContent?.trim()
    if (locations.length !== 1 || !location) return { error: "invalidLocation" }
    urls.set(location, (urls.get(location) ?? 0) + 1)
  }
  return { sitemap: { type: isIndex ? "indexes" : "pages", urls } }
}

export type SitemapRow = Readonly<{
  url: string
  before: number
  after: number
}>
export const groupNames = ["added", "removed", "duplicate", "shared"] as const
export type SitemapGroup = (typeof groupNames)[number]
export type Comparison = {
  type: Sitemap["type"]
  groups: Record<SitemapGroup, SitemapRow[]>
}

export function compareSitemaps(
  before: Sitemap,
  after: Sitemap
): Comparison | undefined {
  if (before.type !== after.type) return undefined
  const groups: Comparison["groups"] = {
    added: [],
    removed: [],
    duplicate: [],
    shared: [],
  }
  for (const url of new Set([...before.urls.keys(), ...after.urls.keys()])) {
    const row = {
      url,
      before: before.urls.get(url) ?? 0,
      after: after.urls.get(url) ?? 0,
    }
    if (row.before === 0) groups.added.push(row)
    else if (row.after === 0) groups.removed.push(row)
    else groups.shared.push(row)
    if (row.before > 1 || row.after > 1) groups.duplicate.push(row)
  }
  return { type: before.type, groups }
}
