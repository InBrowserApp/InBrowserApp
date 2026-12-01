import { defaultTreeAdapter, parse, type DefaultTreeAdapterTypes } from "parse5"

export type Dimensions = { width: number; height: number }
const maxEdge = 16_384
const maxPixels = 16_777_216
const svgNamespace = "http://www.w3.org/2000/svg"
const xlinkNamespace = "http://www.w3.org/1999/xlink"
const baseStyle =
  "<style>html{height:100%}body{margin:0;min-height:100%}</style>"
const staticOnly = new Set(["script", "iframe", "object", "embed", "base"])
const xmlName = /^[\p{L}_][.\-\p{L}\p{M}\p{N}_]*$/u

export function dimensionsFor(
  widthText: string,
  heightText: string
): Dimensions | undefined {
  const width = Number(widthText)
  const height = Number(heightText)
  if (
    !Number.isInteger(width) ||
    !Number.isInteger(height) ||
    width < 1 ||
    height < 1 ||
    width > maxEdge ||
    height > maxEdge ||
    width * height > maxPixels
  )
    return undefined
  return { width, height }
}

function xml(value: string) {
  return value
    .replace(
      // eslint-disable-next-line no-control-regex -- XML 1.0 rejects these code points.
      /[\u0000-\u0008\u000b\u000c\u000e-\u001f\ud800-\udfff\ufffe\uffff]/gu,
      "\ufffd"
    )
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("\r", "&#13;")
}

function xmlAttribute(value: string) {
  return xml(value).replaceAll("\t", "&#9;").replaceAll("\n", "&#10;")
}

function elementToXml(
  node: DefaultTreeAdapterTypes.ChildNode,
  parentNamespace?: string
): string {
  if (defaultTreeAdapter.isTextNode(node)) return xml(node.value)
  if (!defaultTreeAdapter.isElementNode(node) || staticOnly.has(node.tagName))
    return ""

  const children = node.childNodes
    .map((child) => elementToXml(child, node.namespaceURI))
    .join("")
  if (!xmlName.test(node.tagName)) return children

  const namespace =
    node.namespaceURI !== parentNamespace ? ` xmlns="${node.namespaceURI}"` : ""
  const attributes = node.attrs
    .filter(
      ({ name, prefix }) =>
        xmlName.test(name) && name !== "xmlns" && prefix !== "xmlns"
    )
    .map(
      ({ name, value, prefix }) =>
        ` ${prefix ? `${prefix}:` : ""}${name}="${xmlAttribute(value)}"`
    )
    .join("")
  const defaults = node.tagName === "head" ? baseStyle : ""
  return `<${node.tagName}${namespace}${attributes}>${defaults}${children}</${node.tagName}>`
}

export function svgForHtml(source: string, { width, height }: Dimensions) {
  const document = parse(source, { scriptingEnabled: false })
  const html = document.childNodes.map((child) => elementToXml(child)).join("")
  return `<svg xmlns="${svgNamespace}" xmlns:xlink="${xlinkNamespace}" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><foreignObject width="${width}" height="${height}">${html}</foreignObject></svg>`
}
