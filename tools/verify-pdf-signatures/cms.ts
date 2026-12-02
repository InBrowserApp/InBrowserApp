import {
  Constructed,
  ObjectIdentifier,
  OctetString,
  Primitive,
  fromBER,
} from "asn1js"
import {
  Certificate,
  ContentInfo,
  IssuerAndSerialNumber,
  SignedData,
  SignedDataVerifyError,
  id_ContentType_Data,
  id_SubjectKeyIdentifier,
  id_eContentType_TSTInfo,
  type RelativeDistinguishedNames,
  type SignerInfo,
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

function keyIdentifier(sid: SignerInfo["sid"]) {
  if (sid instanceof Primitive) return sid.valueBlock.valueHexView
  if (sid instanceof Constructed) {
    const parts = sid.valueBlock.value
    if (parts.every((part) => part instanceof OctetString)) {
      return new Uint8Array(
        new OctetString({ isConstructed: true, value: parts }).getValue()
      )
    }
  }
  return undefined
}

function bindSignerCertificate(signed: SignedData, signer: SignerInfo) {
  if (signer.sid instanceof IssuerAndSerialNumber) return true
  const identifier = keyIdentifier(signer.sid)
  if (!identifier?.length) return false

  const certificates = signed.certificates?.filter((item) => {
    if (!(item instanceof Certificate)) return false
    const ext = item.extensions?.find(
      ({ extnID }) => extnID === id_SubjectKeyIdentifier
    )
    if (!ext) return false
    const { result } = fromBER(ext.extnValue.getValue())
    if (!(result instanceof OctetString)) return false
    const value = new Uint8Array(result.getValue())
    return (
      value.length === identifier.length &&
      value.every((byte, index) => byte === identifier[index])
    )
  })
  if (certificates?.length !== 1 || !(certificates[0] instanceof Certificate))
    return false

  const [certificate] = certificates
  // CMS identifies this certificate by its actual SKI extension (RFC 5652 §5.3).
  // Give PKI.js that same certificate by issuer and serial and keep the signed attributes intact.
  signer.sid = new IssuerAndSerialNumber({
    issuer: certificate.issuer,
    serialNumber: certificate.serialNumber,
  })
  signed.certificates = [certificate]
  return true
}

function matchingSignedAttributes(signer: SignerInfo, contentType: string) {
  const attributes = signer.signedAttrs?.attributes
  if (!attributes) return contentType === id_ContentType_Data

  const types = attributes.filter(({ type }) => type === "1.2.840.113549.1.9.3")
  const digests = attributes.filter(
    ({ type }) => type === "1.2.840.113549.1.9.4"
  )
  if (types.length !== 1 || digests.length !== 1) return false
  const type = types[0]!.values
  const digest = digests[0]!.values
  return (
    type.length === 1 &&
    type[0] instanceof ObjectIdentifier &&
    type[0].valueBlock.toString() === contentType &&
    digest.length === 1 &&
    digest[0] instanceof OctetString
  )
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
  if (!signed.signerInfos.length) return { status: "unreadable" }
  if (signed.signerInfos.length > 1) return { status: "unsupported" }
  const signer = signed.signerInfos[0]!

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
  if (!matchingSignedAttributes(signer, eContentType))
    return { status: "invalid" }

  try {
    if (!bindSignerCertificate(signed, signer)) return { status: "unreadable" }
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
