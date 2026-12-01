const SSH_KEY_ALGORITHMS = [
  "ed25519",
  "rsa",
  "ecdsa",
  "mldsa44-ed25519",
] as const
const RSA_KEY_SIZES = [2048, 3072, 4096] as const
const ECDSA_CURVES = ["P-256", "P-384", "P-521"] as const

type SshKeyAlgorithm = (typeof SSH_KEY_ALGORITHMS)[number]
type RsaKeySize = (typeof RSA_KEY_SIZES)[number]
type EcdsaCurve = (typeof ECDSA_CURVES)[number]

const DEFAULT_RSA_KEY_SIZE = 4096 satisfies RsaKeySize
const DEFAULT_ECDSA_CURVE = "P-256" satisfies EcdsaCurve

function isSshKeyAlgorithm(value: unknown): value is SshKeyAlgorithm {
  return SSH_KEY_ALGORITHMS.some((algorithm) => algorithm === value)
}

function isRsaKeySize(value: number): value is RsaKeySize {
  return RSA_KEY_SIZES.some((size) => size === value)
}

function isEcdsaCurve(value: string): value is EcdsaCurve {
  return ECDSA_CURVES.some((curve) => curve === value)
}

export {
  DEFAULT_ECDSA_CURVE,
  DEFAULT_RSA_KEY_SIZE,
  ECDSA_CURVES,
  RSA_KEY_SIZES,
  SSH_KEY_ALGORITHMS,
  isEcdsaCurve,
  isRsaKeySize,
  isSshKeyAlgorithm,
}
export type { EcdsaCurve, RsaKeySize, SshKeyAlgorithm }
