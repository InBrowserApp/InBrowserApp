import type { Key } from "openpgp"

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

async function readMaterial(input: File | string) {
  if (typeof input === "string") return input.trim()
  const bytes = new Uint8Array(await input.arrayBuffer())
  const prefix = decoder.decode(bytes.subarray(0, 256)).trimStart()
  return prefix.startsWith("-----BEGIN PGP ")
    ? decoder.decode(bytes).trim()
    : bytes
}

async function readDetached(pgp: OpenPgp, input: File) {
  try {
    const material = await readMaterial(input)
    const signature = await (typeof material === "string"
      ? pgp.readSignature({ armoredSignature: material })
      : pgp.readSignature({ binarySignature: material }))
    if (
      !signature.packets.length ||
      signature.packets.some(
        (packet) =>
          packet.signatureType !== pgp.enums.signature.binary &&
          packet.signatureType !== pgp.enums.signature.text
      )
    ) {
      throw new Error("Expected detached document signature packets")
    }
    return signature
  } catch {
    throw new SignatureInputError("invalidSignature")
  }
}

async function readPublicKeys(
  pgp: OpenPgp,
  input: File | string
): Promise<Key[]> {
  try {
    const material = await readMaterial(input)
    const keys = await (typeof material === "string"
      ? pgp.readKeys({ armoredKeys: material })
      : pgp.readKeys({ binaryKeys: material }))
    if (keys.some((key) => key.isPrivate()))
      throw new Error("Expected public keys")
    return keys
  } catch {
    throw new SignatureInputError("invalidKey")
  }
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
