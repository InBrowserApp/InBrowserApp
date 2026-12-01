import { fitDownloadName } from "@workspace/ui/lib/fit-download-name"
import { armor, Decrypter, Encrypter } from "age-encryption"

export type Mode = "encrypt" | "decrypt"
export type Credential =
  | { kind: "passphrase"; value: string }
  | { kind: "keys"; value: string | File }

export type AgeRequest = { mode: Mode; file: File; credential: Credential }
export type AgeError =
  | "invalidRecipient"
  | "invalidIdentity"
  | "needsPassphrase"
  | "needsKey"
  | "workFactor"
  | "encryptFailed"
  | "decryptFailed"

export type AgeResult = { name: string; blob: Blob }
export type AgeResponse =
  | { kind: "done"; result: AgeResult }
  | { kind: "error"; error: AgeError }

class AgeInputError extends Error {
  constructor(readonly code: AgeError) {
    super(code)
  }
}

const maxWorkFactor = 18
const armorHeader = "-----BEGIN AGE ENCRYPTED FILE-----"
const binaryHeader = "age-encryption.org/v1\n"
const maxArmorWhitespace = 1024

async function keyLines(input: string | File) {
  const value = typeof input === "string" ? input : await input.text()
  return new Set(
    value
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line !== "" && !line.startsWith("#"))
  )
}

async function configureKeys(
  input: string | File,
  error: "invalidIdentity" | "invalidRecipient",
  add: (key: string) => void
) {
  try {
    const keys = await keyLines(input)
    if (!keys.size) throw new Error("Expected age keys")
    keys.forEach(add)
  } catch {
    throw new AgeInputError(error)
  }
}

async function encrypt(file: File, credential: Credential) {
  const encrypter = new Encrypter()
  if (credential.kind === "passphrase") {
    encrypter.setScryptWorkFactor(maxWorkFactor)
    encrypter.setPassphrase(credential.value)
  } else {
    await configureKeys(credential.value, "invalidRecipient", (key) => {
      if (key.startsWith("age1tag"))
        throw new Error("Expected a native recipient")
      encrypter.addRecipient(key)
    })
  }
  return encrypter.encrypt(file.stream())
}

async function decrypt(file: File, credential: Credential) {
  const decrypter = new Decrypter()
  decrypter.addIdentity({
    unwrapFileKey(stanzas) {
      const scrypt = stanzas.find(({ args }) => args[0] === "scrypt")
      if (scrypt && credential.kind === "keys")
        throw new AgeInputError("needsPassphrase")
      if (!scrypt && credential.kind === "passphrase")
        throw new AgeInputError("needsKey")
      if (scrypt && Number(scrypt.args[2]) > maxWorkFactor)
        throw new AgeInputError("workFactor")
      return null
    },
  })
  if (credential.kind === "passphrase") {
    decrypter.addPassphrase(credential.value)
  } else {
    await configureKeys(credential.value, "invalidIdentity", (key) =>
      decrypter.addIdentity(key)
    )
  }

  // Include the leading whitespace accepted by the age command-line decoder.
  const header = await file
    .slice(0, maxArmorWhitespace + armorHeader.length)
    .text()
  const armored = header.trimStart().startsWith(armorHeader)
  if (!armored && !header.startsWith(binaryHeader))
    throw new Error("Expected an age file")
  const encrypted = armored
    ? new Blob([new Uint8Array(armor.decode(await file.text()))]).stream()
    : file.stream()
  return decrypter.decrypt(encrypted)
}

function outputName(mode: Mode, name: string) {
  if (mode === "decrypt") {
    const basename = name.replace(/(?:\.age(?:\.asc)?|\.asc)$/i, "")
    if (basename && basename !== name) return fitDownloadName(basename)
  }
  const suffix = mode === "encrypt" ? ".age" : ".decrypted"
  return fitDownloadName(name, suffix.length) + suffix
}

export async function processAgeFile({
  mode,
  file,
  credential,
}: AgeRequest): Promise<AgeResponse> {
  try {
    const output = await (mode === "encrypt"
      ? encrypt(file, credential)
      : decrypt(file, credential))
    // Wait for the final authenticated chunk before exposing any decrypted bytes.
    const blob = await new Response(output, {
      headers: { "Content-Type": "application/octet-stream" },
    }).blob()
    return { kind: "done", result: { name: outputName(mode, file.name), blob } }
  } catch (error) {
    return {
      kind: "error",
      error:
        error instanceof AgeInputError
          ? error.code
          : mode === "encrypt"
            ? "encryptFailed"
            : "decryptFailed",
    }
  }
}
