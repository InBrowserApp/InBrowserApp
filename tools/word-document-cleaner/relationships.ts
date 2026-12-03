const relationshipsNs =
  "http://schemas.openxmlformats.org/package/2006/relationships"
const officeRelationshipNamespaces = new Set([
  "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
  "http://purl.oclc.org/ooxml/officeDocument/relationships",
  "urn:schemas-microsoft-com:office:office",
])
const packageOrigin = "https://docx.invalid"

export type PartCategory = "comments" | "properties"
export type Relationship = {
  id: string | null
  name: string
  target: string | undefined
}
export type RelationshipPart = {
  xml: Document
  owner: string
  relationships: Relationship[]
}

export const relationshipCategory = new Map<string, PartCategory>([
  ["comments", "comments"],
  ["commentsExtended", "comments"],
  ["commentsIds", "comments"],
  ["commentsExtensible", "comments"],
  ["commentsUserData", "comments"],
  ["people", "comments"],
  ["core-properties", "properties"],
  ["extended-properties", "properties"],
  ["custom-properties", "properties"],
  ["thumbnail", "properties"],
])

export function resolvePart(path: string, owner = "") {
  const ownerPath = owner.split("/").map(encodeURIComponent).join("/")
  const url = new URL(path, `${packageOrigin}/${ownerPath}`)
  if (url.origin !== packageOrigin || url.search || url.hash) return undefined
  return decodeURIComponent(url.pathname.slice(1))
}

function linkElements(xml: Document) {
  return Array.from(xml.getElementsByTagNameNS(relationshipsNs, "Relationship"))
}

export function readRelationships(xml: Document, owner: string) {
  return linkElements(xml).map((element) => {
    const name = (element.getAttribute("Type") ?? "").split("/").at(-1)!
    const path = element.getAttribute("Target")
    const target =
      path && element.getAttribute("TargetMode") !== "External"
        ? resolvePart(path, owner)
        : undefined
    return { id: element.getAttribute("Id"), name, target }
  })
}

function referencedIds(xml: Document) {
  const ids = new Set<string>()
  for (const node of xml.getElementsByTagName("*")) {
    for (const { namespaceURI, localName, value } of Array.from(
      node.attributes
    )) {
      if (
        namespaceURI === "urn:schemas-microsoft-com:office:office" &&
        localName !== "relid"
      )
        continue
      if (namespaceURI && officeRelationshipNamespaces.has(namespaceURI))
        ids.add(value)
    }
  }
  return ids
}

export function removedReferenceIds(before: Document, after: Document) {
  const remaining = referencedIds(before)
  for (const id of referencedIds(after)) remaining.delete(id)
  return remaining
}

export function pruneRelationships(
  parts: Map<string, RelationshipPart>,
  removed: Set<string>,
  removedIds: Map<string, Set<string>>,
  choices: Record<PartCategory, boolean>
) {
  const deletions = new Map<string, Set<number>>()
  const candidates = new Set<string>()
  const uses = new Map<string, number>()
  const byOwner = new Map(
    Array.from(parts, ([path, part]) => [part.owner, path])
  )

  for (const [path, { owner, relationships }] of parts) {
    const cut = new Set<number>()
    const unused = removedIds.get(owner)
    relationships.forEach(({ id, name, target }, index) => {
      const category = relationshipCategory.get(name)
      if (
        removed.has(owner) ||
        (target && removed.has(target)) ||
        (category && choices[category]) ||
        (id && unused?.has(id))
      ) {
        cut.add(index)
        if (target) candidates.add(target)
      } else if (target) {
        uses.set(target, (uses.get(target) ?? 0) + 1)
      }
    })
    if (cut.size) deletions.set(path, cut)
  }

  // A deleted link may still point to an image or embedded object used elsewhere.
  // Release only parts reached by a removed link that have no remaining users.
  const orphans = Array.from(candidates).filter((target) => !uses.has(target))
  for (const target of orphans) {
    if (removed.has(target)) continue
    removed.add(target)
    const path = byOwner.get(target)
    if (!path) continue
    parts.get(path)!.relationships.forEach(({ target: dependency }, index) => {
      if (!dependency || deletions.get(path)?.has(index)) return
      const count = uses.get(dependency)!
      uses.set(dependency, count - 1)
      if (count === 1) orphans.push(dependency)
    })
  }

  const changed = new Map<string, Document>()
  for (const [path, { owner, xml }] of parts) {
    if (removed.has(owner)) {
      removed.add(path)
    } else {
      const cut = deletions.get(path)
      if (!cut) continue
      const copy = xml.cloneNode(true) as Document
      linkElements(copy).forEach((element, index) => {
        if (cut.has(index)) element.remove()
      })
      changed.set(path, copy)
    }
  }
  return changed
}
