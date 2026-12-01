import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import ChecksumVerifier from "./client"
import * as checksum from "./core/checksum"
import messages from "./messages/en.json"

const SHA256 =
  "2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824"
const WRONG = "f".repeat(64)
const file = new File(["hello"], "release.zip")

function setup() {
  const { container } = render(
    <ChecksumVerifier lang="en" messages={messages} />
  )
  const input = container.querySelector<HTMLInputElement>("input[type=file]")!
  const expected = screen.getByRole("textbox", { name: messages.expected })
  const submit = screen.getByRole("button", { name: messages.verify })
  return {
    input,
    expected,
    submit,
    choose: (next: File) =>
      fireEvent.change(input, { target: { files: [next] } }),
    paste: (value: string) => fireEvent.change(expected, { target: { value } }),
  }
}

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe("File Checksum Verifier", () => {
  it("checks a mismatch, copies the calculated digest, and reuses it after correction", async () => {
    const calculate = vi.spyOn(checksum, "hashFile").mockResolvedValue(SHA256)
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal("navigator", { ...navigator, clipboard: { writeText } })

    const { choose, paste, submit } = setup()
    expect(submit).toHaveProperty("disabled", true)
    choose(file)
    paste(WRONG)
    fireEvent.click(submit)

    expect(await screen.findByText(messages.mismatch)).toBeTruthy()
    expect(screen.getByText(messages.mismatchHelp)).toBeTruthy()
    expect(screen.getByText(SHA256)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: messages.copy }))
    await waitFor(() => expect(writeText).toHaveBeenCalledWith(SHA256))

    paste(SHA256.toUpperCase())
    expect(screen.queryByText(messages.mismatch)).toBeNull()
    fireEvent.click(submit)
    expect(await screen.findByText(messages.match)).toBeTruthy()
    expect(calculate).toHaveBeenCalledTimes(1)
  })

  it("keeps the file when the reference is invalid and clears the result after replacement", async () => {
    const calculate = vi.spyOn(checksum, "hashFile").mockResolvedValue(SHA256)
    const { input, choose, expected, paste, submit } = setup()
    choose(file)
    paste("invalid")
    fireEvent.click(submit)

    expect(screen.getByRole("alert").textContent).toBe(messages.invalidChecksum)
    expect(expected.getAttribute("aria-invalid")).toBe("true")
    expect(screen.getByText(file.name)).toBeTruthy()
    expect(calculate).not.toHaveBeenCalled()

    paste(SHA256)
    fireEvent.click(submit)
    expect(await screen.findByText(messages.match)).toBeTruthy()

    const click = vi.spyOn(input, "click")
    fireEvent.click(screen.getByRole("button", { name: messages.replaceFile }))
    expect(click).toHaveBeenCalled()
    choose(new File(["updated"], "new.zip"))
    expect(screen.getByText("new.zip")).toBeTruthy()
    expect(screen.queryByText(messages.match)).toBeNull()
    expect(expected).toHaveProperty("value", SHA256)
  })

  it("lets the user cancel, report a read error, and retry", async () => {
    let signal: AbortSignal | undefined
    const calculate = vi
      .spyOn(checksum, "hashFile")
      .mockImplementationOnce((_file, _algorithm, nextSignal, progress) => {
        signal = nextSignal
        progress(33)
        return new Promise((_, reject) => {
          nextSignal.addEventListener(
            "abort",
            () => reject(nextSignal.reason),
            { once: true }
          )
        })
      })
      .mockRejectedValueOnce(new Error("could not read"))
      .mockResolvedValueOnce(SHA256)

    const { choose, paste, submit } = setup()
    choose(file)
    paste(SHA256)
    fireEvent.click(submit)
    expect(screen.getByRole("progressbar").getAttribute("value")).toBe("33")
    await act(async () =>
      fireEvent.click(screen.getByRole("button", { name: messages.cancel }))
    )
    expect(signal?.aborted).toBe(true)
    expect(screen.queryByRole("alert")).toBeNull()

    fireEvent.click(submit)
    expect((await screen.findByRole("alert")).textContent).toBe(
      messages.readError
    )
    fireEvent.click(submit)
    expect(await screen.findByText(messages.match)).toBeTruthy()
    expect(calculate).toHaveBeenCalledTimes(3)
  })

  it("accepts a file dropped on the picker", () => {
    setup()
    const picker = screen.getByRole("button", { name: messages.chooseFile })
      .parentElement!.parentElement!
    const dataTransfer = { files: [file], types: ["Files"], dropEffect: "none" }
    fireEvent.dragOver(picker, { dataTransfer: { types: ["text/plain"] } })
    expect(picker.className).not.toContain("border-primary")
    fireEvent.dragOver(picker, { dataTransfer })
    expect(picker.className).toContain("border-primary")
    fireEvent.dragLeave(picker)
    fireEvent.drop(picker, { dataTransfer })
    expect(screen.getByText(file.name)).toBeTruthy()
  })
})
