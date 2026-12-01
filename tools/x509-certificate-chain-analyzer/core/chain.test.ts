import "reflect-metadata"

import { webcrypto } from "node:crypto"

import {
  BasicConstraintsExtension,
  type JsonNameParams,
  KeyUsageFlags,
  KeyUsagesExtension,
  X509Certificate,
  X509CertificateGenerator,
} from "@peculiar/x509"
import { afterEach, beforeEach, expect, test, vi } from "vitest"

import { EXAMPLE } from "../example"
import { inspectChain } from "./chain"

const parts = EXAMPLE.match(
  /-----BEGIN CERTIFICATE-----[\s\S]*?-----END CERTIFICATE-----/g
)!
const [leaf, issuer, root] = parts as [string, string, string]
const active = new Date("2030-01-01T00:00:00Z")

beforeEach(() => vi.stubGlobal("crypto", webcrypto))
afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

async function certificate(
  name: string,
  extensions: (BasicConstraintsExtension | KeyUsagesExtension)[]
) {
  const signingAlgorithm = {
    name: "ECDSA",
    namedCurve: "P-256",
    hash: "SHA-256",
  }
  const keys = await crypto.subtle.generateKey(signingAlgorithm, true, [
    "sign",
    "verify",
  ])
  const cert = await X509CertificateGenerator.createSelfSigned({
    name,
    keys,
    signingAlgorithm,
    extensions,
    notBefore: new Date("2020-01-01T00:00:00Z"),
    notAfter: new Date("2040-01-01T00:00:00Z"),
  })
  return cert.toString("pem")
}

test("checks a real ordered bundle from leaf through the self-signed root", async () => {
  const chain = await inspectChain(EXAMPLE, active)
  expect(chain.map(({ link }) => link)).toEqual([
    "linked",
    "linked",
    "selfSigned",
  ])
  expect(chain.map(({ validity }) => validity)).toEqual([
    "current",
    "current",
    "current",
  ])
  expect(chain[0]?.subject).toBe("CN=www.example.com")
  expect(chain[0]?.issuer).toBe("CN=InBrowser Demo Issuing CA")
})

test("separates validity checks from missing issuers in a partial bundle", async () => {
  const input = [leaf, issuer].join("\n")
  const before = await inspectChain(input, new Date("2000-01-01T00:00:00Z"))
  const after = await inspectChain(input, new Date("2100-01-01T00:00:00Z"))
  expect(before.map(({ validity }) => validity)).toEqual(["future", "future"])
  expect(after.map(({ validity }) => validity)).toEqual(["expired", "expired"])
  expect(after.map(({ link }) => link)).toEqual(["linked", "missing"])
})

test("shows the first mismatched issuer if the bundle is out of order", async () => {
  const chain = await inspectChain([issuer, leaf, root].join("\n"), active)
  expect(chain.map(({ link }) => link)).toEqual([
    "nameMismatch",
    "nameMismatch",
    "selfSigned",
  ])
})

test("checks issuer trust constraints and distinguishes a different key with the same name", async () => {
  const name = "CN=InBrowser Demo Issuing CA"
  const nonCa = await certificate(name, [])
  const wrongUsage = await certificate(name, [
    new BasicConstraintsExtension(true, 0, true),
    new KeyUsagesExtension(KeyUsageFlags.digitalSignature, true),
  ])
  const otherKey = await certificate(name, [
    new BasicConstraintsExtension(true, 0, true),
  ])
  const wrongLimit = await certificate("CN=InBrowser Demo Root CA", [
    new BasicConstraintsExtension(true, 0, true),
  ])
  expect((await inspectChain([leaf, nonCa].join("\n"), active))[0]?.link).toBe(
    "issuerNotCa"
  )
  expect(
    (await inspectChain([leaf, wrongUsage].join("\n"), active))[0]?.link
  ).toBe("issuerKeyUsage")
  expect(
    (await inspectChain([leaf, otherKey].join("\n"), active))[0]?.link
  ).toBe("signatureMismatch")
  expect(
    (await inspectChain([leaf, issuer, wrongLimit].join("\n"), active))[1]?.link
  ).toBe("issuerPathLength")
})

test("keeps certificate details when the browser cannot verify a signature", async () => {
  vi.spyOn(X509Certificate.prototype, "verify").mockRejectedValue(
    new Error("Unsupported algorithm")
  )
  const chain = await inspectChain(EXAMPLE, active)
  expect(chain.map(({ link }) => link)).toEqual([
    "unavailable",
    "unavailable",
    "unavailable",
  ])
})

test("rejects incomplete or malformed certificate blocks instead of skipping them", async () => {
  await expect(inspectChain("invalid")).rejects.toThrow(
    "Incomplete PEM certificate bundle"
  )
  await expect(
    inspectChain(leaf + "\n-----BEGIN CERTIFICATE-----")
  ).rejects.toThrow("Incomplete PEM certificate bundle")
  await expect(
    inspectChain("-----BEGIN CERTIFICATE-----\nYQ==\n-----END CERTIFICATE-----")
  ).rejects.toThrow(/ASN|buffer|encode|length|sequence|data/i)
})

test("normalizes textual name differences and preserves the RDN sequence", async () => {
  const signingAlgorithm = {
    name: "ECDSA",
    namedCurve: "P-256",
    hash: "SHA-256",
  }
  const issuerKeys = await crypto.subtle.generateKey(signingAlgorithm, true, [
    "sign",
    "verify",
  ])
  const leafKeys = await crypto.subtle.generateKey(signingAlgorithm, true, [
    "sign",
    "verify",
  ])
  const signingKey = issuerKeys.privateKey
  const name = [{ CN: ["Certificate Authority"], OU: ["Cert Team"] }]
  const options = {
    signingAlgorithm,
    notBefore: new Date("2020-01-01T00:00:00Z"),
    notAfter: new Date("2040-01-01T00:00:00Z"),
  }
  const matchingIssuer: JsonNameParams = [
    { OU: ["  cert   TEAM  "], CN: ["certificate authority"] },
  ]
  const separateRdns: JsonNameParams = [
    { OU: ["Cert Team"] },
    { CN: ["Certificate Authority"] },
  ]
  const certificate = await X509CertificateGenerator.createSelfSigned({
    ...options,
    name,
    keys: issuerKeys,
    extensions: [new BasicConstraintsExtension(true, 0, true)],
  })
  for (const [dn, link] of [
    [matchingIssuer, "linked"],
    [separateRdns, "nameMismatch"],
  ] as const) {
    const child = await X509CertificateGenerator.create({
      ...options,
      subject: "CN=www.example.com",
      issuer: [...dn],
      publicKey: leafKeys.publicKey,
      signingKey,
    })
    const result = await inspectChain(
      [child.toString("pem"), certificate.toString("pem")].join("\n"),
      active
    )
    expect(result[0]?.link).toBe(link)
  }
})

test("distinguishes a self-issued rollover certificate from one signed with its own key", async () => {
  const algorithm = { name: "ECDSA", namedCurve: "P-256", hash: "SHA-256" }
  const oldKeys = await crypto.subtle.generateKey(algorithm, true, [
    "sign",
    "verify",
  ])
  const newKeys = await crypto.subtle.generateKey(algorithm, true, [
    "sign",
    "verify",
  ])
  const name = "CN=Rotating Example CA"
  const options = {
    signingAlgorithm: algorithm,
    notBefore: new Date("2020-01-01T00:00:00Z"),
    notAfter: new Date("2040-01-01T00:00:00Z"),
    extensions: [new BasicConstraintsExtension(true)],
  }
  const original = await X509CertificateGenerator.createSelfSigned({
    ...options,
    name,
    keys: oldKeys,
  })
  const rotated = await X509CertificateGenerator.create({
    ...options,
    subject: name,
    issuer: name,
    publicKey: newKeys.publicKey,
    signingKey: oldKeys.privateKey,
  })
  expect((await inspectChain(rotated.toString("pem"), active))[0]?.link).toBe(
    "selfSignatureMismatch"
  )
  const bundle = [rotated.toString("pem"), original.toString("pem")].join("\n")
  expect((await inspectChain(bundle, active)).map(({ link }) => link)).toEqual([
    "linked",
    "selfSigned",
  ])
})
