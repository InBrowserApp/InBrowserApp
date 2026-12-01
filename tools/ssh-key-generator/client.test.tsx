import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest"

import SshKeyGeneratorClient from "./client"
import type { SshKeyGenerationOptions, SshKeyPair } from "./core/ssh-keygen"
import messages from "./messages/en.json"

const { generateMock } = vi.hoisted(() => ({
  generateMock: vi.fn(
    async (options: SshKeyGenerationOptions): Promise<SshKeyPair> => {
      const keyType = {
        ed25519: "ssh-ed25519",
        rsa: "ssh-rsa",
        ecdsa: "ecdsa-sha2-nistp521",
        "mldsa44-ed25519": "ssh-mldsa44-ed25519",
      }[options.algorithm]

      return {
        algorithm: options.algorithm,
        bits: options.algorithm === "mldsa44-ed25519" ? undefined : 256,
        comment: options.comment ?? "",
        encrypted: Boolean(options.passphrase),
        fingerprintSha256: "SHA256:testfingerprint",
        keyType,
        privateKey:
          "-----BEGIN OPENSSH PRIVATE KEY-----\ntest\n-----END OPENSSH PRIVATE KEY-----\n",
        publicKey: `${keyType} AAAA user@example.com`,
      }
    }
  ),
}))

vi.mock("./client/keygen-worker", () => ({
  generateKeyPairInWorker: generateMock,
}))

function enterPassphrase(value: string, confirmation = value) {
  fireEvent.change(screen.getByLabelText(messages.passphraseLabel), {
    target: { value },
  })
  fireEvent.change(screen.getByLabelText(messages.confirmPassphraseLabel), {
    target: { value: confirmation },
  })
}

function generate() {
  fireEvent.click(screen.getByRole("button", { name: messages.generateLabel }))
}

function selectAlgorithm(name: string) {
  fireEvent.click(
    screen.getByRole("combobox", { name: messages.algorithmLabel })
  )
  fireEvent.click(screen.getByRole("option", { name }))
}

function disableEncryption() {
  fireEvent.click(
    screen.getByRole("checkbox", { name: messages.protectPrivateKeyLabel })
  )
}

beforeEach(() => {
  window.localStorage.clear()
  generateMock.mockClear()
  URL.createObjectURL = vi.fn(() => "blob:test")
  URL.revokeObjectURL = vi.fn()
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

describe("SshKeyGeneratorClient", () => {
  test("renders an empty state before generation", () => {
    render(<SshKeyGeneratorClient messages={messages} />)

    expect(screen.getByText(messages.emptyTitle)).toBeTruthy()
    expect(
      screen.getByRole("button", { name: messages.generateLabel })
    ).toBeTruthy()
  })

  test("encrypts Ed25519 exports by default and clears the passphrase on success", async () => {
    render(<SshKeyGeneratorClient messages={messages} />)

    fireEvent.change(screen.getByLabelText(messages.commentLabel), {
      target: { value: "user@example.com" },
    })
    expect(
      screen
        .getByRole("checkbox", { name: messages.protectPrivateKeyLabel })
        .getAttribute("aria-checked")
    ).toBe("true")
    enterPassphrase("synthetic test passphrase")
    generate()

    await screen.findByText(messages.encryptedPrivateKeyDescription)
    expect(generateMock).toHaveBeenCalledWith({
      algorithm: "ed25519",
      comment: "user@example.com",
      rsaKeySize: 4096,
      ecdsaCurve: "P-256",
      passphrase: "synthetic test passphrase",
    })
    expect(screen.getByLabelText(messages.passphraseLabel)).toHaveProperty(
      "value",
      ""
    )
    expect(
      screen.getByLabelText(messages.confirmPassphraseLabel)
    ).toHaveProperty("value", "")
    expect(Object.values(window.localStorage)).not.toContain(
      "synthetic test passphrase"
    )
    expect(screen.getByLabelText(messages.publicKeyTitle)).toHaveProperty(
      "value",
      "ssh-ed25519 AAAA user@example.com"
    )
    expect(screen.getByText("SHA256:testfingerprint")).toBeTruthy()
    expect(
      window.localStorage.getItem("tools:ssh-key-generator:algorithm")
    ).toBe("ed25519")
  })

  test("generates an RSA key pair with the selected size", async () => {
    render(<SshKeyGeneratorClient messages={messages} />)

    selectAlgorithm(messages.algorithmRsa)
    fireEvent.click(screen.getByRole("radio", { name: "2048" }))
    disableEncryption()
    generate()

    await waitFor(() => {
      expect(generateMock).toHaveBeenCalledWith({
        algorithm: "rsa",
        comment: "",
        rsaKeySize: 2048,
        ecdsaCurve: "P-256",
        passphrase: undefined,
      })
    })
    expect(screen.getByText("ssh-rsa")).toBeTruthy()
    expect(screen.getByText(messages.privateKeyDescription)).toBeTruthy()
    expect(screen.queryByLabelText(messages.passphraseLabel)).toBeNull()
    expect(
      window.localStorage.getItem("tools:ssh-key-generator:rsa-key-size")
    ).toBe("2048")
  })

  test("resets options and clears generated output", async () => {
    render(<SshKeyGeneratorClient messages={messages} />)

    selectAlgorithm(messages.algorithmRsa)
    disableEncryption()
    generate()
    await screen.findByLabelText(messages.privateKeyTitle)

    fireEvent.click(screen.getByRole("button", { name: messages.resetLabel }))

    expect(screen.getByText(messages.emptyTitle)).toBeTruthy()
    expect(screen.queryByLabelText(messages.privateKeyTitle)).toBeNull()
    expect(
      screen.getByRole("combobox", { name: messages.algorithmLabel })
        .textContent
    ).toBe(messages.algorithmEd25519)
    expect(
      screen
        .getByRole("checkbox", { name: messages.protectPrivateKeyLabel })
        .getAttribute("aria-checked")
    ).toBe("true")
  })

  test("shows a Web Crypto specific error", async () => {
    generateMock.mockRejectedValueOnce(new Error("WEB_CRYPTO_UNAVAILABLE"))
    render(<SshKeyGeneratorClient messages={messages} />)

    enterPassphrase("synthetic test passphrase")
    generate()

    expect(screen.getByLabelText(messages.passphraseLabel)).toHaveProperty(
      "value",
      "synthetic test passphrase"
    )
    expect(
      await screen.findByText(messages.errorWebCryptoUnavailable)
    ).toBeTruthy()
  })

  test("requires a nonempty matching passphrase before encrypting", async () => {
    render(<SshKeyGeneratorClient messages={messages} />)

    generate()
    expect(screen.getByRole("alert").textContent).toBe(
      messages.passphraseRequired
    )
    expect(
      screen
        .getByLabelText(messages.passphraseLabel)
        .getAttribute("aria-invalid")
    ).toBe("true")

    enterPassphrase("first", "second")
    generate()
    expect(screen.getByRole("alert").textContent).toBe(
      messages.passphraseMismatch
    )
    expect(
      screen
        .getByLabelText(messages.confirmPassphraseLabel)
        .getAttribute("aria-invalid")
    ).toBe("true")
    expect(generateMock).not.toHaveBeenCalled()

    enterPassphrase("first")
    generate()
    await screen.findByLabelText(messages.privateKeyTitle)
  })

  test("passes the selected curve to ECDSA generation", async () => {
    render(<SshKeyGeneratorClient messages={messages} />)
    selectAlgorithm(messages.algorithmEcdsa)
    fireEvent.click(screen.getByRole("radio", { name: "P-521" }))
    disableEncryption()
    generate()

    await screen.findByText("ecdsa-sha2-nistp521")
    expect(generateMock).toHaveBeenCalledWith(
      expect.objectContaining({
        algorithm: "ecdsa",
        ecdsaCurve: "P-521",
      })
    )
  })

  test("shows the hybrid compatibility guidance and no misleading key size", async () => {
    render(<SshKeyGeneratorClient messages={messages} />)
    selectAlgorithm(messages.algorithmPostQuantum)
    expect(screen.getByText(messages.postQuantumDescription)).toBeTruthy()
    enterPassphrase("synthetic test passphrase")
    generate()

    await screen.findByText("ssh-mldsa44-ed25519")
    expect(screen.queryByText(messages.keySizeLabel)).toBeNull()
  })

  test("shows a retryable error when generation fails", async () => {
    generateMock.mockRejectedValueOnce(new Error("KEY_GENERATION_FAILED"))
    render(<SshKeyGeneratorClient messages={messages} />)
    disableEncryption()
    generate()

    await screen.findByText(messages.errorGenerationFailed)
    generate()
    await screen.findByLabelText(messages.privateKeyTitle)
  })

  test("restores stored algorithm and RSA size", () => {
    window.localStorage.setItem("tools:ssh-key-generator:algorithm", "rsa")
    window.localStorage.setItem("tools:ssh-key-generator:rsa-key-size", "3072")

    render(<SshKeyGeneratorClient messages={messages} />)

    expect(
      screen.getByRole("combobox", { name: messages.algorithmLabel })
        .textContent
    ).toBe(messages.algorithmRsa)
    expect(
      screen.getByRole("radio", { name: "3072" }).getAttribute("data-state")
    ).toBe("on")
  })
})
