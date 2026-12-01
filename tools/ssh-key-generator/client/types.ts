import type {
  EcdsaCurve,
  RsaKeySize,
  SshKeyAlgorithm,
} from "../core/key-options"
import type { SshKeyPair } from "../core/ssh-keygen"

type SshKeyGeneratorMessages = typeof import("../messages/en.json")

type KeyOptions = Readonly<{
  algorithm: SshKeyAlgorithm
  rsaKeySize: RsaKeySize
  ecdsaCurve: EcdsaCurve
  comment: string
  protectPrivateKey: boolean
  passphrase: string
  confirmation: string
}>

type KeyGenerationState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "ready"; result: SshKeyPair }
  | { status: "error"; message: string }

export type { KeyGenerationState, KeyOptions, SshKeyGeneratorMessages }
