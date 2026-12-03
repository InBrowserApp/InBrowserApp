import { strToU8, unzip, zip } from "fflate"
import { cleanWordXml, inspectWordXml, isWord, type Findings } from "./word-xml"

import {
  pruneRelationships,
  readRelationships,
  relationshipCategory,
  removedReferenceIds,
  resolvePart,
  type PartCategory,
  type RelationshipPart,
} from "./relationships"

export const docxMime =
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
const wordPartType =
  "application/vnd.openxmlformats-officedocument.wordprocessingml."
const relationshipsPath = "_rels/.rels"
const contentTypesPath = "[Content_Types].xml"
const contentTypesNs =
  "http://schemas.openxmlformats.org/package/2006/content-types"
type Parts = Record<string, Uint8Array>

const partTypes = new Map<string, PartCategory>([
  [`${wordPartType}comments+xml`, "comments"],
  ["application/vnd.ms-word.commentsExtended+xml", "comments"],
  ["application/vnd.ms-word.commentsIds+xml", "comments"],
  ["application/vnd.ms-word.commentsExtensible+xml", "comments"],
  ["application/vnd.ms-word.commentsUserData+xml", "comments"],
  ["application/vnd.ms-word.people+xml", "comments"],
  ["application/vnd.openxmlformats-package.core-properties+xml", "properties"],
  [
    "application/vnd.openxmlformats-officedocument.extended-properties+xml",
    "properties",
  ],
  [
    "application/vnd.openxmlformats-officedocument.custom-properties+xml",
    "properties",
  ],
])

function parseXml(bytes: Uint8Array | undefined) {
  if (!bytes?.length) throw new Error("Missing DOCX part")
  const encoding =
    bytes[0] === 0xff && bytes[1] === 0xfe
      ? "utf-16le"
      : bytes[0] === 0xfe && bytes[1] === 0xff
        ? "utf-16be"
        : "utf-8"
  const text = new TextDecoder(encoding, { fatal: true }).decode(bytes)
  const xml = new DOMParser().parseFromString(text, "application/xml")
  if (xml.doctype || xml.getElementsByTagNameNS("*", "parsererror").length)
    throw new Error("Invalid DOCX XML")
  return xml
}

function writeXml(parts: Parts, path: string, xml: Document) {
  // Browser serialization has no encoding declaration and the ZIP stores UTF-8.
  parts[path] = strToU8(new XMLSerializer().serializeToString(xml))
}

function packageParts(parts: Parts) {
  const types = parseXml(parts[contentTypesPath])
  const overrides = Array.from(
    types.getElementsByTagNameNS(contentTypesNs, "Override"),
    (node) => ({
      path: resolvePart(node.getAttribute("PartName") ?? ""),
      type: node.getAttribute("ContentType") ?? "",
    })
  )
  const rootRels = parseXml(parts[relationshipsPath])
  const main = readRelationships(rootRels, "").find(
    ({ name }) => name === "officeDocument"
  )?.target
  if (
    !main ||
    !overrides.some(
      ({ path, type }) =>
        path === main && type === `${wordPartType}document.main+xml`
    )
  )
    throw new Error("Expected a Word DOCX document")

  const mainXml = parseXml(parts[main])
  const root = mainXml.documentElement
  if (
    !isWord(root, "document") ||
    !root.getElementsByTagNameNS(root.namespaceURI, "body").length
  )
    throw new Error("Missing Word document body")

  const storyParts = new Map([[main, mainXml]])
  const removableParts = new Map<string, PartCategory>()
  for (const { path, type } of overrides) {
    if (!path || !Object.hasOwn(parts, path)) continue
    const category = partTypes.get(type)
    if (category) removableParts.set(path, category)
    else if (type.startsWith(wordPartType) && path !== main)
      storyParts.set(path, parseXml(parts[path]))
  }

  const relationshipParts = new Map<string, RelationshipPart>()
  for (const [path, bytes] of Object.entries(parts)) {
    const source = /(^|\/)_rels\/([^/]*)\.rels$/.exec(path)
    if (!source) continue
    const owner = path.replace(source[0], `${source[1]}${source[2]}`)
    const xml = path === relationshipsPath ? rootRels : parseXml(bytes)
    const relationships = readRelationships(xml, owner)
    relationshipParts.set(path, { xml, owner, relationships })
    for (const { name, target } of relationships) {
      const category = relationshipCategory.get(name)
      if (category && target && Object.hasOwn(parts, target))
        removableParts.set(target, category)
    }
  }

  return { types, overrides, storyParts, removableParts, relationshipParts }
}

export async function inspectDocx(file: File) {
  if (!/\.docx$/i.test(file.name)) throw new Error("Expected .docx")
  const bytes = new Uint8Array(await file.arrayBuffer())
  const parts = await new Promise<Parts>((resolve, reject) => {
    unzip(bytes, (error, result) => {
      if (error) reject(error)
      else resolve(result)
    })
  })
  const { types, overrides, storyParts, removableParts, relationshipParts } =
    packageParts(parts)
  const findings: Findings = {
    comments: false,
    revisions: false,
    properties: false,
  }
  for (const category of removableParts.values()) findings[category] = true
  for (const xml of storyParts.values()) inspectWordXml(xml, findings)

  async function clean(choices: Findings) {
    if (!Object.values(choices).some(Boolean)) return file

    const output: Parts = Object.assign(Object.create(null), parts)
    const removed = new Set<string>()
    for (const [path, category] of removableParts) {
      if (choices[category]) removed.add(path)
    }

    const removedIds = new Map<string, Set<string>>()
    for (const [path, xml] of storyParts) {
      if (removed.has(path)) continue
      const copy = xml.cloneNode(true) as Document
      if (!cleanWordXml(copy, choices)) continue
      writeXml(output, path, copy)
      removedIds.set(path, removedReferenceIds(xml, copy))
    }

    const cleanedRelationships = pruneRelationships(
      relationshipParts,
      removed,
      removedIds,
      choices
    )
    for (const [path, xml] of cleanedRelationships) writeXml(output, path, xml)
    for (const path of removed) delete output[path]

    if (overrides.some(({ path }) => path && removed.has(path))) {
      const copy = types.cloneNode(true) as Document
      Array.from(
        copy.getElementsByTagNameNS(contentTypesNs, "Override")
      ).forEach((node, index) => {
        if (removed.has(overrides[index]!.path ?? "")) node.remove()
      })
      writeXml(output, contentTypesPath, copy)
    }

    const cleaned = await new Promise<Uint8Array<ArrayBuffer>>(
      (resolve, reject) => {
        zip(output, (error, result) => {
          if (error) reject(error)
          else resolve(result)
        })
      }
    )
    return new Blob([cleaned], { type: docxMime })
  }

  return { findings, clean }
}
