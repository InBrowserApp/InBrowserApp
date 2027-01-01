import Turndown from "turndown/lib/turndown.browser.es.js"

const service = new Turndown({
  headingStyle: "atx",
  bulletListMarker: "-",
})
const escape = service.escape.bind(service)
service.escape = (text) => escape(text).replaceAll("<", "&lt;")

service.addRule("preformatted", {
  filter: "pre",
  replacement(_content, node) {
    const code = node.textContent!.replace(/\n$/, "")
    const language =
      (node as HTMLElement)
        .querySelector("code")
        ?.getAttribute("class")
        ?.match(/\blanguage-([\w+#.-]+)/)?.[1] ?? ""
    let size = 3
    for (const run of code.matchAll(/`{3,}/g))
      size = Math.max(size, run[0].length + 1)
    const fence = "`".repeat(size)
    return "\n\n" + fence + language + "\n" + code + "\n" + fence + "\n\n"
  },
})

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
  root.querySelectorAll("pre br").forEach((br) => br.replaceWith("\n"))
  // Classic Editor saves blank lines without the paragraph tags WordPress adds on display.
  for (const node of Array.from(root.childNodes)) {
    if (node.nodeType !== 3) continue
    const parts = node.textContent!.split(/\n[ \t]*\n+/)
    if (parts.length > 1)
      node.replaceWith(
        ...parts.flatMap((part, i) =>
          i ? [root.ownerDocument.createElement("p"), part] : [part]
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
