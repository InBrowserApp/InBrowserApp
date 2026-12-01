import { openArchive } from "@workspace/archive/archive"
import { decodeBinaryXml } from "./binary-xml"

const android = "http://schemas.android.com/apk/res/android"
const manifestName = "AndroidManifest.xml"
const permissionElements = new Set([
  "uses-permission",
  "uses-permission-sdk-23",
  "uses-permission-sdk-m",
])

export type PermissionDeclaration = {
  name: string
  minApi: number | null
  attributes: { name: string; value: string }[]
}

function permissionValue({ localName, value }: Attr) {
  if (localName === "usesPermissionFlags" && Number(value) === 0x10000)
    return "neverForLocation"
  if (localName === "maxSdkVersion" && /^(?:0x[\da-f]+|\d+)$/i.test(value))
    return String(Number(value))
  return value
}

function permissionDeclarations(children: Element[]) {
  const declarations: PermissionDeclaration[] = []
  for (const child of children) {
    if (!permissionElements.has(child.localName)) continue
    const name = child.getAttributeNS(android, "name")
    if (!name) continue
    const attributes = Array.from(child.attributes)
      .filter(
        (attribute) =>
          attribute.namespaceURI === android && attribute.localName !== "name"
      )
      .map((attribute) => ({
        name: attribute.localName,
        value: permissionValue(attribute),
      }))
      .sort((left, right) => (left.name < right.name ? -1 : 1))
    declarations.push({
      name,
      minApi: child.localName === "uses-permission" ? null : 23,
      attributes,
    })
  }
  return declarations
}

function decodeText(bytes: Uint8Array) {
  const encoding =
    bytes[0] === 0xff && bytes[1] === 0xfe
      ? "utf-16le"
      : bytes[0] === 0xfe && bytes[1] === 0xff
        ? "utf-16be"
        : "utf-8"
  return new TextDecoder(encoding, { fatal: true }).decode(bytes)
}

function formatBinaryDocument(document: XMLDocument) {
  function indent(element: Element, depth: number) {
    const children = Array.from(element.childNodes)
    if (
      !children.length ||
      children.some((node) => node.nodeType === Node.TEXT_NODE)
    )
      return
    for (const child of children) {
      element.insertBefore(
        document.createTextNode("\n" + "  ".repeat(depth + 1)),
        child
      )
      if (child instanceof Element) indent(child, depth + 1)
    }
    element.append(document.createTextNode("\n" + "  ".repeat(depth)))
  }
  indent(document.documentElement, 0)
  return (
    '<?xml version="1.0" encoding="utf-8"?>\n' +
    new XMLSerializer().serializeToString(document) +
    "\n"
  )
}

function versionCode(root: Element) {
  const minor = root.getAttributeNS(android, "versionCode")
  const major = root.getAttributeNS(android, "versionCodeMajor")
  if (!major || !minor) return minor
  try {
    // Android PackageInfo.getLongVersionCode combines these two 32-bit fields.
    return (
      (BigInt(major) << 32n) |
      BigInt.asUintN(32, BigInt(minor))
    ).toString()
  } catch {
    return minor
  }
}

function decodeManifest(bytes: Uint8Array) {
  const isBinary = bytes[0] === 3 && bytes[1] === 0
  const text = isBinary ? null : decodeText(bytes)
  const document =
    text === null
      ? decodeBinaryXml(bytes)
      : new DOMParser().parseFromString(text, "application/xml")
  const root = document.documentElement
  if (root.localName !== "manifest") throw new Error("Missing manifest element")
  return { text, document, root }
}

function manifestInfo(root: Element) {
  const children = Array.from(root.children)
  const sdk = children.find((child) => child.localName === "uses-sdk")
  const declarations = permissionDeclarations(children)
  return {
    packageName: root.getAttribute("package"),
    versionName: root.getAttributeNS(android, "versionName"),
    versionCode: versionCode(root),
    minSdk: sdk?.getAttributeNS(android, "minSdkVersion"),
    targetSdk: sdk?.getAttributeNS(android, "targetSdkVersion"),
    declarations,
  }
}

export type ManifestInfo = ReturnType<typeof manifestInfo>

function normalizeXmlEncoding(text: string) {
  if (!/^<\?xml[ \t\r\n]/.test(text)) return text
  const end = text.indexOf("?>", 6)
  if (end === -1) return text
  const declaration = text.slice(0, end)
  return (
    declaration.replace(
      /(\bencoding[ \t\r\n]*=[ \t\r\n]*)["'][A-Za-z0-9._-]+["']/,
      '$1"utf-8"'
    ) + text.slice(end)
  )
}

export function readManifestBytes(bytes: Uint8Array) {
  const { root, text, document } = decodeManifest(bytes)
  const info = manifestInfo(root)
  return {
    ...info,
    permissions: [...new Set(info.declarations.map(({ name }) => name))],
    xml:
      text === null
        ? formatBinaryDocument(document)
        : normalizeXmlEncoding(text),
  }
}

async function isZip(file: File) {
  const prefix = new Uint8Array(await file.slice(0, 4).arrayBuffer())
  return prefix[0] === 0x50 && prefix[1] === 0x4b
}

async function readApkManifest(file: File) {
  const archive = await openArchive(file)
  try {
    if (
      !archive.entries.some(
        (entry) => entry.kind === "file" && entry.path === manifestName
      )
    )
      return null
    const manifest = await archive.readEntry(manifestName)
    return new Uint8Array(await manifest.arrayBuffer())
  } finally {
    await archive.dispose()
  }
}

export async function openManifest(file: File) {
  const bytes = (await isZip(file))
    ? await readApkManifest(file)
    : new Uint8Array(await file.arrayBuffer())
  return bytes ? readManifestBytes(bytes) : null
}

export async function openApkInfo(file: File) {
  if (!(await isZip(file))) throw new Error("Expected an Android APK archive")
  const bytes = await readApkManifest(file)
  return bytes ? manifestInfo(decodeManifest(bytes).root) : null
}
