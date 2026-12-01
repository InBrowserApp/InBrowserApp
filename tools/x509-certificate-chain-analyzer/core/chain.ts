import "reflect-metadata"

import {
  BasicConstraintsExtension,
  KeyUsageFlags,
  KeyUsagesExtension,
  type Name,
  X509Certificate,
} from "@peculiar/x509"

type SignatureCheck = "linked" | "signatureMismatch" | "unavailable"
type LinkCheck =
  | SignatureCheck
  | "selfSigned"
  | "selfSignatureMismatch"
  | "missing"
  | "nameMismatch"
  | "issuerNotCa"
  | "issuerKeyUsage"
  | "issuerPathLength"

function comparableName(name: Name) {
  // Preserve RDN sequence. Attribute order within a single RDN is insignificant.
  return JSON.stringify(
    name.toJSON().map((rdn) =>
      Object.keys(rdn)
        .sort()
        .map((attribute) => [
          attribute,
          rdn[attribute]!.map((value) =>
            value.normalize("NFKC").trim().replace(/\s+/gu, " ").toLowerCase()
          ).sort(),
        ])
    )
  )
}

async function checkSignature(
  certificate: X509Certificate,
  issuer: X509Certificate
): Promise<SignatureCheck> {
  try {
    const verified = await certificate.verify({
      publicKey: issuer.publicKey,
      signatureOnly: true,
    })
    return verified ? "linked" : "signatureMismatch"
  } catch {
    return "unavailable"
  }
}

async function checkLink(
  certificate: X509Certificate,
  next: X509Certificate | undefined,
  intermediatesBelow: number,
  selfIssued: boolean
): Promise<LinkCheck> {
  if (!next) {
    if (!selfIssued) return "missing"
    const self = await checkSignature(certificate, certificate)
    if (self === "linked") return "selfSigned"
    return self === "signatureMismatch" ? "selfSignatureMismatch" : self
  }

  if (
    comparableName(certificate.issuerName) !== comparableName(next.subjectName)
  ) {
    return "nameMismatch"
  }
  const constraints = next.getExtension(BasicConstraintsExtension)
  if (!constraints?.ca) return "issuerNotCa"
  const keyUsage = next.getExtension(KeyUsagesExtension)
  if (keyUsage && !(keyUsage.usages & KeyUsageFlags.keyCertSign)) {
    return "issuerKeyUsage"
  }
  if (
    constraints.pathLength !== undefined &&
    intermediatesBelow > constraints.pathLength
  ) {
    return "issuerPathLength"
  }
  return checkSignature(certificate, next)
}

export async function inspectChain(input: string, now = new Date()) {
  const blocks = input.match(
    /-----BEGIN CERTIFICATE-----[A-Za-z0-9+/=\s]+-----END CERTIFICATE-----/g
  )
  if (
    !blocks ||
    blocks.length !== input.split("-----BEGIN CERTIFICATE-----").length - 1
  ) {
    throw new Error("Incomplete PEM certificate bundle")
  }
  const certificates = blocks.map((block) => new X509Certificate(block))

  let intermediatesBelow = 0
  const checks = []
  for (const [index, certificate] of certificates.entries()) {
    const { subject, issuer, notBefore, notAfter } = certificate
    const selfIssued =
      comparableName(certificate.subjectName) ===
      comparableName(certificate.issuerName)
    if (
      index > 0 &&
      !selfIssued &&
      certificate.getExtension(BasicConstraintsExtension)?.ca
    ) {
      intermediatesBelow++
    }
    const validity =
      now < notBefore ? "future" : now > notAfter ? "expired" : "current"
    const link = await checkLink(
      certificate,
      certificates[index + 1],
      intermediatesBelow,
      selfIssued
    )
    checks.push({
      subject,
      issuer,
      notBefore,
      notAfter,
      validity,
      link,
    } as const)
  }

  return checks
}
