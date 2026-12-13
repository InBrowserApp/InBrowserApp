import type { PdfReflowBlock } from "@workspace/pdf-reader/text-layout"

const marker = /^(?:[•◦▪‣●*]|[+-](?!\s+[\p{Nd}\p{Sc}])|(\d{1,3})[.)])\s+/u
export function startsItem(line: string) {
  return marker.test(line)
}

function literal(text: string) {
  return text
    .replace(/[\r\n]+/g, " ")
    .replace(/&(?=#?\w+;)/g, "&amp;")
    .replace(/[\\`*_[\]<>|~#]/g, "\\$&")
    .replace(/\b(https?|ftp):/gi, "$1&#58;")
    .replace(/\b(www)\./gi, "$1&#46;")
    .replace(/@/g, "&#64;")
    .replace(/^([+=-])/, "\\$1")
    .replace(/^(\d+)([.)])(?=\s)/, "$1\\$2")
}

export function pageMarkdown(blocks: PdfReflowBlock[], firstPage: boolean) {
  const parts: string[] = []
  let previousList: "ordered" | "bullet" | undefined
  for (const [index, block] of blocks.entries()) {
    const item = block.kind === "paragraph" && marker.exec(block.text)
    if (item) {
      const list = item[1] ? "ordered" : "bullet"
      const prefix = item[1] ? item[1] + ". " : "- "
      if (index) parts.push(previousList === list ? "\n" : "\n\n")
      parts.push(prefix, literal(block.text.slice(item[0].length)))
      previousList = list
    } else {
      if (index) parts.push("\n\n")
      if (block.kind === "heading")
        parts.push(firstPage && index === 0 ? "# " : "## ")
      parts.push(literal(block.text))
      previousList = undefined
    }
  }
  return parts.join("")
}

export function markdown(pages: string[], markers: boolean) {
  const parts: string[] = []
  let endsOrdered = false
  for (const [i, page] of pages.entries()) {
    if (markers) parts.push(`<!-- page: ${i + 1} -->`)
    if (!page) continue
    // A blank line alone continues the preceding ordered list in CommonMark.
    if (!markers && endsOrdered && /^\d+\. /.test(page)) parts.push("<!-- -->")
    parts.push(page)
    endsOrdered = /^\d+\. /.test(page.slice(page.lastIndexOf("\n") + 1))
  }
  return parts.join("\n\n") + "\n"
}
