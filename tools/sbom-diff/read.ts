import { PackageURL } from "packageurl-js"

export type Component = {
  id: string
  name: string
  purl?: string
  version?: string
}

export type Bom = {
  format: string
  components: Component[]
}

type Json = Record<string, unknown>

function record(value: unknown): Json | undefined {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Json)
    : undefined
}

function records(value: unknown): Json[] {
  if (value === undefined) return []
  if (!Array.isArray(value)) throw new Error("Expected an SBOM list")
  return value.map((item) => {
    const entry = record(item)
    if (!entry) throw new Error("Invalid SBOM entry")
    return entry
  })
}

function text(value: unknown): string | undefined {
  return typeof value === "string" ? value.trim() || undefined : undefined
}

const artifactQualifiers = new Set(["checksum", "file_name"])

function normalize(
  name: unknown,
  group: unknown,
  version: unknown,
  purl: unknown
): Component {
  const baseName = text(name)
  if (!baseName) throw new Error("Missing component name")
  const label = [text(group), baseName].filter(Boolean).join("/")
  const rawVersion = text(version)
  const specified =
    rawVersion === "NOASSERTION" || rawVersion === "NONE"
      ? undefined
      : rawVersion
  const url = text(purl)
  if (url) {
    try {
      const parsed = PackageURL.fromString(url)
      const qualifiers = Object.fromEntries(
        Object.entries(parsed.qualifiers ?? {}).filter(
          ([key]) => !artifactQualifiers.has(key)
        )
      )
      const normalizedName =
        parsed.type === "pypi"
          ? parsed.name.replace(/[-_.]+/g, "-")
          : parsed.name
      const id = new PackageURL(
        parsed.type,
        parsed.namespace,
        normalizedName,
        undefined,
        qualifiers
      ).toString()
      return { id, name: label, purl: id, version: specified ?? parsed.version }
    } catch {
      // Some generators emit incomplete Package URLs. The component still has a name.
    }
  }
  return { id: "name:" + label, name: label, version: specified }
}

function unique(
  format: string,
  inventory: Component[],
  subject?: Component
): Bom {
  const seen = new Map<string, Component>()
  for (const item of inventory) {
    if (
      subject?.purl &&
      item.purl === subject.purl &&
      item.version === subject.version
    )
      continue
    const key = JSON.stringify([item.id, item.version])
    if (!seen.has(key)) seen.set(key, item)
  }
  return { format, components: [...seen.values()] }
}

function cyclonedxJson(doc: Json) {
  const version = text(doc.specVersion)
  if (!version || !/^1\.\d+$/.test(version))
    throw new Error("Invalid CycloneDX version")
  const subject = record(record(doc.metadata)?.component)
  const rootRef = text(subject?.["bom-ref"])
  const component = (entry: Json) =>
    normalize(entry.name, entry.group, entry.version, entry.purl)
  const pending = [...records(doc.components), ...records(subject?.components)]
  const inventory: Component[] = []
  for (const entry of pending) {
    for (const nested of records(entry.components)) pending.push(nested)
    if (rootRef && entry["bom-ref"] === rootRef) continue
    inventory.push(component(entry))
  }
  return unique(
    "CycloneDX " + version,
    inventory,
    subject && text(subject.name) ? component(subject) : undefined
  )
}

function spdxJson(doc: Json, version: string) {
  const rootId = text(doc.SPDXID) ?? "SPDXRef-DOCUMENT"
  const described = new Set(
    Array.isArray(doc.documentDescribes)
      ? doc.documentDescribes.flatMap((id) =>
          typeof id === "string" ? [id] : []
        )
      : []
  )
  for (const relation of records(doc.relationships)) {
    if (
      relation.relationshipType === "DESCRIBES" &&
      relation.spdxElementId === rootId
    ) {
      const id = text(relation.relatedSpdxElement)
      if (id) described.add(id)
    } else if (
      relation.relationshipType === "DESCRIBED_BY" &&
      relation.relatedSpdxElement === rootId
    ) {
      const id = text(relation.spdxElementId)
      if (id) described.add(id)
    }
  }
  const inventory = records(doc.packages)
    .filter(
      (entry) =>
        !(described.size === 1 && described.has(text(entry.SPDXID) ?? ""))
    )
    .map((entry) => {
      const url = records(entry.externalRefs).find(
        (ref) => text(ref.referenceType)?.toLowerCase() === "purl"
      )
      return normalize(
        entry.name,
        undefined,
        entry.versionInfo,
        url?.referenceLocator
      )
    })
  return unique("SPDX " + version.slice(5), inventory)
}

function cyclonedxXml(source: string) {
  const document = new DOMParser().parseFromString(source, "application/xml")
  const root = document.documentElement
  const namespace = root?.namespaceURI ?? ""
  const version = namespace.match(
    /^https?:\/\/cyclonedx\.org\/schema\/bom\/(1\.\d+)$/
  )?.[1]
  if (
    root?.localName !== "bom" ||
    !version ||
    document.getElementsByTagNameNS("*", "parsererror").length
  ) {
    throw new Error("Invalid CycloneDX XML")
  }
  function children(parent: Element | undefined, name: string) {
    return parent
      ? Array.from(parent.children).filter(
          (child) =>
            child.localName === name && child.namespaceURI === namespace
        )
      : []
  }
  const components = (parent: Element | undefined) =>
    children(parent, "components").flatMap((list) =>
      children(list, "component")
    )
  const subject = children(children(root, "metadata")[0], "component")[0]
  const rootRef = subject?.getAttribute("bom-ref")
  const pending = [...components(root), ...components(subject)]
  const inventory: Component[] = []
  const component = (entry: Element) => {
    const value = (name: string) => children(entry, name)[0]?.textContent
    return normalize(
      value("name"),
      value("group"),
      value("version"),
      value("purl")
    )
  }
  for (const entry of pending) {
    for (const nested of components(entry)) pending.push(nested)
    if (rootRef && entry.getAttribute("bom-ref") === rootRef) continue
    inventory.push(component(entry))
  }
  return unique(
    "CycloneDX " + version,
    inventory,
    subject && text(children(subject, "name")[0]?.textContent)
      ? component(subject)
      : undefined
  )
}

export function readBom(source: string): Bom {
  const input = source.trimStart()
  if (input.startsWith("<")) return cyclonedxXml(input)
  const doc = record(JSON.parse(input) as unknown)
  if (doc?.bomFormat === "CycloneDX") return cyclonedxJson(doc)
  const version = text(doc?.spdxVersion)
  if (doc && version && /^SPDX-2\.\d+(?:\.\d+)?$/.test(version))
    return spdxJson(doc, version)
  throw new Error("Unsupported SBOM format")
}
