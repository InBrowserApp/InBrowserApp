import type { PdfReflowBlock } from "@workspace/pdf-reader/text-layout"

const marker = /^(?:[•◦▪‣●*+-]|(\d{1,3})[.)])\s+/
export function startsItem(line: string) {
  return marker.test(line)
}

function literal(text: string) {
  return text
    .replace(/[\r\n]+/g, " ")
    .replace(/&(?=#?\w+;)/g, "&amp;")
    .replace(/[\\`*_[\]<>|~]/g, "\\$&")
    .replace(/^([#+=-])/, "\\$1")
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
  return (
    pages
      .map((page, i) =>
        markers ? `<!-- page: ${i + 1} -->\n\n${page}`.trimEnd() : page
      )
      .filter(Boolean)
      .join("\n\n") + "\n"
  )
}
