const namespace = "http://www.w3.org/2000/svg"

export function svgDataUrl(text: string) {
  const source = text.trim()
  if (!source || source.includes("<!DOCTYPE")) return ""
  const doc = new DOMParser().parseFromString(source, "application/xml")
  const root = doc.documentElement
  if (root.localName !== "svg" || doc.querySelector("parsererror")) return ""
  if (root.namespaceURI && root.namespaceURI !== namespace) return ""
  // Serialize the document element only. A pasted XML declaration may specify a different encoding.
  let svg = new XMLSerializer().serializeToString(root)
  if (!root.namespaceURI) {
    if (root.hasAttribute("xmlns")) return ""
    svg = svg.replace(/^<svg/, `<svg xmlns="${namespace}"`)
  }
  return "data:image/svg+xml," + encodeURIComponent(svg).replaceAll("'", "%27")
}
