import protobuf from "protobufjs/minimal.js"

const android = "http://schemas.android.com/apk/res/android"
const { Reader } = protobuf
type Reader = InstanceType<typeof Reader>

// AAPT2 serializes bundle manifests using aapt.pb.XmlNode in Resources.proto.
function readFields(
  bytes: Uint8Array,
  fields: Record<number, (reader: Reader) => void>
) {
  const reader = new Reader(bytes)
  while (reader.pos < reader.len) {
    const tag = reader.uint32()
    const field = fields[tag]
    if (field) field(reader)
    else reader.skipType(tag & 7)
  }
}

function readCompiledValue(bytes: Uint8Array) {
  let value: string | undefined
  const stringValue = (reader: Reader) =>
    readFields(reader.bytes(), { 10: (part) => (value = part.string()) })
  readFields(bytes, {
    10: (reader) =>
      readFields(reader.bytes(), {
        16: (part) => (value = "@0x" + part.uint32().toString(16)),
        26: (part) => (value = "@" + part.string().replace(/^@/, "")),
      }),
    18: stringValue,
    26: stringValue,
    58: (reader) =>
      readFields(reader.bytes(), {
        48: (part) => (value = String(part.int32())),
        56: (part) => (value = String(part.uint32())),
      }),
  })
  return value
}

function readAttribute(bytes: Uint8Array) {
  let namespace = ""
  let name = ""
  let raw: string | undefined
  let compiled: Uint8Array | undefined
  readFields(bytes, {
    10: (reader) => (namespace = reader.string()),
    18: (reader) => (name = reader.string()),
    26: (reader) => (raw = reader.string()),
    50: (reader) => (compiled = reader.bytes()),
  })
  return {
    name,
    namespace,
    value: raw || (compiled && readCompiledValue(compiled)),
  }
}

function readElement(bytes: Uint8Array) {
  let name = ""
  const attributes = new Map<string, string>()
  const children: Uint8Array[] = []
  readFields(bytes, {
    26: (reader) => (name = reader.string()),
    34: (reader) => {
      const attribute = readAttribute(reader.bytes())
      if (attribute.value !== undefined)
        attributes.set(
          attribute.namespace + "|" + attribute.name,
          attribute.value
        )
    },
    42: (reader) => children.push(reader.bytes()),
  })
  return { name, attributes, children }
}

function readNode(bytes: Uint8Array) {
  let element: ReturnType<typeof readElement> | undefined
  readFields(bytes, { 10: (reader) => (element = readElement(reader.bytes())) })
  return element
}

function longVersionCode(minor: string | undefined, major: string | undefined) {
  if (!major || !minor) return minor
  if (!/^-?\d+$/.test(minor) || !/^\d+$/.test(major)) return minor
  return ((BigInt(major) << 32n) | BigInt.asUintN(32, BigInt(minor))).toString()
}

export function readManifest(bytes: Uint8Array) {
  const root = readNode(bytes)
  const packageName = root?.attributes.get("|package")
  if (root?.name !== "manifest" || !packageName)
    throw new Error("Missing Android base manifest")

  const sdk = root.children
    .map(readNode)
    .find((element) => element?.name === "uses-sdk")
  const get = (name: string) => root.attributes.get(android + "|" + name)
  return {
    packageName,
    versionName: get("versionName"),
    versionCode: longVersionCode(get("versionCode"), get("versionCodeMajor")),
    minSdk: sdk?.attributes.get(android + "|minSdkVersion"),
    targetSdk: sdk?.attributes.get(android + "|targetSdkVersion"),
  }
}
