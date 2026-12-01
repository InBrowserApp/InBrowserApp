import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import AgeFileEncryption from "./client"
import type { AgeRequest, AgeResponse } from "./core/operation"
import messages from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

class FileWorker {
  static instances: FileWorker[] = []
  onmessage: ((event: MessageEvent<AgeResponse>) => void) | null = null
  onerror: ((event: ErrorEvent) => void) | null = null
  postMessage = vi.fn<(request: AgeRequest) => void>()
  terminate = vi.fn()

  constructor() {
    FileWorker.instances.push(this)
  }

  finish(result: AgeResponse) {
    this.onmessage?.(new MessageEvent("message", { data: result }))
  }
}

const file = new File(["source file"], "report.bin")
const identity = new File(["secret key"], "identity.txt")
const output = new Blob(["encrypted result"])
const button = (name: string) =>
  screen.getByRole<HTMLButtonElement>("button", { name })

function setup() {
  const { container } = render(
    <AgeFileEncryption lang="en" messages={messages} />
  )
  const choose = (index: number, file?: File) => {
    const inputs =
      container.querySelectorAll<HTMLInputElement>("input[type=file]")
    fireEvent.change(inputs[index]!, { target: { files: file ? [file] : [] } })
  }
  return {
    chooseFile: (next = file) => choose(0, next),
    chooseKey: (next?: File) => choose(1, next),
  }
}

function secret(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
}

function switchTab(name: string) {
  fireEvent.mouseDown(screen.getByRole("tab", { name }), {
    button: 0,
    ctrlKey: false,
  })
}

function keyMethod(name: string) {
  fireEvent.keyDown(screen.getByRole("combobox", { name: messages.method }), {
    key: "Enter",
  })
  fireEvent.click(screen.getByRole("option", { name }))
}

beforeEach(() => {
  FileWorker.instances = []
  vi.stubGlobal("Worker", FileWorker)
  vi.mocked(downloadBlob).mockReset()
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

describe("age File Encryption and Decryption", () => {
  it("keeps a passphrase hidden by default and downloads a completed result", () => {
    const { chooseFile } = setup()
    expect(button(messages.encrypt).disabled).toBe(true)
    chooseFile()
    secret(messages.passphrase, " keep exact ")
    expect(
      screen.getByLabelText(messages.passphrase).getAttribute("type")
    ).toBe("password")
    fireEvent.click(button(messages.show))
    expect(
      screen.getByLabelText(messages.passphrase).getAttribute("type")
    ).toBe("text")
    fireEvent.click(button(messages.hide))
    fireEvent.click(button(messages.encrypt))
    const worker = FileWorker.instances[0]!
    expect(worker.postMessage).toHaveBeenCalledWith({
      mode: "encrypt",
      file,
      credential: { kind: "passphrase", value: " keep exact " },
    })
    expect(screen.getByRole("status").textContent).toBe(messages.encrypting)
    act(() =>
      worker.finish({
        kind: "done",
        result: { blob: output, name: "report.bin.age" },
      })
    )
    expect(screen.getByRole("status").textContent).toBe(messages.encrypted)
    expect(worker.terminate).toHaveBeenCalledTimes(1)
    fireEvent.click(button(messages.download))
    expect(downloadBlob).toHaveBeenCalledWith(output, "report.bin.age")
    chooseFile(new File(["other"], "other.bin"))
    expect(screen.queryByRole("button", { name: messages.download })).toBeNull()
  })

  it("chooses an identity file for decryption and displays a method mismatch", async () => {
    const { chooseFile, chooseKey } = setup()
    switchTab(messages.decryptTab)
    chooseFile()
    keyMethod(messages.secretKey)
    await waitFor(() =>
      expect(document.activeElement).toBe(screen.getByRole("combobox"))
    )
    expect(button(messages.decrypt).disabled).toBe(true)
    fireEvent.click(button(messages.chooseKeyFile))
    chooseKey()
    chooseKey(identity)
    expect(screen.getByText(identity.name)).toBeTruthy()
    fireEvent.click(button(messages.decrypt))
    const worker = FileWorker.instances[0]!
    expect(worker.postMessage).toHaveBeenCalledWith({
      mode: "decrypt",
      file,
      credential: { kind: "keys", value: identity },
    })
    act(() => worker.finish({ kind: "error", error: "needsPassphrase" }))
    expect(screen.getByRole("alert").textContent).toBe(messages.needsPassphrase)
    fireEvent.click(button(messages.removeKeyFile))
    await waitFor(() =>
      expect(document.activeElement).toBe(
        screen.getByLabelText(messages.secretKey)
      )
    )
    expect(button(messages.decrypt).disabled).toBe(true)
  })

  it("terminates a cancelled worker, ignores its late response, and drops task state on tab switch", () => {
    const { chooseFile } = setup()
    chooseFile()
    keyMethod(messages.recipientKeys)
    secret(messages.recipientKeys, "age1 example")
    fireEvent.click(button(messages.encrypt))
    const worker = FileWorker.instances[0]!
    fireEvent.click(button(messages.cancel))
    expect(worker.terminate).toHaveBeenCalledTimes(1)
    expect(document.activeElement).toBe(button(messages.encrypt))
    expect(screen.getByRole("status").textContent).toBe(messages.cancelled)
    act(() =>
      worker.finish({
        kind: "done",
        result: { blob: output, name: "late.age" },
      })
    )
    expect(screen.queryByText("late.age")).toBeNull()
    fireEvent.click(button(messages.encrypt))
    const second = FileWorker.instances[1]!
    switchTab(messages.decryptTab)
    expect(second.terminate).toHaveBeenCalledTimes(1)
    expect(button(messages.decrypt).disabled).toBe(true)
  })

  it("reports worker failures and permits a retry", () => {
    const { chooseFile } = setup()
    chooseFile()
    secret(messages.passphrase, "example")
    fireEvent.click(button(messages.encrypt))
    act(() => FileWorker.instances[0]!.onerror?.(new ErrorEvent("error")))
    expect(screen.getByRole("alert").textContent).toBe(messages.encryptFailed)
    vi.stubGlobal(
      "Worker",
      class {
        constructor() {
          throw new Error("startup")
        }
      }
    )
    fireEvent.click(button(messages.encrypt))
    expect(screen.getByRole("alert").textContent).toBe(messages.encryptFailed)
  })
})
