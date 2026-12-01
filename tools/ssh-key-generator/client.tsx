import { useEffect, useRef, useState } from "react"

import { DEFAULT_KEY_OPTIONS, STORAGE_KEYS } from "./client/constants"
import { generateKeyPairInWorker } from "./client/keygen-worker"
import type {
  KeyGenerationState,
  KeyOptions,
  SshKeyGeneratorMessages,
} from "./client/types"
import { KeyOptionsCard } from "./components/key-options-card"
import { KeyOutputCard } from "./components/key-output-card"
import { isRsaKeySize, isSshKeyAlgorithm } from "./core/key-options"

type SshKeyGeneratorClientProps = Readonly<{
  messages: SshKeyGeneratorMessages
}>

function SshKeyGeneratorClient({ messages }: SshKeyGeneratorClientProps) {
  const generationId = useRef(0)
  const [options, setOptions] = useState(DEFAULT_KEY_OPTIONS)
  const [passphraseError, setPassphraseError] = useState("")
  const [generationState, setGenerationState] = useState<KeyGenerationState>({
    status: "idle",
  })
  const {
    algorithm,
    comment,
    rsaKeySize,
    ecdsaCurve,
    protectPrivateKey,
    passphrase,
    confirmation,
  } = options

  useEffect(() => {
    const storedAlgorithm = window.localStorage.getItem(STORAGE_KEYS.algorithm)
    const storedRsaKeySize = Number(
      window.localStorage.getItem(STORAGE_KEYS.rsaKeySize)
    )

    setOptions((current) => ({
      ...current,
      algorithm: isSshKeyAlgorithm(storedAlgorithm)
        ? storedAlgorithm
        : current.algorithm,
      rsaKeySize: isRsaKeySize(storedRsaKeySize)
        ? storedRsaKeySize
        : current.rsaKeySize,
    }))
  }, [])

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.algorithm, algorithm)
    window.localStorage.setItem(STORAGE_KEYS.rsaKeySize, String(rsaKeySize))
  }, [algorithm, rsaKeySize])

  function resetOutput() {
    generationId.current += 1
    setGenerationState({ status: "idle" })
    setPassphraseError("")
  }

  function handleOptionsChange(changes: Partial<KeyOptions>) {
    setOptions((current) => ({ ...current, ...changes }))
    resetOutput()
  }

  function handleReset() {
    setOptions(DEFAULT_KEY_OPTIONS)
    resetOutput()
  }

  async function handleGenerate() {
    if (protectPrivateKey && !passphrase) {
      setPassphraseError(messages.passphraseRequired)
      return
    }
    if (protectPrivateKey && passphrase !== confirmation) {
      setPassphraseError(messages.passphraseMismatch)
      return
    }

    const currentGeneration = ++generationId.current
    setGenerationState({ status: "loading" })

    try {
      const result = await generateKeyPairInWorker({
        algorithm,
        comment,
        rsaKeySize,
        ecdsaCurve,
        passphrase: protectPrivateKey ? passphrase : undefined,
      })

      if (generationId.current === currentGeneration) {
        setOptions((current) => ({
          ...current,
          passphrase: "",
          confirmation: "",
        }))
        setGenerationState({ status: "ready", result })
      }
    } catch (error) {
      if (generationId.current === currentGeneration) {
        setGenerationState({
          status: "error",
          message: resolveErrorMessage(error, messages),
        })
      }
    }
  }

  return (
    <form
      className="grid gap-6 xl:grid-cols-[minmax(0,25rem)_minmax(0,1fr)]"
      noValidate
      onSubmit={(event) => {
        event.preventDefault()

        if (generationState.status !== "loading") {
          void handleGenerate()
        }
      }}
    >
      <KeyOptionsCard
        generating={generationState.status === "loading"}
        messages={messages}
        options={options}
        passphraseError={passphraseError}
        onChange={handleOptionsChange}
        onReset={handleReset}
      />

      <KeyOutputCard messages={messages} state={generationState} />
    </form>
  )
}

function resolveErrorMessage(
  error: unknown,
  messages: SshKeyGeneratorMessages
) {
  if (error instanceof Error && error.message === "WEB_CRYPTO_UNAVAILABLE") {
    return messages.errorWebCryptoUnavailable
  }

  return messages.errorGenerationFailed
}

export default SshKeyGeneratorClient
