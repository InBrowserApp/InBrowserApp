import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import OpenPgpSignatureVerifier from "./client"
import {
  SignatureInputError,
  verifyFileSignature,
  type SignatureCheck,
} from "./core/verify"
import messages from "./messages/en.json"

vi.mock("./core/verify", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./core/verify")>()),
  verifyFileSignature: vi.fn(),
}))

const file = new File(["release"], "release.bin")
const signature = new File(["signature"], "release.bin.asc")
const key = new File(["public key"], "public.gpg")
const match = {
  status: "valid",
  keyId: "0123456789ABCDEF",
  fingerprint: "8B55239746579BD82BAF59D5455CBABF9419DAAD",
  textMode: false,
} as const
const button = (name: string) =>
  screen.getByRole<HTMLButtonElement>("button", { name })

function setup() {
  const { container } = render(<OpenPgpSignatureVerifier messages={messages} />)
  const inputs =
    container.querySelectorAll<HTMLInputElement>("input[type=file]")
  const choose = (index: number, nextFile?: File) =>
    fireEvent.change(inputs[index]!, {
      target: { files: nextFile ? [nextFile] : [] },
    })
  return {
    selectFile: (nextFile = file) => choose(0, nextFile),
    selectSignature: (nextFile = signature) => choose(1, nextFile),
    selectKey: (nextFile?: File) => choose(2, nextFile),
    pasteKey: (value: string) =>
      fireEvent.change(
        screen.getByRole("textbox", { name: messages.publicKey }),
        { target: { value } }
      ),
  }
}

beforeEach(() => vi.mocked(verifyFileSignature).mockReset())
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

describe("OpenPGP Signature Verifier", () => {
  it("verifies after all inputs are present, copies the fingerprint, and clears stale results", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal("navigator", { clipboard: { writeText } })
    vi.mocked(verifyFileSignature).mockResolvedValue([match])
    const { selectFile, selectSignature, pasteKey } = setup()
    selectFile()
    selectSignature()
    expect(button(messages.verify).disabled).toBe(true)
    pasteKey(" public key ")
    fireEvent.click(button(messages.verify))
    await waitFor(() =>
      expect(screen.getByRole("status").textContent).toBe(messages.passed)
    )
    expect(verifyFileSignature).toHaveBeenCalledWith(
      { file, signature, publicKey: "public key" },
      expect.any(AbortSignal)
    )
    expect(screen.getByText(messages.trustHint)).toBeTruthy()
    fireEvent.click(button(messages.copyFingerprint))
    await waitFor(() =>
      expect(writeText).toHaveBeenCalledWith(match.fingerprint)
    )
    selectFile(new File(["changed"], "other.bin"))
    expect(screen.queryByText(messages.valid)).toBeNull()
  })

  it("shows partial results with an uploaded public key and returns to paste mode", async () => {
    vi.mocked(verifyFileSignature).mockResolvedValue([
      match,
      { status: "unknownKey", keyId: "1111222233334444", textMode: true },
    ])
    const { selectFile, selectSignature, selectKey } = setup()
    selectFile()
    selectSignature()
    fireEvent.click(button(messages.chooseKey))
    selectKey()
    selectKey(key)
    expect(screen.queryByRole("textbox")).toBeNull()
    fireEvent.click(button(messages.verify))
    await waitFor(() =>
      expect(screen.getByRole("status").textContent).toBe(messages.partial)
    )
    expect(screen.getByText(messages.unknownKey)).toBeTruthy()
    expect(screen.getByText(messages.textSignature)).toBeTruthy()
    expect(verifyFileSignature).toHaveBeenCalledWith(
      { file, signature, publicKey: key },
      expect.any(AbortSignal)
    )
    fireEvent.click(button(messages.removeKey))
    await waitFor(() =>
      expect(document.activeElement).toBe(screen.getByRole("textbox"))
    )
    expect(button(messages.verify).disabled).toBe(true)
  })

  it("reports specific input errors and invalid signatures", async () => {
    vi.mocked(verifyFileSignature)
      .mockRejectedValueOnce(new SignatureInputError("invalidSignature"))
      .mockRejectedValueOnce(new Error("browser"))
      .mockResolvedValueOnce([
        { status: "invalid", keyId: match.keyId, textMode: false },
      ])
    const { selectFile, selectSignature, pasteKey } = setup()
    selectFile()
    selectSignature()
    pasteKey("public key")
    fireEvent.click(button(messages.verify))
    await waitFor(() =>
      expect(screen.getByRole("alert").textContent).toBe(
        messages.invalidSignature
      )
    )
    fireEvent.click(button(messages.verify))
    await waitFor(() =>
      expect(screen.getByRole("alert").textContent).toBe(
        messages.unableToVerify
      )
    )
    fireEvent.click(button(messages.verify))
    await waitFor(() =>
      expect(screen.getByRole("status").textContent).toBe(messages.failed)
    )
    expect(screen.getByText(messages.invalid)).toBeTruthy()
  })

  it("cancels and ignores a result from an abandoned verification", async () => {
    let finish: (results: SignatureCheck[]) => void = () => {}
    vi.mocked(verifyFileSignature)
      .mockImplementationOnce(
        () =>
          new Promise((resolve) => {
            finish = resolve
          })
      )
      .mockResolvedValueOnce([match])
    const { selectFile, selectSignature, pasteKey } = setup()
    selectFile()
    selectSignature()
    pasteKey("public key")
    fireEvent.click(button(messages.verify))
    expect(button(messages.verifying).getAttribute("aria-disabled")).toBe(
      "true"
    )
    fireEvent.click(button(messages.cancel))
    expect(vi.mocked(verifyFileSignature).mock.calls[0]?.[1].aborted).toBe(true)
    expect(document.activeElement).toBe(button(messages.verify))
    expect(screen.getByRole("status").textContent).toBe(messages.cancelled)
    await act(async () => finish([match]))
    expect(screen.queryByText(messages.valid)).toBeNull()
    fireEvent.click(button(messages.verify))
    await waitFor(() =>
      expect(screen.getByRole("status").textContent).toBe(messages.passed)
    )
  })
})
