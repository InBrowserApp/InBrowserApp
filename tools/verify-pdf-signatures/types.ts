import type english from "./messages/en.json"

export type Messages = typeof english
export type Status =
  | "intact"
  | "changed"
  | "invalid"
  | "unsupported"
  | "unreadable"

export type CertificateDetails = {
  holder?: string
  issuer?: string
  validFrom: Date
  validUntil: Date
  fingerprint: string
}

export type SignatureResult = {
  status: Status
  timestamp: boolean
  field?: string
  format?: string
  recordedAt?: Date
  certificate?: CertificateDetails
}
