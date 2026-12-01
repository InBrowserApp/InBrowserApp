import bcrypt from "bcrypt-pbkdf"

import {
  addOpenSshPadding,
  concatBytes,
  encodeBytes,
  encodeString,
  encodeUint32,
  textBytes,
  toArrayBuffer,
  wrapPem,
} from "./ssh-wire"

type KeygenCrypto = Pick<Crypto, "getRandomValues" | "subtle">

const KDF_ROUNDS = 32
const AES_KEY_LENGTH = 32
const AES_BLOCK_SIZE = 16

async function buildOpenSshPrivateKey(
  publicBlob: Uint8Array,
  privateBlob: Uint8Array,
  passphrase: string,
  crypto: KeygenCrypto
) {
  const checkint = crypto.getRandomValues(new Uint8Array(4))
  const privateSection = addOpenSshPadding(
    concatBytes(checkint, checkint, privateBlob),
    passphrase ? AES_BLOCK_SIZE : 8
  )

  try {
    const { cipher, kdf, kdfOptions, keyBytes } = passphrase
      ? await encryptPrivateSection(privateSection, passphrase, crypto)
      : {
          cipher: "none",
          kdf: "none",
          kdfOptions: new Uint8Array(),
          keyBytes: privateSection,
        }

    return wrapPem(
      "OPENSSH PRIVATE KEY",
      concatBytes(
        textBytes("openssh-key-v1\0"),
        encodeString(cipher),
        encodeString(kdf),
        encodeBytes(kdfOptions),
        encodeUint32(1),
        encodeBytes(publicBlob),
        encodeBytes(keyBytes)
      )
    )
  } finally {
    privateSection.fill(0)
  }
}

async function encryptPrivateSection(
  privateSection: Uint8Array,
  passphrase: string,
  crypto: KeygenCrypto
) {
  const password = textBytes(passphrase)
  const salt = crypto.getRandomValues(new Uint8Array(16))
  const derived = new Uint8Array(AES_KEY_LENGTH + AES_BLOCK_SIZE)

  try {
    if (
      bcrypt.pbkdf(
        password,
        password.length,
        salt,
        salt.length,
        derived,
        derived.length,
        KDF_ROUNDS
      ) !== 0
    ) {
      throw new Error("PRIVATE_KEY_ENCRYPTION_FAILED")
    }

    const key = await crypto.subtle.importKey(
      "raw",
      derived.subarray(0, AES_KEY_LENGTH),
      "AES-CTR",
      false,
      ["encrypt"]
    )
    const encrypted = await crypto.subtle.encrypt(
      {
        name: "AES-CTR",
        counter: derived.subarray(AES_KEY_LENGTH),
        length: 128,
      },
      key,
      toArrayBuffer(privateSection)
    )

    return {
      cipher: "aes256-ctr",
      kdf: "bcrypt",
      kdfOptions: concatBytes(encodeBytes(salt), encodeUint32(KDF_ROUNDS)),
      keyBytes: new Uint8Array(encrypted),
    }
  } finally {
    password.fill(0)
    derived.fill(0)
  }
}

export { buildOpenSshPrivateKey }
export type { KeygenCrypto }
