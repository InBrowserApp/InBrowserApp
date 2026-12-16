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
  /^(address|article|aside|blockquote|details|dialog|div|dl|dt|dd|fieldset|figure|figcaption|footer|form|h[1-6]|header|hr|li|main|nav|ol|ul|table|pre|p|section|summary)$/

// Parse into plain nodes in a worker. No browser document or resource loading.
export function convert({ source, includeUrls }: Request) {
  function flow(
    node: Parent,
    mode: "normal" | "link" | "pre" = "normal"
  ): string {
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
    function visit(parent: Parent) {
      for (const child of parent.childNodes) {
        if ("value" in child) {
          line += mode === "pre" ? child.value : child.value.replace(/\n/g, " ")
          continue
        }
        if (!visible(child) || skip.test(child.tagName)) continue
        const tag = child.tagName
        if (tag === "br") line += "\n"
        else if (tag === "img") line += attr(child, "alt") ?? ""
        else if (tag === "a" && includeUrls) {
          const label = flow(child, mode === "pre" ? "pre" : "link")
          line += link(label, attr(child, "href")?.trim())
        } else if (mode !== "pre" && block.test(tag)) {
          const text = element(child)
          if (mode === "link") line += "\n" + text + "\n"
          else {
            flush()
            if (text) blocks.push(text)
          }
        } else visit(child)
      }
    }
    visit(node)
    if (mode !== "normal") return line
    flush()
    return blocks.join("\n\n")
  }
  function link(label: string, href?: string) {
    const trimmed = label.trim()
    if (!href || href === trimmed || href === "mailto:" + trimmed) return label
    if (!trimmed) return href
    const end = label.trimEnd()
    return end + ` (${href})` + label.slice(end.length)
  }
  function element(node: Element): string {
    const tag = node.tagName
    if (tag === "pre") return flow(node, "pre")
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
                .filter(
                  (cell) => cell.tagName === "td" || cell.tagName === "th"
                )
                .map((cell) => flow(cell).replace(/[\n\t]+/g, " "))
                .join("\t")
            )
        }
      }
      return lines.join("\n")
    }
    return flow(node)
  }
  // Document parsing drops table tags outside a table, including pasted rows.
  const input = source.replace(/^\uFEFF/, "")
  const tableFragment = /^\s*<(?:caption|thead|tbody|tfoot|tr|td|th)(?=[\s/>])/i
  const doc = parse(tableFragment.test(input) ? "<table>" + input : input)
  const html = doc.childNodes.find(visible)
  if (!html) return ""
  const body = html.childNodes.find(
    (node) => "tagName" in node && node.tagName === "body"
  )
  const text = body && visible(body) ? flow(body) : ""
  return text.trim() ? text : ""
}
