import { generate, parse, string, url, walk, type SelectorList } from "css-tree"
import {
  _collections,
  optimize,
  querySelectorAll,
  type XastElement,
  type XastRoot,
} from "svgo/browser"

import { normalizeSvg } from "./normalize"
import type { Icon } from "./sprite"

const idLists = new Set([
  "aria-activedescendant",
  "aria-controls",
  "aria-describedby",
  "aria-details",
  "aria-errormessage",
  "aria-flowto",
  "aria-labelledby",
  "aria-owns",
])
const absoluteUnits = new Map([
  ["", 1],
  ["px", 1],
  ["in", 96],
  ["cm", 96 / 2.54],
  ["mm", 96 / 25.4],
  ["q", 96 / 101.6],
  ["pt", 96 / 72],
  ["pc", 16],
])
const number = /[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?/i
const viewBoxNumber = new RegExp(`^${number.source}$`, "i")
const absoluteLength = new RegExp(`^(${number.source})([a-z]*)$`, "i")

type SvgError =
  | "invalidSvg"
  | "invalidSize"
  | "duplicateId"
  | "unsupportedStyle"

type PreparedIcon = { readonly icon: Icon } | { readonly error: SvgError }

class SvgInputError extends Error {
  constructor(readonly reason: SvgError) {
    super(reason)
  }
}

function parseAbsoluteLength(length: string | undefined) {
  const match = length?.trim().match(absoluteLength)
  if (!match) return NaN
  return Number(match[1]) * (absoluteUnits.get(match[2]!.toLowerCase()) ?? NaN)
}

function readViewBox(attributes: XastElement["attributes"]) {
  const values = attributes.viewBox?.trim().split(/\s*,\s*|\s+/)
  if (
    values?.length === 4 &&
    values.every(
      (value) => viewBoxNumber.test(value) && Number.isFinite(Number(value))
    ) &&
    Number(values[2]) > 0 &&
    Number(values[3]) > 0
  ) {
    return values.join(" ")
  }

  const width = parseAbsoluteLength(attributes.width)
  const height = parseAbsoluteLength(attributes.height)
  if (
    !Number.isFinite(width) ||
    !Number.isFinite(height) ||
    width <= 0 ||
    height <= 0
  ) {
    throw new SvgInputError("invalidSize")
  }
  return `0 0 ${width} ${height}`
}

function* elements(node: XastElement): IterableIterator<XastElement> {
  yield node
  for (const child of node.children) {
    if (child.type === "element") yield* elements(child)
  }
}

function fragmentId(fragment: string) {
  try {
    return decodeURIComponent(fragment)
  } catch {
    return fragment
  }
}

const staticPseudos = new Set([
  ..._collections.pseudoClasses.functional!,
  ..._collections.pseudoClasses.treeStructural!,
])

function validateStyles(icon: XastElement, document: XastRoot) {
  for (const node of elements(icon)) {
    if (node.name !== "style") continue
    const { type, media } = node.attributes
    if (type && type !== "text/css") continue
    if (media && media.trim().toLowerCase() !== "all") {
      throw new SvgInputError("unsupportedStyle")
    }
    const css = node.children
      .flatMap((child) => (child.type === "text" ? [child.value] : []))
      .join("")
    const unsupported = () => {
      throw new SvgInputError("unsupportedStyle")
    }

    try {
      const stylesheet = parse(css, {
        parseValue: false,
        onParseError: unsupported,
      })
      walk(stylesheet, (part) => {
        if (
          part.type === "Atrule" ||
          part.type === "PseudoElementSelector" ||
          part.type === "NestingSelector" ||
          (part.type === "PseudoClassSelector" &&
            !staticPseudos.has(part.name.toLowerCase()))
        ) {
          unsupported()
        }
        if (part.type === "Rule") {
          const selectors = part.prelude as SelectorList
          for (const selector of selectors.children) {
            querySelectorAll(document, generate(selector))
          }
        }
      })
    } catch {
      unsupported()
    }
  }
}

function remapReferences(node: XastElement, ids: ReadonlyMap<string, string>) {
  for (const [name, value] of Object.entries(node.attributes)) {
    if (
      (name === "href" || name === "xlink:href") &&
      value.trim().startsWith("#")
    ) {
      const id = ids.get(fragmentId(value.trim().slice(1)))
      if (id) node.attributes[name] = `#${id}`
    } else if (idLists.has(name)) {
      node.attributes[name] = value.replace(/\S+/g, (id) => ids.get(id) ?? id)
    } else if (name === "begin" || name === "end") {
      node.attributes[name] = value.replace(
        /(^|;\s*)([^;\s]+)\.(?=[\p{L}_])/gu,
        (text, start: string, id: string) => {
          const mapped = ids.get(id)
          return mapped ? `${start}${mapped}.` : text
        }
      )
    } else if (/url\(/i.test(value)) {
      node.attributes[name] = value.replace(
        /url\(\s*(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|(?:\\.|[^)\\])*?)\s*\)/gi,
        (text) => {
          const argument = text.slice(4, -1).trim()
          const decoded = /^['"]/.test(argument)
            ? string.decode(argument)
            : url.decode(text)
          if (!decoded.startsWith("#")) return text
          const mapped = ids.get(fragmentId(decoded.slice(1)))
          return mapped ? `url(#${mapped})` : text
        }
      )
    }
  }
}

function makeSymbol(
  root: XastElement,
  id: string,
  original: ReadonlyMap<XastElement, XastElement["attributes"]>
) {
  const viewBox = readViewBox(root.attributes)
  const nodes = [...elements(root)]
  const ids = new Map<string, string>()

  for (const node of nodes) {
    // Presentation attributes still apply when the browser ignores a CSS declaration.
    node.attributes = { ...original.get(node), ...node.attributes }
    node.children = node.children.filter(
      (child) => child.type !== "element" || child.name !== "style"
    )
    const { id: sourceId } = node.attributes
    if (!sourceId) continue
    if (ids.has(sourceId)) throw new SvgInputError("duplicateId")

    const uniqueId = node === root ? id : `_${id}__${ids.size + 1}`
    ids.set(sourceId, uniqueId)
    node.attributes.id = uniqueId
  }
  for (const node of nodes) remapReferences(node, ids)

  const {
    xmlns: _xmlns,
    "xmlns:xlink": _xlink,
    width: _width,
    height: _height,
    x: _x,
    y: _y,
    ...remaining
  } = root.attributes
  root.attributes = { ...remaining, id, viewBox }
  root.name = "symbol"
  return viewBox
}

function prepareIcon(source: string, name: string, id: string): PreparedIcon {
  let viewBox = ""
  const original = new Map<XastElement, XastElement["attributes"]>()

  try {
    const normalized = normalizeSvg(source)
    if (!normalized) return { error: "invalidSvg" }
    const output = optimize(normalized, {
      plugins: [
        "removeScripts",
        {
          name: "validate-static-styles",
          fn(root) {
            const icon = root.children[0] as XastElement
            validateStyles(icon, root)
            for (const node of elements(icon))
              original.set(node, { ...node.attributes })
          },
        },
        {
          name: "inlineStyles",
          params: { onlyMatchedOnce: false, removeMatchedSelectors: false },
        },
        {
          name: "make-symbol",
          fn(root) {
            viewBox = makeSymbol(root.children[0] as XastElement, id, original)
          },
        },
      ],
    })
    return { icon: { id, name, viewBox, symbol: output.data } }
  } catch (error) {
    return {
      error: error instanceof SvgInputError ? error.reason : "invalidSvg",
    }
  }
}

export { prepareIcon }
export type { SvgError }
