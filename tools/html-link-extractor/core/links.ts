import {
  defaultTreeAdapter as tree,
  parse,
  html,
  type DefaultTreeAdapterTypes as Nodes,
} from "parse5"

export type Request = { source: string; page: string }
export type Link = { destination: string; label: string; rel: string }
export type Result = { links: Link[] } | { error: "error" }

function attr(el: Nodes.Element, key: string) {
  return el.attrs.find((a) => a.name === key)?.value
}

function* descendants(root: Nodes.ParentNode) {
  const stack = [...root.childNodes].reverse()
  while (stack.length) {
    const node = stack.pop()!
    if (tree.isElementNode(node)) {
      if (["script", "style", "template", "noscript"].includes(node.tagName))
        continue
      for (let i = node.childNodes.length - 1; i >= 0; i--)
        stack.push(node.childNodes[i]!)
    }
    yield node
  }
}
function label(el: Nodes.Element) {
  const text: string[] = []
  if (el.tagName === "area") text.push(attr(el, "alt") ?? "")
  for (const node of descendants(el)) {
    if (tree.isTextNode(node)) text.push(node.value)
    else if (tree.isElementNode(node)) {
      if (node.tagName === "img") text.push(attr(node, "alt") ?? "")
      if (node.tagName === "br") text.push(" ")
    }
  }
  return (text.join("").trim() || attr(el, "aria-label") || "")
    .replace(/\s+/g, " ")
    .trim()
}
function webBase(value: string, page?: string) {
  try {
    const url = new URL(value, page)
    if (url.protocol === "https:" || url.protocol === "http:") return url.href
  } catch {
    /* Keep the original page URL when the base is malformed. */
  }
  return page
}
export function extract({ source, page }: Request): Result {
  const doc = parse(source)
  const original = page.trim() || undefined
  const anchors: Nodes.Element[] = []
  let baseHref: string | undefined
  for (const node of descendants(doc)) {
    if (!tree.isElementNode(node) || node.namespaceURI !== html.NS.HTML)
      continue
    if (node.tagName === "base") baseHref ??= attr(node, "href")
    if (node.tagName === "a" || node.tagName === "area") anchors.push(node)
  }
  const base = baseHref === undefined ? original : webBase(baseHref, original)
  const links: Link[] = []
  // A long base URL can expand a small document into a very large export.
  let remaining = 8 * 1024 * 1024
  for (const el of anchors) {
    const href = attr(el, "href")
      ?.trim()
      .replace(/[\t\r\n]/g, "")
    if (!href) continue
    let destination = href
    try {
      // Validate schemes with the URL parser even for unresolved relative links.
      const url = new URL(href, base ?? "https://example.org/")
      if (!["http:", "https:", "mailto:", "tel:"].includes(url.protocol))
        continue
      if (base) destination = url.href
    } catch {
      continue
    }
    remaining -= destination.length
    if (remaining < 0) return { error: "error" }
    links.push({
      destination,
      label: label(el),
      rel: attr(el, "rel")?.trim() ?? "",
    })
  }
  return { links }
}
