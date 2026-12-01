import type { Key, SignaturePacket } from "openpgp"

type OpenPgp = typeof import("openpgp")
type InputError = "invalidSignature" | "invalidKey"

export class SignatureInputError extends Error {
  constructor(readonly code: InputError) {
    super(code)
  }
}

export type SignatureCheck = {
  status: "valid" | "unknownKey" | "invalid"
  keyId: string
  fingerprint?: string
  textMode: boolean
}

type VerificationInput = {
  file: File
  signature: File
  publicKey: File | string
}

const decoder = new TextDecoder()
const signatureHeader = /^[\t ]*-----BEGIN PGP SIGNATURE-----[\t \r]*$/gm
const keyHeader =
  /^[\t ]*-----BEGIN PGP (?:PUBLIC|PRIVATE) KEY BLOCK-----[\t \r]*$/gm

function armorSections(text: string, header: RegExp) {
  const value = text.trim()
  const starts = [...value.matchAll(header)]
  return starts.map((match, index) =>
    value.slice(match.index, starts[index + 1]?.index).trim()
  )
}

async function readMaterial(input: File | string, header: RegExp) {
  if (typeof input === "string") return armorSections(input, header)
  const bytes = new Uint8Array(await input.arrayBuffer())
  const sections = armorSections(decoder.decode(bytes), header)
  return sections.length ? sections : bytes
}

async function readDetached(pgp: OpenPgp, input: File) {
  try {
    const material = await readMaterial(input, signatureHeader)
    const signatures = Array.isArray(material)
      ? await Promise.all(
          material.map((armoredSignature) =>
            pgp.readSignature({ armoredSignature })
          )
        )
      : [await pgp.readSignature({ binarySignature: material })]
    const packets = new pgp.PacketList<SignaturePacket>()
    for (const signature of signatures) packets.push(...signature.packets)
    if (
      !packets.length ||
      packets.some(
        (packet) =>
          packet.signatureType !== pgp.enums.signature.binary &&
          packet.signatureType !== pgp.enums.signature.text
      )
    ) {
      throw new Error("Expected detached document signature packets")
    }
    return new pgp.Signature(packets)
  } catch {
    throw new SignatureInputError("invalidSignature")
  }
}

async function readPublicKeys(
  pgp: OpenPgp,
  input: File | string
): Promise<Key[]> {
  let keys: Key[]
  try {
    const material = await readMaterial(input, keyHeader)
    keys = Array.isArray(material)
      ? (
          await Promise.all(
            material.map((armoredKeys) => pgp.readKeys({ armoredKeys }))
          )
        ).flat()
      : await pgp.readKeys({ binaryKeys: material })
  } catch {
    throw new SignatureInputError("invalidKey")
  }
  if (!keys.length || keys.some((key) => key.isPrivate()))
    throw new SignatureInputError("invalidKey")
  return keys
}

export async function verifyFileSignature(
  { file, signature, publicKey }: VerificationInput,
  signal: AbortSignal
): Promise<SignatureCheck[]> {
  const pgp = await import("openpgp")
  signal.throwIfAborted()
  const detached = await readDetached(pgp, signature)
  const keys = await readPublicKeys(pgp, publicKey)
  signal.throwIfAborted()

  const message = await pgp.createMessage({ binary: file.stream() })
  const result = await pgp.verify({
    message,
    signature: detached,
    verificationKeys: keys,
    format: "binary",
  })
  const statuses = Promise.allSettled(
    result.signatures.map((signature) => signature.verified)
  )
  // Drain the returned stream as the signature checks consume the original file.
  await result.data.pipeTo(new WritableStream(), { signal })
  const outcomes = await statuses
  signal.throwIfAborted()
  return result.signatures.map(({ keyID }, index) => {
    const key = keys.find((candidate) => candidate.getKeys(keyID).length > 0)
    const status = key
      ? outcomes[index]!.status === "fulfilled"
        ? "valid"
        : "invalid"
      : "unknownKey"
    return {
      status,
      keyId: keyID.toHex().toUpperCase(),
      fingerprint:
        key && status === "valid"
          ? key.getFingerprint().toUpperCase()
          : undefined,
      textMode:
        detached.packets[index]!.signatureType === pgp.enums.signature.text,
    }
  })
}
