type RecordValue = Record<string, unknown>

type Component = {
  name: string
  version?: string
  identifier?: string
  licenses: string[]
  missingValue?: string
}

type Group = { license: string; components: Component[] }

export type Report = {
  format: string
  componentCount: number
  missing: Component[]
  groups: Group[]
}

function record(value: unknown): RecordValue | undefined {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as RecordValue)
    : undefined
}

function records(value: unknown): RecordValue[] {
  if (value === undefined) return []
  if (!Array.isArray(value)) throw new Error("Invalid SBOM list")
  return value.map((entry) => {
    const object = record(entry)
    if (!object) throw new Error("Invalid SBOM entry")
    return object
  })
}

function text(value: unknown) {
  return typeof value === "string" ? value.trim() || undefined : undefined
}

function component(
  name: unknown,
  group: unknown,
  version: unknown,
  identifier: unknown,
  licenses: (string | undefined)[],
  missingValue?: string
): Component {
  const label = text(name)
  if (!label) throw new Error("Missing component name")
  return {
    name: [text(group), label].filter(Boolean).join("/"),
    version: text(version),
    identifier: text(identifier),
    licenses: [
      ...new Set(
        licenses.filter((license): license is string => license !== undefined)
      ),
    ],
    missingValue,
  }
}

function isDeclared(acknowledgement: unknown) {
  return (
    acknowledgement === undefined ||
    acknowledgement === null ||
    acknowledgement === "declared"
  )
}

function cyclonedxJson(doc: RecordValue): Component[] {
  const subject = record(record(doc.metadata)?.component)
  const subjectRef = text(subject?.["bom-ref"])
  const pending = [...records(doc.components), ...records(subject?.components)]
  const inventory: Component[] = []
  for (const entry of pending) {
    pending.push(...records(entry.components))
    if (subjectRef && entry["bom-ref"] === subjectRef) continue

    const licenses = records(entry.licenses).map((choice) => {
      const license = record(choice.license)
      if (license) {
        return isDeclared(license.acknowledgement)
          ? (text(license.id) ?? text(license.name))
          : undefined
      }
      return isDeclared(choice.acknowledgement)
        ? text(choice.expression)
        : undefined
    })
    inventory.push(
      component(
        entry.name,
        entry.group,
        entry.version,
        text(entry.purl) ?? entry["bom-ref"],
        licenses
      )
    )
  }
  return inventory
}

function spdxJson(doc: RecordValue): Component[] {
  return records(doc.packages).map((entry) => {
    const declared = text(entry.licenseDeclared)
    const missingValue =
      declared === "NONE" || declared === "NOASSERTION" ? declared : undefined
    const purl = records(entry.externalRefs).find(
      (ref) => text(ref.referenceType)?.toLowerCase() === "purl"
    )?.referenceLocator
    return component(
      entry.name,
      undefined,
      entry.versionInfo,
      text(purl) ?? entry.SPDXID,
      missingValue ? [] : [declared],
      missingValue
    )
  })
}

function cyclonedxXml(source: string) {
  const document = new DOMParser().parseFromString(source, "application/xml")
  const root = document.documentElement
  const namespace = root?.namespaceURI
  const version = namespace?.match(
    /^https?:\/\/cyclonedx\.org\/schema\/bom\/(1\.\d+)$/
  )?.[1]
  if (
    root?.localName !== "bom" ||
    !version ||
    document.getElementsByTagNameNS("*", "parsererror").length
  ) {
    throw new Error("Invalid CycloneDX XML")
  }

  function children(parent: Element | undefined, name?: string) {
    return Array.from(parent?.children ?? []).filter(
      (child) =>
        child.namespaceURI === namespace && (!name || child.localName === name)
    )
  }
  const first = (parent: Element | undefined, name: string) =>
    children(parent, name)[0]
  const value = (parent: Element, name: string) =>
    text(first(parent, name)?.textContent)
  const childComponents = (parent: Element | undefined) =>
    children(first(parent, "components"), "component")

  function licenseValue(license: Element) {
    if (!isDeclared(license.getAttribute("acknowledgement"))) return
    if (license.localName === "license")
      return value(license, "id") ?? value(license, "name")
    if (license.localName === "expression") return text(license.textContent)
    if (license.localName === "expression-detailed")
      return text(license.getAttribute("expression"))
    return undefined
  }

  const subject = first(first(root, "metadata"), "component")
  const subjectRef = subject?.getAttribute("bom-ref")
  const pending = [...childComponents(root), ...childComponents(subject)]
  const inventory: Component[] = []
  for (const entry of pending) {
    pending.push(...childComponents(entry))
    const ref = entry.getAttribute("bom-ref")
    if (subjectRef && ref === subjectRef) continue
    inventory.push(
      component(
        value(entry, "name"),
        value(entry, "group"),
        value(entry, "version"),
        value(entry, "purl") ?? ref,
        children(first(entry, "licenses")).map(licenseValue)
      )
    )
  }
  return { format: "CycloneDX " + version, components: inventory }
}

function readSbom(source: string) {
  if (source.trimStart().startsWith("<")) return cyclonedxXml(source)
  const doc = record(JSON.parse(source.trim()))
  const cyclonedx = text(doc?.specVersion)
  if (doc?.bomFormat === "CycloneDX" && cyclonedx && /^1\.\d+$/.test(cyclonedx))
    return { format: "CycloneDX " + cyclonedx, components: cyclonedxJson(doc) }

  const spdx = text(doc?.spdxVersion)?.match(/^SPDX-(2\.\d+(?:\.\d+)?)$/)?.[1]
  if (doc && spdx) return { format: "SPDX " + spdx, components: spdxJson(doc) }
  throw new Error("Unsupported SBOM format")
}

function sourceEncoding(bytes: Uint8Array) {
  const [first, second] = bytes
  if ((first === 0xff && second === 0xfe) || (first === 0x3c && second === 0))
    return "utf-16le"
  if ((first === 0xfe && second === 0xff) || (first === 0 && second === 0x3c))
    return "utf-16be"

  // UTF-8 takes precedence for files with a UTF-8 BOM. Otherwise, an
  // ASCII-compatible encoding can identify itself in the XML declaration.
  if (first !== 0x3c || second !== 0x3f) return "utf-8"
  const end = bytes.indexOf(0x3e)
  const declaration = new TextDecoder().decode(bytes.subarray(0, end + 1))
  return (
    /^<\?xml\s[^?]*?\bencoding\s*=\s*(["'])([^"']+)\1/.exec(declaration)?.[2] ??
    "utf-8"
  )
}

export async function readLicenseReportFile(file: Blob) {
  const bytes = new Uint8Array(await file.arrayBuffer())
  const decoder = new TextDecoder(sourceEncoding(bytes), { fatal: true })
  return readLicenseReport(decoder.decode(bytes))
}

export function readLicenseReport(source: string): Report {
  const { format, components } = readSbom(source)
  const missing: Component[] = []
  const byLicense = new Map<string, Component[]>()
  for (const entry of components) {
    if (!entry.licenses.length) missing.push(entry)
    for (const license of entry.licenses) {
      const group = byLicense.get(license)
      if (group) group.push(entry)
      else byLicense.set(license, [entry])
    }
  }

  const groups = Array.from(byLicense, ([license, entries]) => ({
    license,
    components: entries,
  })).sort((left, right) => left.license.localeCompare(right.license))

  return { format, componentCount: components.length, missing, groups }
}
