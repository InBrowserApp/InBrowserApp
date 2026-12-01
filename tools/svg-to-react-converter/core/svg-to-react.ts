import type { DeclarationList } from "css-tree"
import generate from "css-tree/generator"
import parse from "css-tree/parser"
import { find, hastToReact, svg } from "property-information"
import { SaxesParser, type SaxesAttributeNS } from "saxes"

const svgNamespace = "http://www.w3.org/2000/svg"
const xlinkNamespace = "http://www.w3.org/1999/xlink"
const xmlNamespace = "http://www.w3.org/XML/1998/namespace"
const omittedElements = new Set(["script", "foreignObject", "metadata"])
const textElements = new Set([
  "text",
  "tspan",
  "textPath",
  "title",
  "desc",
  "style",
])
const reservedProps = new Set([
  "__proto__",
  "children",
  "constructor",
  "dangerouslysetinnerhtml",
  "innerhtml",
  "key",
  "ref",
  "suppresscontenteditablewarning",
  "suppresshydrationwarning",
])

type Format = "jsx" | "tsx"
type Style = ReadonlyArray<readonly [string, string]>

interface Attribute {
  readonly name: string
  readonly value: string
  readonly style?: Style
}

interface Element {
  readonly name: string
  readonly preservesText: boolean
  readonly attributes: Attribute[]
  readonly children: (Element | string)[]
}

type ParseResult =
  | { readonly state: "invalidSvg" | "importantStyle" }
  | {
      readonly state: "ready"
      readonly root: Element
      readonly preview: string
    }

class ImportantStyleError extends Error {}

const markupEntities: Record<string, string> = {
  "&": "&amp;",
  '"': "&quot;",
  "<": "&lt;",
  ">": "&gt;",
  "\n": "&#10;",
  "\r": "&#13;",
  "\t": "&#9;",
}

function escapeMarkup(value: string) {
  return value.replace(
    /[&"<>\n\r\t]/g,
    (character) => markupEntities[character]!
  )
}

function styleProperties(value: string): Style {
  const declarations = parse(value, {
    context: "declarationList",
  }) as DeclarationList
  const style = new Map<string, string>()

  for (const declaration of declarations.children) {
    if (declaration.type !== "Declaration") continue
    if (declaration.important) throw new ImportantStyleError()

    const property = declaration.property
    const key = property.startsWith("--")
      ? property
      : property
          .toLowerCase()
          .replace(/^-ms-/, "ms-")
          .replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase())
    style.delete(key)
    style.set(key, generate(declaration.value).trim())
  }

  return [...style]
}

function readAttribute(attribute: SaxesAttributeNS): Attribute | null {
  const { local, uri, value } = attribute
  if (uri === xlinkNamespace) return { name: `xlink:${local}`, value }
  if (uri === xmlNamespace) return { name: `xml:${local}`, value }
  if (
    uri ||
    local.includes(".") ||
    /^on/i.test(local) ||
    reservedProps.has(local.toLowerCase())
  )
    return null

  return local === "style"
    ? { name: local, value, style: styleProperties(value) }
    : { name: local, value }
}

function writePreview(node: Element, isRoot = false): string {
  const names = isRoot
    ? ` xmlns="${svgNamespace}" xmlns:xlink="${xlinkNamespace}"`
    : ""
  const attributes = node.attributes
    .map(({ name, value }) => ` ${name}="${escapeMarkup(value)}"`)
    .join("")
  const children = node.children
    .map((child) =>
      typeof child === "string" ? escapeMarkup(child) : writePreview(child)
    )
    .join("")
  return `<${node.name}${names}${attributes}>${children}</${node.name}>`
}

function parseSvg(source: string): ParseResult {
  const stack: (Element | null)[] = []
  const document: { root?: Element } = {}
  const parser = new SaxesParser({ xmlns: true })

  parser.on("opentag", (tag) => {
    const parent = stack.at(-1)
    const { local: name, uri } = tag
    if (
      parent === null ||
      (uri !== "" && uri !== svgNamespace) ||
      !/^[a-z][\w-]*$/.test(name) ||
      omittedElements.has(name)
    ) {
      stack.push(null)
      return
    }
    const attributes = Object.values(tag.attributes).flatMap((attribute) => {
      const supported = readAttribute(attribute)
      return supported ? [supported] : []
    })

    const element: Element = {
      name,
      preservesText: Boolean(parent?.preservesText) || textElements.has(name),
      attributes,
      children: [],
    }
    if (parent) parent.children.push(element)
    else document.root = element
    stack.push(element)
  })
  parser.on("closetag", () => stack.pop())

  function appendText(value: string) {
    const parent = stack.at(-1)
    if (parent && (value.trim() || parent.preservesText)) {
      const previous = parent.children.at(-1)
      if (typeof previous === "string")
        parent.children[parent.children.length - 1] = previous + value
      else parent.children.push(value)
    }
  }

  parser.on("text", appendText)
  parser.on("cdata", appendText)

  try {
    parser.write(source).close()
    const parsedRoot = document.root
    if (parsedRoot?.name !== "svg") return { state: "invalidSvg" }
    return {
      state: "ready",
      root: parsedRoot,
      preview: writePreview(parsedRoot, true),
    }
  } catch (error) {
    return {
      state:
        error instanceof ImportantStyleError ? "importantStyle" : "invalidSvg",
    }
  }
}

const jsxAttributeNames = new Map(Object.entries(hastToReact))

// React's intrinsic types omit several SVG 2 props and type these shared
// tag names as HTML, even when React creates them in the SVG namespace.
const tsxUntypedProps = new Set(["decoding", "maskType", "transformOrigin"])
const htmlTypedTags = new Set(["a", "style", "title"])
const commonHtmlProps = new Set([
  "className",
  "dir",
  "href",
  "id",
  "lang",
  "media",
  "rel",
  "role",
  "tabIndex",
  "target",
  "title",
  "type",
])
const restrictedKeywords = new Map([
  ["fillRule", new Set(["nonzero", "evenodd", "inherit"])],
  ["strokeLinecap", new Set(["butt", "round", "square", "inherit"])],
  ["strokeLinejoin", new Set(["miter", "round", "bevel", "inherit"])],
])

function needsTsxSpread(tag: string, property: string, value: string) {
  if (tsxUntypedProps.has(property)) return true
  const keywords = restrictedKeywords.get(property)
  if (keywords && !keywords.has(value)) return true
  return (
    htmlTypedTags.has(tag) &&
    !commonHtmlProps.has(property) &&
    !/^(aria|data)-/.test(property)
  )
}

function writeAttribute(
  { name, value, style }: Attribute,
  tag: string,
  format: Format
) {
  if (style) {
    const rules = style
      .map(([key, css]) => {
        const property = /^[$A-Z_a-z][$\w]*$/.test(key)
          ? key
          : JSON.stringify(key)
        return `${property}: ${JSON.stringify(css)}`
      })
      .join(", ")
    const type = format === "tsx" ? ' as import("react").CSSProperties' : ""
    return `style={{ ${rules} }${type}}`
  }

  const information = find(svg, name)
  const property = /^(aria|data)-/.test(information.attribute)
    ? information.attribute
    : (jsxAttributeNames.get(information.property) ?? information.property)
  const numeric =
    information.number &&
    /^[+-]?(?:\d*\.\d+|\d+\.?\d*)(?:e[+-]?\d+)?$/i.test(value.trim()) &&
    Number.isFinite(Number(value))
  const namespaced = property.includes(":")
  if (
    namespaced ||
    (format === "tsx" && needsTsxSpread(tag, property, value))
  ) {
    const key = namespaced ? JSON.stringify(property) : property
    const attribute = `{ ${key}: ${JSON.stringify(value)} }`
    return format === "tsx"
      ? `{...(${attribute} as Record<string, string>)}`
      : `{...${attribute}}`
  }
  return numeric
    ? `${property}={${Number(value)}}`
    : `${property}="${escapeMarkup(value)}"`
}

function writeJsx(node: Element, format: Format, depth: number): string {
  const indent = "  ".repeat(depth)
  const attributes = node.attributes.map((attribute) =>
    writeAttribute(attribute, node.name, format)
  )
  if (depth === 2) attributes.push("{...props}")

  const end = node.children.length ? ">" : " />"
  const start = [`${indent}<${node.name}`, ...attributes].join(" ") + end
  const lines =
    start.length <= 96
      ? [start]
      : [
          `${indent}<${node.name}`,
          ...attributes.map((attribute) => `${indent}  ${attribute}`),
          indent + end.trimStart(),
        ]

  if (node.children.length) {
    for (const child of node.children) {
      lines.push(
        typeof child === "string"
          ? `${indent}  {${JSON.stringify(child)}}`
          : writeJsx(child, format, depth + 1)
      )
    }
    lines.push(`${indent}</${node.name}>`)
  }

  return lines.join("\n")
}

function formatComponent(root: Element, name: string, format: Format) {
  const type =
    format === "tsx" ? ': import("react").SVGProps<SVGSVGElement>' : ""
  return `export default function ${name}(props${type}) {
  return (
${writeJsx(root, format, 2)}
  )
}
`
}

export { formatComponent, parseSvg }
export type { Format, ParseResult }
