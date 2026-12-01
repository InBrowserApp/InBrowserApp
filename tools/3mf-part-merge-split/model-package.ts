import {
  materialNamespace,
  modelNamespace,
  modelRelationship,
  production,
  rootRelationships,
  unitScale,
} from "@workspace/model-mesh/three-mf-package"
import { DOMParser } from "@xmldom/xmldom"
import { unzipSync } from "fflate"
import { placementMatrix } from "./core/transform"
import type { Element } from "@xmldom/xmldom"
import type { Matrix4 } from "three"

export type Part = {
  scale: number
  root: Element
  resources: Map<string, Element>
  resolve: (path: string) => Part
  attachment: (path: string) => Uint8Array
}
export type Placement = { part: Part; id: string; matrix: Matrix4 }

const rootUrl = "https://model.invalid/"
const approved = new Set([materialNamespace, production])

export function parseXml(xml: string) {
  return new DOMParser({
    onError(level, message) {
      if (level !== "warning") throw new Error(message)
    },
  }).parseFromString(xml, "application/xml")
}

export function children(parent: Element) {
  return Array.from(parent.childNodes).filter(
    (node): node is Element => node.nodeType === 1
  )
}

export function coreChildren(parent: Element, name: string) {
  return children(parent).filter(
    (element) =>
      element.localName === name &&
      (!element.namespaceURI || element.namespaceURI === modelNamespace)
  )
}

export function resourceId(value: string | null) {
  const id = Number(value)
  if (!Number.isInteger(id) || id < 1 || id >= 2 ** 31)
    throw new Error("Invalid 3MF resource ID")
  return String(id)
}

export function normalizePartPath(path: string, parent = "") {
  const base = rootUrl + parent.split("/").map(encodeURIComponent).join("/")
  const url = new URL(path.replaceAll("\\", "/"), base)
  if (url.origin !== new URL(rootUrl).origin)
    throw new Error("External 3MF resource")
  return decodeURIComponent(url.pathname.slice(1))
}

export function readPackage(buffer: ArrayBuffer) {
  const packageEntries = unzipSync(new Uint8Array(buffer))
  function bytes(path: string) {
    if (!Object.hasOwn(packageEntries, path))
      throw new Error("Missing 3MF package resource")
    return packageEntries[path]!
  }
  function read(path: string) {
    return parseXml(new TextDecoder().decode(bytes(path))).documentElement
  }

  const relationships = read(rootRelationships)
  const modelPath =
    relationships &&
    children(relationships)
      .find((entry) => entry.getAttribute("Type") === modelRelationship)
      ?.getAttribute("Target")
  if (!modelPath) throw new Error("Missing 3MF build relationship")

  const parts = new Map<string, Part>()
  function load(path: string): Part {
    const previous = parts.get(path)
    if (previous) return previous
    const root = read(path)
    if (
      !root ||
      root.localName !== "model" ||
      (root.namespaceURI && root.namespaceURI !== modelNamespace)
    )
      throw new Error("Invalid 3MF model")
    const required = root.getAttribute("requiredextensions")?.trim()
    if (
      required &&
      required
        .split(/\s+/)
        .some((prefix) => !approved.has(root.lookupNamespaceURI(prefix) ?? ""))
    )
      throw new Error("Unsupported required extension", { cause: "extension" })

    const [section] = coreChildren(root, "resources")
    if (!section) throw new Error("Missing 3MF resources")
    const resources = new Map<string, Element>()
    for (const element of children(section)) {
      const value = element.getAttribute("id")
      if (!value) continue
      const id = resourceId(value)
      if (resources.has(id)) throw new Error("Duplicate 3MF resource ID")
      resources.set(id, element)
    }
    const part: Part = {
      root,
      scale: unitScale(root.getAttribute("unit") || undefined),
      resources,
      resolve: (reference) => load(normalizePartPath(reference, path)),
      attachment: (reference) => bytes(normalizePartPath(reference, path)),
    }
    parts.set(path, part)
    return part
  }
  return load(normalizePartPath(modelPath))
}

export function placed(part: Part, item: Element): Placement {
  const external = item.getAttributeNS(production, "path")
  return {
    part: external ? part.resolve(external) : part,
    id: resourceId(item.getAttribute("objectid")),
    matrix: placementMatrix(item.getAttribute("transform"), part.scale),
  }
}

export function buildParts(root: Part) {
  const [build] = coreChildren(root.root, "build")
  if (!build) throw new Error("Missing 3MF build")
  const items = coreChildren(build, "item")
    .filter(
      (item) => !/^(?:0|false)$/i.test(item.getAttribute("printable") ?? "")
    )
    .map((item) => placed(root, item))
  if (!items.length) throw new Error("No printable 3MF parts")
  return items
}

export function splitParts(root: Part) {
  const items = buildParts(root)
  if (items.length !== 1) return items
  const [parent] = items
  const object = parent!.part.resources.get(parent!.id)
  const components = object && coreChildren(object, "components")[0]
  if (!components) return items
  const children = coreChildren(components, "component")
  return children.length
    ? children.map((child) => {
        const part = placed(parent!.part, child)
        part.matrix.premultiply(parent!.matrix)
        return part
      })
    : items
}
