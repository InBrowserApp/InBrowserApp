// @vitest-environment node
import {
  armor,
  Encrypter,
  generateHybridIdentity,
  generateX25519Identity,
  identityToRecipient,
} from "age-encryption"
import { beforeAll, describe, expect, it, vi } from "vitest"

import { processAgeFile, type AgeResult } from "./operation"

const bytes = Uint8Array.from({ length: 140_212 }, (_, index) => index % 253)
const file = new File([bytes], "report.bin")
const phrase = "  example-only-sailboat-packet  "
let identity: string
let hybridIdentity: string
let recipient: string
let hybridRecipient: string

beforeAll(async () => {
  identity = await generateX25519Identity()
  hybridIdentity = await generateHybridIdentity()
  recipient = await identityToRecipient(identity)
  hybridRecipient = await identityToRecipient(hybridIdentity)
})

async function produce(blob: Blob, identity: string, name = "report.bin.age") {
  return processAgeFile({
    mode: "decrypt",
    file: new File([blob], name),
    credential: { kind: "keys", value: identity },
  })
}

async function ready(
  response: ReturnType<typeof processAgeFile>
): Promise<AgeResult> {
  const result = await response
  if (result.kind !== "done") throw new Error(result.error)
  return result.result
}

describe("age file operations", () => {
  it("round-trips streamed file bytes through native and hybrid recipients", async () => {
    const { blob, name } = await ready(
      processAgeFile({
        mode: "encrypt",
        file,
        credential: {
          kind: "keys",
          value: new File(
            [
              `# Recipients\r\n${recipient}\r\n\r\n${hybridRecipient}\r\n${recipient}`,
            ],
            "recipients.txt"
          ),
        },
      })
    )
    expect(name).toBe("report.bin.age")
    for (const key of [identity, hybridIdentity]) {
      const result = await ready(produce(blob, key))
      expect(result.name).toBe("report.bin")
      expect(
        Buffer.compare(new Uint8Array(await result.blob.arrayBuffer()), bytes)
      ).toBe(0)
    }
  })

  it("decrypts ASCII armor with CLI-compatible leading whitespace and an identity file", async () => {
    const encrypter = new Encrypter()
    encrypter.addRecipient(recipient)
    const input = new File(
      ["\n".repeat(1024), armor.encode(await encrypter.encrypt(bytes))],
      "report.bin.age.asc"
    )
    const result = await ready(
      processAgeFile({
        mode: "decrypt",
        file: input,
        credential: {
          kind: "keys",
          value: new File([`# identity\n${identity}\n`], "identity.txt"),
        },
      })
    )
    expect(result.name).toBe("report.bin")
    expect(
      Buffer.compare(new Uint8Array(await result.blob.arrayBuffer()), bytes)
    ).toBe(0)
  })

  it("keeps downloadable filenames within the filesystem limit after adding a suffix", async () => {
    const longName = `${"🚀".repeat(62)}abc.bin`
    const source = new File([bytes], longName)
    expect(new TextEncoder().encode(longName)).toHaveLength(255)
    const encrypted = await ready(
      processAgeFile({
        mode: "encrypt",
        file: source,
        credential: { kind: "keys", value: recipient },
      })
    )
    expect(encrypted.name).toBe(`${"🚀".repeat(59)}.bin.age`)
    expect(new TextEncoder().encode(encrypted.name).length).toBeLessThanOrEqual(
      244
    )
    const decrypted = await ready(produce(encrypted.blob, identity, longName))
    expect(decrypted.name).toMatch(/\.bin\.decrypted$/)
    expect(new TextEncoder().encode(decrypted.name).length).toBeLessThanOrEqual(
      244
    )
    expect(
      Buffer.compare(new Uint8Array(await decrypted.blob.arrayBuffer()), bytes)
    ).toBe(0)
  })

  it("requests the age CLI's default passphrase cost and preserves whitespace in a passphrase", async () => {
    const credential = { kind: "passphrase", value: phrase } as const
    const setCost = Encrypter.prototype.setScryptWorkFactor
    // The full default-cost round trip is checked against the uninstrumented CLI.
    const cost = vi
      .spyOn(Encrypter.prototype, "setScryptWorkFactor")
      .mockImplementation(function (this: Encrypter) {
        setCost.call(this, 4)
      })
    let blob: Blob
    try {
      const result = await ready(
        processAgeFile({ mode: "encrypt", file, credential })
      )
      blob = result.blob
      expect(cost).toHaveBeenCalledWith(18)
    } finally {
      cost.mockRestore()
    }
    const result = await ready(
      processAgeFile({
        mode: "decrypt",
        file: new File([blob], "renamed"),
        credential,
      })
    )
    expect(result.name).toBe("renamed.decrypted")
    expect(
      Buffer.compare(new Uint8Array(await result.blob.arrayBuffer()), bytes)
    ).toBe(0)
  })

  it("reports method mismatches and rejects a work factor above the browser limit", async () => {
    const keyed = new Encrypter()
    keyed.addRecipient(recipient)
    const protectedFile = new File(
      [new Uint8Array(await keyed.encrypt(bytes))],
      "keyed.age"
    )
    const credential = { kind: "passphrase", value: phrase } as const
    expect(
      await processAgeFile({ mode: "decrypt", file: protectedFile, credential })
    ).toEqual({ kind: "error", error: "needsKey" })

    const passphrase = new Encrypter()
    passphrase.setScryptWorkFactor(1)
    passphrase.setPassphrase(phrase)
    const data = new Uint8Array(await passphrase.encrypt(bytes))
    expect(await produce(new Blob([data]), identity)).toEqual({
      kind: "error",
      error: "needsPassphrase",
    })
    const headerEnd = data.indexOf(10, data.indexOf(10) + 1)
    const highCost = new TextDecoder()
      .decode(data.slice(0, headerEnd))
      .replace(/ 1$/, " 19")
    const capped = new File([highCost, data.slice(headerEnd)], "cost.age")
    expect(
      await processAgeFile({ mode: "decrypt", file: capped, credential })
    ).toEqual({ kind: "error", error: "workFactor" })
    expect(
      await processAgeFile({
        mode: "decrypt",
        file: new File([data], "pass.age"),
        credential: { kind: "passphrase", value: "wrong" },
      })
    ).toEqual({ kind: "error", error: "decryptFailed" })
  })

  it("discards all output when an encrypted payload is changed or the recipient is wrong", async () => {
    expect(await produce(new Blob([bytes]), identity)).toEqual({
      kind: "error",
      error: "decryptFailed",
    })
    const encrypter = new Encrypter()
    encrypter.addRecipient(recipient)
    const ciphertext = new Uint8Array(await encrypter.encrypt(bytes))
    expect(await produce(new Blob([ciphertext]), hybridIdentity)).toEqual({
      kind: "error",
      error: "decryptFailed",
    })
    ciphertext[ciphertext.length - 1] = ciphertext.at(-1)! ^ 1
    expect(await produce(new Blob([ciphertext]), identity)).toEqual({
      kind: "error",
      error: "decryptFailed",
    })
  })

  it("reports invalid keys separately from file processing failures", async () => {
    for (const value of [
      "not an age recipient",
      "# comments only",
      "age1tag1sample",
    ]) {
      expect(
        await processAgeFile({
          mode: "encrypt",
          file,
          credential: { kind: "keys", value },
        })
      ).toEqual({ kind: "error", error: "invalidRecipient" })
    }
    expect(
      await produce(new Blob(["anything"]), "not an age secret key")
    ).toEqual({ kind: "error", error: "invalidIdentity" })
    const unreadable = new File([bytes], "unreadable")
    vi.spyOn(unreadable, "stream").mockImplementation(() => {
      throw new Error("read failed")
    })
    expect(
      await processAgeFile({
        mode: "encrypt",
        file: unreadable,
        credential: { kind: "keys", value: recipient },
      })
    ).toEqual({ kind: "error", error: "encryptFailed" })
  })
})
