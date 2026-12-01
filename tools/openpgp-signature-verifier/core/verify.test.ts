// @vitest-environment node
import { beforeAll, describe, expect, it } from "vitest"
import {
  createMessage,
  generateKey,
  PacketList,
  sign,
  Signature,
  type SignaturePacket,
} from "openpgp"

import { verifyFileSignature } from "./verify"

const bytes = Uint8Array.from({ length: 135_000 }, (_, index) => index % 251)
const data = new File([bytes], "release.bin")
const asFile = (value: string | Uint8Array, name: string) =>
  new File([typeof value === "string" ? value : new Uint8Array(value)], name)
const controller = () => new AbortController()
const testKey = (name: string) =>
  generateKey({
    type: "ecc",
    curve: "ed25519Legacy",
    userIDs: [{ name }],
    format: "object",
  })

let publisher: Awaited<ReturnType<typeof testKey>>
let other: Awaited<ReturnType<typeof testKey>>
let armoredSignature: File
let binarySignature: File

beforeAll(async () => {
  publisher = await testKey("Release")
  other = await testKey("Alternate")
  const message = await createMessage({ binary: bytes })
  armoredSignature = asFile(
    await sign({ message, signingKeys: publisher.privateKey, detached: true }),
    "release.bin.asc"
  )
  binarySignature = asFile(
    await sign({
      message,
      signingKeys: publisher.privateKey,
      detached: true,
      format: "binary",
    }),
    "release.bin.sig"
  )
})

describe("verifyFileSignature", () => {
  it("verifies armored signatures and public keys, streaming file bytes", async () => {
    const result = await verifyFileSignature(
      {
        file: data,
        signature: armoredSignature,
        publicKey: " " + publisher.publicKey.armor(),
      },
      controller().signal
    )
    expect(result).toEqual([
      {
        status: "valid",
        keyId: publisher.publicKey.getKeyID().toHex().toUpperCase(),
        fingerprint: publisher.publicKey.getFingerprint().toUpperCase(),
        textMode: false,
      },
    ])
  })

  it("verifies files with binary signatures and keys and flags file changes", async () => {
    const publicKey = asFile(publisher.publicKey.write(), "publisher.gpg")
    const inputs = { file: data, signature: binarySignature, publicKey }
    expect(
      await verifyFileSignature(inputs, controller().signal)
    ).toMatchObject([{ status: "valid" }])
    expect(
      await verifyFileSignature(
        { ...inputs, file: new File(["changed"], "release.bin") },
        controller().signal
      )
    ).toMatchObject([{ status: "invalid" }])
  })

  it("returns a result per detached signature with the matching keys", async () => {
    const message = await createMessage({ binary: bytes })
    const combined = await sign({
      message,
      signingKeys: [publisher.privateKey, other.privateKey],
      detached: true,
      format: "binary",
    })
    const signature = asFile(combined, "all.sig")
    const result = await verifyFileSignature(
      {
        file: data,
        signature,
        publicKey: asFile(publisher.publicKey.armor(), "publisher.asc"),
      },
      controller().signal
    )
    expect(result).toMatchObject([
      { status: "valid" },
      { status: "unknownKey" },
    ])
  })

  it("loads multiple armored signatures and publisher keys, with or without bundle prose", async () => {
    const secondSignature = await sign({
      message: await createMessage({ binary: bytes }),
      signingKeys: other.privateKey,
      detached: true,
    })
    const signature = asFile(
      (await armoredSignature.text()) + "\n" + secondSignature,
      "release.asc"
    )
    const firstKey = publisher.publicKey.armor()
    const secondKey = other.publicKey.armor()
    for (const publicKey of [
      firstKey + "\n" + secondKey,
      asFile(
        "Release signing keys\n\n" + firstKey + "\nOther signer\n" + secondKey,
        "KEYS"
      ),
    ]) {
      const checks = await verifyFileSignature(
        { file: data, signature, publicKey },
        controller().signal
      )
      expect(checks.map(({ status }) => status)).toEqual(["valid", "valid"])
    }
  })

  it("reports text-mode newline normalization", async () => {
    const message = await createMessage({ text: "one\ntwo\n" })
    const signature = asFile(
      await sign({
        message,
        signingKeys: publisher.privateKey,
        detached: true,
      }),
      "release.txt.asc"
    )
    expect(
      await verifyFileSignature(
        {
          file: new File(["one\r\ntwo\r\n"], "release.txt"),
          signature,
          publicKey: publisher.publicKey.armor(),
        },
        controller().signal
      )
    ).toMatchObject([{ status: "valid", textMode: true }])
  })

  it("rejects malformed, empty and unrelated signature packets", async () => {
    const packets = new PacketList<SignaturePacket>()
    packets.push(publisher.publicKey.users[0]!.selfCertifications[0]!)
    for (const signature of [
      new File([], "empty.sig"),
      asFile("invalid signature", "invalid.sig"),
      asFile(new Signature(packets).armor(), "certification.asc"),
    ]) {
      await expect(
        verifyFileSignature(
          { file: data, signature, publicKey: publisher.publicKey.armor() },
          controller().signal
        )
      ).rejects.toMatchObject({ code: "invalidSignature" })
    }
  })

  it("rejects malformed keys and private-key inputs", async () => {
    for (const publicKey of [
      "invalid public key",
      publisher.privateKey.armor(),
      publisher.publicKey.armor() + "\n" + other.privateKey.armor(),
      publisher.publicKey.armor() +
        "\n-----BEGIN PGP PUBLIC KEY BLOCK-----\ninvalid",
    ]) {
      await expect(
        verifyFileSignature(
          { file: data, signature: armoredSignature, publicKey },
          controller().signal
        )
      ).rejects.toMatchObject({ code: "invalidKey" })
    }
  })

  it("honors an already-cancelled verification", async () => {
    const aborted = controller()
    aborted.abort()
    await expect(
      verifyFileSignature(
        {
          file: data,
          signature: armoredSignature,
          publicKey: publisher.publicKey.armor(),
        },
        aborted.signal
      )
    ).rejects.toMatchObject({ name: "AbortError" })
  })
})
