import { DEFAULT_ECDSA_CURVE, DEFAULT_RSA_KEY_SIZE } from "../core/key-options"

import type { KeyOptions, SshKeyGeneratorMessages } from "./types"

const STORAGE_KEYS = {
  algorithm: "tools:ssh-key-generator:algorithm",
  rsaKeySize: "tools:ssh-key-generator:rsa-key-size",
} as const

const DEFAULT_KEY_OPTIONS: KeyOptions = {
  algorithm: "ed25519",
  rsaKeySize: DEFAULT_RSA_KEY_SIZE,
  ecdsaCurve: DEFAULT_ECDSA_CURVE,
  comment: "",
  protectPrivateKey: true,
  passphrase: "",
  confirmation: "",
}

const ALGORITHM_LABELS = {
  ed25519: "algorithmEd25519",
  rsa: "algorithmRsa",
  ecdsa: "algorithmEcdsa",
  "mldsa44-ed25519": "algorithmPostQuantum",
} as const satisfies Record<
  KeyOptions["algorithm"],
  keyof SshKeyGeneratorMessages
>

export { ALGORITHM_LABELS, DEFAULT_KEY_OPTIONS, STORAGE_KEYS }
