import { marked } from "marked"
import { parseFragment, type DefaultTreeAdapterTypes } from "parse5"

export type Request = { source: string; includeUrls: boolean }
type Parent = DefaultTreeAdapterTypes.ParentNode
type Element = DefaultTreeAdapterTypes.Element

function attr(node: Element, name: string) {
  return node.attrs.find((item) => item.name === name)?.value
}

function children(node: Parent) {
  return node.childNodes.filter((child) => "tagName" in child)
}

function link(label: string, href: string | undefined) {
  if (!href || href === label || href === "mailto:" + label) return label
  // Marked percent-encodes non-ASCII addresses and adds a scheme to www links.
  const encoded = encodeURI(label).replaceAll("%25", "%")
  if (
    href === encoded ||
    (label.startsWith("www.") && href === "http://" + encoded)
  )
    return label
  return label ? `${label} (${href})` : href
}

const block =
  /^(p|h[1-6]|div|article|section|aside|header|footer|blockquote|details|summary|hr|pre|ul|ol|table|dl|dd|dt)$/

// An inert tree preserves block boundaries and decodes entities without creating
// a browser document that might load resources referenced by the input.
export function convert({ source, includeUrls }: Request) {
  function flow(node: Parent, separator = "\n\n") {
    const blocks: string[] = []
    let line = ""
    function flush() {
      if (line) blocks.push(line)
      line = ""
    }
    for (const child of node.childNodes) {
      if ("value" in child) {
        // Trim the Markdown around inline code without trimming the code itself.
        const text = separator && !line ? child.value.trimStart() : child.value
        line +=
          separator && child === node.childNodes.at(-1) ? text.trimEnd() : text
        continue
      }
      if (!("tagName" in child)) continue
      if (block.test(child.tagName)) {
        flush()
        const text = element(child)
        if (text) blocks.push(text)
      } else {
        line += element(child)
      }
    }
    flush()
    return blocks.join(separator)
  }

  function tableLines(group: Element) {
    if (group.tagName === "caption") return [flow(group)]
    return children(group)
      .filter((row) => row.tagName === "tr")
      .map((row) =>
        children(row)
          .map((cell) => flow(cell).replace(/[\r\n\t]+/g, " "))
          .join("\t")
      )
  }

  function element(node: Element): string {
    switch (node.tagName) {
      case "script":
      case "style":
      case "template":
      case "iframe":
      case "noscript":
        return ""
      case "br":
        return "\n"
      case "img":
        return attr(node, "alt") ?? ""
      case "input":
        if (attr(node, "type") !== "checkbox") return ""
        return attr(node, "checked") === undefined ? "☐" : "☑"
      case "a": {
        const label = flow(node, "")
        return includeUrls ? link(label, attr(node, "href")) : label
      }
      case "pre":
        return flow(node, "").replace(/\n$/, "")
      case "ul":
      case "ol": {
        const start = Number(attr(node, "start") ?? 1)
        return children(node)
          .filter((item) => item.tagName === "li")
          .map((item, index) => {
            const text = flow(item, "\n")
            const prefix =
              node.tagName === "ol"
                ? `${start + index}. `
                : /^[☐☑]/.test(text)
                  ? ""
                  : "• "
            return prefix + text.replaceAll("\n", "\n  ")
          })
          .join("\n")
      }
      case "table":
        return children(node).flatMap(tableLines).join("\n")
      default:
        return block.test(node.tagName) ? flow(node) : flow(node, "")
    }
  }

  const html = marked.parse(source.replace(/^\uFEFF/, ""), { async: false })
  return flow(parseFragment(html))
}
