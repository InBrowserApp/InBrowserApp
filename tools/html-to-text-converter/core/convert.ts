import { parse, type DefaultTreeAdapterTypes } from "parse5"

export type Request = { source: string; includeUrls: boolean }
type Element = DefaultTreeAdapterTypes.Element
type Parent = DefaultTreeAdapterTypes.ParentNode

function attr(node: Element, name: string) {
  return node.attrs.find((a) => a.name === name)?.value
}
function visible(node: DefaultTreeAdapterTypes.ChildNode): node is Element {
  return "tagName" in node && attr(node, "hidden") === undefined
}
const skip =
  /^(head|title|script|style|template|iframe|noscript|object|embed|canvas|svg|audio|video)$/
const block =
  /^(address|article|aside|blockquote|details|dialog|div|dl|dt|dd|fieldset|figure|figcaption|footer|form|h[1-6]|header|hr|li|main|nav|p|section|summary)$/

// Parse into plain nodes in a worker. No browser document or resource loading.
export function convert({ source, includeUrls }: Request) {
  function render(node: Parent, pre = false): string {
    const parts: string[] = []
    for (const child of node.childNodes) {
      if ("value" in child)
        parts.push(pre ? child.value : child.value.replace(/\n/g, " "))
      else if (visible(child)) {
        const text = element(child, pre)
        parts.push(
          !pre && block.test(child.tagName) ? "\n" + text + "\n" : text
        )
      }
    }
    return parts.join("")
  }
  function flow(node: Parent) {
    const blocks: string[] = []
    let line = ""
    function flush() {
      const text = line
        .replace(/[ \t\r\f\u00a0]+/g, " ")
        .replace(/ *\n */g, "\n")
        .trim()
      if (text) blocks.push(text)
      line = ""
    }
    for (const child of node.childNodes) {
      if ("value" in child) line += child.value.replace(/\n/g, " ")
      else if (visible(child)) {
        const tag = child.tagName
        if (block.test(tag) || /^(ol|ul|table|pre)$/.test(tag)) {
          flush()
          const text = element(child, false)
          if (text) blocks.push(text)
        } else line += element(child, false)
      }
    }
    flush()
    return blocks.join("\n\n")
  }
  function element(node: Element, pre: boolean): string {
    const tag = node.tagName
    if (skip.test(tag)) return ""
    if (tag === "br") return "\n"
    if (tag === "img") return attr(node, "alt") ?? ""
    if (tag === "pre" || pre) return render(node, true)
    if (tag === "ol" || tag === "ul") {
      const items = node.childNodes
        .filter(visible)
        .filter((n) => n.tagName === "li")
      const reversed = attr(node, "reversed") !== undefined
      let counter = Number.parseInt(attr(node, "start") ?? "", 10)
      if (!Number.isSafeInteger(counter)) counter = reversed ? items.length : 1
      return items
        .map((item) => {
          const value = Number.parseInt(attr(item, "value") ?? "", 10)
          if (Number.isSafeInteger(value)) counter = value
          const prefix = tag === "ol" ? counter + ". " : "• "
          counter += reversed ? -1 : 1
          const text = flow(item).replace(/\n+/g, "\n  ")
          return text ? prefix + text : ""
        })
        .filter(Boolean)
        .join("\n")
    }
    if (tag === "table") {
      const lines: string[] = []
      for (const group of node.childNodes.filter(visible)) {
        if (group.tagName === "caption") lines.push(flow(group))
        for (const row of group.childNodes.filter(visible)) {
          if (row.tagName === "tr")
            lines.push(
              row.childNodes
                .filter(visible)
                .map((cell) => flow(cell).replace(/[\n\t]+/g, " "))
                .join("\t")
            )
        }
      }
      return lines.join("\n")
    }
    if (block.test(tag)) return flow(node)
    const label = render(node)
    if (tag === "a" && includeUrls) {
      const href = attr(node, "href")?.trim()
      if (href && href !== label.trim() && href !== "mailto:" + label.trim())
        return label.trim()
          ? label.trimEnd() + ` (${href})` + label.slice(label.trimEnd().length)
          : href
    }
    return label
  }
  const doc = parse(source.replace(/^\uFEFF/, ""))
  const html = doc.childNodes.find(visible)
  if (!html) return ""
  const body = html.childNodes.find(
    (node) => "tagName" in node && node.tagName === "body"
  )
  const text = body && visible(body) ? flow(body) : ""
  return text.trim() ? text : ""
}
