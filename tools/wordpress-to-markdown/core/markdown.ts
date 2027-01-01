import Turndown from "turndown/lib/turndown.browser.es.js"

const service = new Turndown({
  headingStyle: "atx",
  bulletListMarker: "-",
  codeBlockStyle: "fenced",
})
const escape = service.escape.bind(service)
service.escape = (text) => escape(text).replaceAll("<", "&lt;")

function body(html: string) {
  // Template contents stay inert, including during Turndown's deep clone.
  const template = document.createElement("template")
  template.innerHTML = html
  const root = template.content
  root
    .querySelectorAll("script,style,iframe,object,embed,template,noscript")
    .forEach((el) => el.remove())
  for (const el of root.querySelectorAll("a[href],img[src]")) {
    const attr = el.localName === "a" ? "href" : "src"
    const url = el.getAttribute(attr)!.replace(/[\s\p{Cc}]/gu, "")
    if (/^[a-z][a-z\d+.-]*:/i.test(url) && !/^(https?|mailto|tel):/i.test(url))
      el.removeAttribute(attr)
  }
  // Classic Editor saves blank lines without the paragraph tags WordPress adds on display.
  for (const node of Array.from(root.childNodes)) {
    if (node.nodeType !== 3 || !node.textContent?.trim()) continue
    const parts = node.textContent.split(/\n[ \t]*\n+/)
    if (parts.length > 1)
      node.replaceWith(
        ...parts.flatMap((part, i) =>
          i
            ? [
                root.ownerDocument.createElement("br"),
                root.ownerDocument.createElement("br"),
                part,
              ]
            : [part]
        )
      )
  }
  return service.turndown(root)
}

export type Article = {
  title: string
  type: string
  slug: string
  date: string
  categories: string[]
  tags: string[]
  html: string
  protected: boolean
  status: string
}
export function convert(a: Article, index: number, untitled: string) {
  const title = a.title || untitled
  const meta = {
    title,
    type: a.type,
    slug: a.slug,
    date: a.date,
    categories: a.categories,
    tags: a.tags,
  }
  const lines = Object.entries(meta)
    .filter(([, v]) => v.length)
    .map(([k, v]) => k + ": " + JSON.stringify(v))
  const text = ["---", ...lines, "---", "", body(a.html), ""].join("\n")
  const base = Array.from(
    (a.slug || title).replace(/[^\p{L}\p{M}\p{N}_%-]+/gu, "-")
  )
    .slice(0, 60)
    .join("")
  return { title, text, name: index + "-" + base + ".md" }
}
