import { getPublicKeyAsync } from "@noble/ed25519"
import { ml_dsa44 } from "@noble/post-quantum/ml-dsa.js"

import {
  DEFAULT_ECDSA_CURVE,
  DEFAULT_RSA_KEY_SIZE,
  isEcdsaCurve,
  isRsaKeySize,
  type EcdsaCurve,
  type RsaKeySize,
  type SshKeyAlgorithm,
} from "./key-options"
import {
  buildOpenSshPrivateKey,
  type KeygenCrypto,
} from "./openssh-private-key"
import {
  base64UrlToBytes,
  bytesToBase64,
  concatBytes,
  encodeBytes,
  encodeMpint,
  encodeString,
  toArrayBuffer,
} from "./ssh-wire"

type SshKeyGenerationOptions = Readonly<{
  algorithm: SshKeyAlgorithm
  comment?: string
  rsaKeySize?: RsaKeySize
  ecdsaCurve?: EcdsaCurve
  passphrase?: string
}>

type SshKeyPair = Readonly<{
  algorithm: SshKeyAlgorithm
  keyType: string
  bits?: number
  comment: string
  publicKey: string
  privateKey: string
  fingerprintSha256: string
  encrypted: boolean
}>

type SshKeygenRuntime = Readonly<{ crypto?: KeygenCrypto }>

type KeyMaterial = Pick<SshKeyPair, "keyType" | "bits"> & {
  publicFields: Uint8Array
  privateFields: Uint8Array
}

async function generateSshKeyPair(
  options: SshKeyGenerationOptions,
  runtime: SshKeygenRuntime = {}
): Promise<SshKeyPair> {
  const crypto = runtime.crypto ?? globalThis.crypto
  if (!crypto?.subtle || typeof crypto.getRandomValues !== "function") {
    throw new Error("WEB_CRYPTO_UNAVAILABLE")
  }

  const passphrase = options.passphrase ?? ""
  if (passphrase.includes("\0")) {
    throw new Error("INVALID_PASSPHRASE")
  }

  const material = await generateKeyMaterial(options, crypto)
  const { keyType, bits } = material
  const comment = (options.comment ?? "").trim().replace(/\s+/gu, " ")
  const publicBlob = concatBytes(encodeString(keyType), material.publicFields)
  const privateBlob = concatBytes(
    encodeString(keyType),
    material.privateFields,
    encodeString(comment)
  )

  try {
    const privateKey = await buildOpenSshPrivateKey(
      publicBlob,
      privateBlob,
      passphrase,
      crypto
    )
    const digest = await crypto.subtle.digest(
      "SHA-256",
      toArrayBuffer(publicBlob)
    )

    return {
      algorithm: options.algorithm,
      keyType,
      bits,
      comment,
      publicKey: [keyType, bytesToBase64(publicBlob), comment]
        .filter(Boolean)
        .join(" "),
      privateKey,
      fingerprintSha256: `SHA256:${bytesToBase64(new Uint8Array(digest)).replace(/=+$/u, "")}`,
      encrypted: passphrase.length > 0,
    }
  } finally {
    privateBlob.fill(0)
    material.privateFields.fill(0)
  }
}

function generateKeyMaterial(
  options: SshKeyGenerationOptions,
  crypto: KeygenCrypto
) {
  switch (options.algorithm) {
    case "ed25519":
      return generateEd25519(crypto)
    case "rsa":
      return generateRsa(
        options.rsaKeySize ?? DEFAULT_RSA_KEY_SIZE,
        crypto.subtle
      )
    case "ecdsa":
      return generateEcdsa(
        options.ecdsaCurve ?? DEFAULT_ECDSA_CURVE,
        crypto.subtle
      )
    case "mldsa44-ed25519":
      return generateHybrid(crypto)
    default:
      throw new Error("UNSUPPORTED_ALGORITHM")
  }
}

async function generateEd25519(crypto: KeygenCrypto): Promise<KeyMaterial> {
  const seed = crypto.getRandomValues(new Uint8Array(32))
  try {
    const publicKey = await getPublicKeyAsync(seed)
    const publicFields = encodeBytes(publicKey)
    return {
      keyType: "ssh-ed25519",
      bits: 256,
      publicFields,
      privateFields: concatBytes(
        publicFields,
        encodeBytes(concatBytes(seed, publicKey))
      ),
    }
  } finally {
    seed.fill(0)
  }
}

async function generateRsa(
  bits: RsaKeySize,
  subtle: SubtleCrypto
): Promise<KeyMaterial> {
  if (!isRsaKeySize(bits)) {
    throw new Error("INVALID_RSA_KEY_SIZE")
  }

  const keyPair = await subtle.generateKey(
    {
      name: "RSASSA-PKCS1-v1_5",
      modulusLength: bits,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: "SHA-256",
    },
    true,
    ["sign", "verify"]
  )
  const jwk = await subtle.exportKey("jwk", keyPair.privateKey)
  const exponent = encodeJwkMpint(jwk.e)
  const modulus = encodeJwkMpint(jwk.n)

  return {
    keyType: "ssh-rsa",
    bits,
    publicFields: concatBytes(exponent, modulus),
    privateFields: concatBytes(
      modulus,
      exponent,
      encodeJwkMpint(jwk.d),
      encodeJwkMpint(jwk.qi),
      encodeJwkMpint(jwk.p),
      encodeJwkMpint(jwk.q)
    ),
  }
}

async function generateEcdsa(
  curve: EcdsaCurve,
  subtle: SubtleCrypto
): Promise<KeyMaterial> {
  if (!isEcdsaCurve(curve)) {
    throw new Error("INVALID_ECDSA_CURVE")
  }

  const keyPair = await subtle.generateKey(
    { name: "ECDSA", namedCurve: curve },
    true,
    ["sign", "verify"]
  )
  const jwk = await subtle.exportKey("jwk", keyPair.privateKey)
  const bits = Number(curve.slice(2))
  const sshCurve = `nistp${bits}`
  const publicFields = concatBytes(
    encodeString(sshCurve),
    encodeBytes(
      concatBytes(new Uint8Array([4]), readJwkBytes(jwk.x), readJwkBytes(jwk.y))
    )
  )

  return {
    keyType: `ecdsa-sha2-${sshCurve}`,
    bits,
    publicFields,
    privateFields: concatBytes(publicFields, encodeJwkMpint(jwk.d)),
  }
}

async function generateHybrid(crypto: KeygenCrypto): Promise<KeyMaterial> {
  const mldsaSeed = crypto.getRandomValues(new Uint8Array(32))
  const ed25519Seed = crypto.getRandomValues(new Uint8Array(32))

  try {
    const mldsa = ml_dsa44.keygen(mldsaSeed)
    mldsa.secretKey.fill(0)
    const ed25519PublicKey = await getPublicKeyAsync(ed25519Seed)
    const publicFields = encodeBytes(
      concatBytes(mldsa.publicKey, ed25519PublicKey)
    )

    // OpenSSH 10.6 serializes the composite secret as the two seeds.
    return {
      keyType: "ssh-mldsa44-ed25519",
      publicFields,
      privateFields: concatBytes(
        publicFields,
        encodeBytes(concatBytes(mldsaSeed, ed25519Seed))
      ),
    }
  } finally {
    mldsaSeed.fill(0)
    ed25519Seed.fill(0)
  }
}

function readJwkBytes(value: string | undefined) {
  if (!value) {
    throw new Error("INVALID_JWK")
  }

  return base64UrlToBytes(value)
}

function encodeJwkMpint(value: string | undefined) {
  return encodeMpint(readJwkBytes(value))
}

export { generateSshKeyPair }
export type { SshKeyGenerationOptions, SshKeyPair, SshKeygenRuntime }
