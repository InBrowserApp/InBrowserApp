import { fromBER } from "asn1js"
import {
  ContentInfo,
  SignedData,
  SignedDataVerifyError,
  id_ContentType_Data,
  id_eContentType_TSTInfo,
  type Certificate,
  type RelativeDistinguishedNames,
} from "pkijs"
import type { CertificateDetails, Status } from "./types"

function displayName(name: RelativeDistinguishedNames) {
  for (const oid of [
    "2.5.4.3",
    "2.5.4.10",
    "2.5.4.11",
    "1.2.840.113549.1.9.1",
  ]) {
    const item = name.typesAndValues.find((entry) => entry.type === oid)
    const value = item?.value.valueBlock.value
    if (typeof value === "string" && value.trim()) return value.trim()
  }
  return undefined
}

async function certificateDetails(
  certificate?: Certificate | null
): Promise<CertificateDetails | undefined> {
  if (!certificate) return
  const buffer = certificate.toSchema().toBER(false)
  const hash = await crypto.subtle.digest("SHA-256", buffer)
  return {
    holder: displayName(certificate.subject),
    issuer: displayName(certificate.issuer),
    validFrom: certificate.notBefore.value,
    validUntil: certificate.notAfter.value,
    fingerprint: Array.from(new Uint8Array(hash), (byte) =>
      byte.toString(16).padStart(2, "0").toUpperCase()
    ).join(":"),
  }
}

type CMSResult =
  | { status: "verified"; certificate?: CertificateDetails; time?: Date }
  | {
      status: Extract<Status, "invalid" | "unsupported" | "unreadable">
      certificate?: CertificateDetails
    }

export async function verifyCms(
  contents: Uint8Array,
  data: ArrayBuffer,
  timestamp: boolean
): Promise<CMSResult> {
  let signed: SignedData
  try {
    const { result, offset } = fromBER(contents)
    if (offset < 0 || contents.subarray(offset).some((byte) => byte !== 0))
      return { status: "unreadable" }
    const cms = new ContentInfo({ schema: result })
    if (cms.contentType !== ContentInfo.SIGNED_DATA)
      return { status: "unreadable" }
    signed = new SignedData({ schema: cms.content })
  } catch {
    return { status: "unreadable" }
  }
  if (signed.signerInfos.length !== 1) return { status: "unreadable" }

  const { eContentType, eContent } = signed.encapContentInfo
  // Detached CMS must verify the PDF bytes supplied here. A document timestamp
  // instead binds them through the signed TSTInfo message imprint.
  if (
    timestamp
      ? eContentType !== id_eContentType_TSTInfo || !eContent
      : eContentType !== id_ContentType_Data || eContent
  ) {
    return { status: "invalid" }
  }

  try {
    const result = await signed.verify({
      signer: 0,
      checkChain: false,
      extendedMode: true,
      data,
    })
    const certificate = await certificateDetails(result.signerCertificate)
    if (!result.signatureVerified) return { status: "invalid", certificate }
    return {
      status: "verified",
      certificate,
      time: timestamp ? result.date : undefined,
    }
  } catch (error) {
    if (!(error instanceof SignedDataVerifyError))
      return { status: "unreadable" }
    const certificate = await certificateDetails(error.signerCertificate)
    if (
      error.code === 7 ||
      /unsupported|not supported|unrecognized algorithm/i.test(error.message)
    ) {
      return { status: "unsupported", certificate }
    }
    if (
      error.signatureVerified === false ||
      error.message.includes("Message digest doesn't match")
    ) {
      return { status: "invalid", certificate }
    }
    return { status: "unreadable", certificate }
  }
}
