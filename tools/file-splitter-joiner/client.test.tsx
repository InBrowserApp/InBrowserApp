import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { createZip } from "@workspace/archive/write-zip"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import FileSplitterJoiner from "./client"
import messages from "./messages/en.json"

vi.mock("@workspace/archive/write-zip", () => ({ createZip: vi.fn() }))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

const source = new File(["abcdefghij"], "backup.bin")
const part = (index: number) =>
  new File(["part"], `backup.bin.part00${index}-of-003`)
const button = (name: string) => screen.getByRole("button", { name })
const splitName = (index: number, count: number) =>
  `backup.bin.part${String(index).padStart(3, "0")}-of-${String(count).padStart(3, "0")}`

function setup() {
  const { container } = render(
    <FileSplitterJoiner lang="en" messages={messages} />
  )
  const inputs =
    container.querySelectorAll<HTMLInputElement>("input[type=file]")
  return {
    selectFile: (file: File) =>
      fireEvent.change(inputs[0]!, { target: { files: [file] } }),
    selectParts: (...fileList: File[]) =>
      fireEvent.change(inputs[1]!, { target: { files: fileList } }),
  }
}

function switchTab(name: string) {
  fireEvent.mouseDown(screen.getByRole("tab", { name }), {
    button: 0,
    ctrlKey: false,
  })
}

function useBytes() {
  fireEvent.keyDown(screen.getByRole("combobox", { name: messages.sizeUnit }), {
    key: "Enter",
  })
  fireEvent.click(screen.getByRole("option", { name: "B" }))
}

function setSize(value: string) {
  fireEvent.change(screen.getByLabelText(messages.partSize), {
    target: { value },
  })
}

beforeEach(() => {
  vi.mocked(createZip).mockReset()
  vi.mocked(downloadBlob).mockReset()
})
afterEach(cleanup)

describe("File Splitter and Joiner", () => {
  it("previews part names and downloads the selected bytes or one ZIP", async () => {
    const archive = new Blob(["parts zip"])
    vi.mocked(createZip).mockResolvedValue(archive)
    setup().selectFile(source)
    useBytes()
    setSize("4")
    expect(
      screen.getByText(messages.parts.replace("{count}", "3"))
    ).toBeTruthy()
    fireEvent.click(
      button(messages.downloadPart.replace("{name}", splitName(3, 3)))
    )
    expect(vi.mocked(downloadBlob).mock.calls[0]?.[0].size).toBe(2)
    expect(vi.mocked(downloadBlob).mock.calls[0]?.[1]).toBe(splitName(3, 3))

    fireEvent.click(button(messages.downloadZip))
    await waitFor(() =>
      expect(downloadBlob).toHaveBeenCalledWith(archive, "backup.bin.parts.zip")
    )
    expect(
      vi
        .mocked(createZip)
        .mock.calls[0]?.[0].map(({ path, file }) => [path, file?.size])
    ).toEqual([
      [splitName(1, 3), 4],
      [splitName(2, 3), 4],
      [splitName(3, 3), 2],
    ])
    setSize("0")
    expect(screen.getByRole("alert").textContent).toBe(messages.invalidSize)
    expect(
      screen.queryByRole("button", { name: messages.downloadZip })
    ).toBeNull()
  })

  it("detects missing final parts and keeps the selected pieces while adding the rest", () => {
    const { selectFile, selectParts } = setup()
    selectFile(source)
    switchTab(messages.join)
    fireEvent.click(button(messages.chooseParts))
    selectParts()
    selectParts(part(2), part(1))
    expect(screen.getByRole("alert").textContent).toBe(
      messages.missingPart.replace("{count}", "3")
    )
    selectParts(part(3))
    expect(screen.getByText(messages.ready)).toBeTruthy()
    fireEvent.click(button(messages.downloadJoined))
    expect(vi.mocked(downloadBlob).mock.calls[0]?.[0].size).toBe(12)
    expect(vi.mocked(downloadBlob).mock.calls[0]?.[1]).toBe("backup.bin")
    switchTab(messages.split)
    expect(
      screen
        .getByRole("tab", { name: messages.split })
        .getAttribute("aria-selected")
    ).toBe("true")
    expect(button(messages.replaceFile)).toBeTruthy()
  })

  it("shows duplicate and invalid selections and can start over", () => {
    const { selectParts } = setup()
    switchTab(messages.join)
    selectParts(part(1), part(1))
    expect(screen.getByRole("alert").textContent).toBe(
      messages.duplicatePart.replace("{count}", "1")
    )
    fireEvent.click(button(messages.clearParts))
    expect(document.activeElement).toBe(button(messages.chooseParts))
    selectParts(new File(["a"], "other.txt"))
    expect(screen.getByRole("alert").textContent).toBe(messages.invalidPart)
    fireEvent.click(button(messages.clearParts))
    selectParts(new File(["a"], "backup.bin.001"))
    expect(screen.getByText(messages.checkFinalPart)).toBeTruthy()
  })

  it("undoes an incompatible addition and preserves the earlier parts", () => {
    const { selectParts } = setup()
    switchTab(messages.join)
    selectParts(part(1), part(2))
    selectParts(part(2))
    expect(screen.getByRole("alert").textContent).toBe(
      messages.duplicatePart.replace("{count}", "2")
    )
    fireEvent.click(button(messages.undoAddition))
    expect(document.activeElement).toBe(button(messages.addParts))
    expect(screen.getByRole("alert").textContent).toBe(
      messages.missingPart.replace("{count}", "3")
    )
    selectParts(part(3))
    expect(button(messages.downloadJoined)).toBeTruthy()
  })

  it("pages through long part lists and still offers individual download for very many parts", () => {
    const large = new File(["a"], "backup.bin")
    Object.defineProperty(large, "size", { value: 65_536 })
    setup().selectFile(large)
    useBytes()
    setSize("1")
    expect(screen.getByText(messages.zipTooMany)).toBeTruthy()
    expect(button(messages.previous).getAttribute("aria-disabled")).toBe("true")
    fireEvent.click(button(messages.next))
    expect(
      screen.getByText(splitName(13, 65536).replace("part013", "part00013"))
    ).toBeTruthy()
    fireEvent.click(button(messages.previous))
    expect(screen.getByText("backup.bin.part00001-of-65536")).toBeTruthy()
  })

  it("can cancel ZIP packaging and retry after a write error", async () => {
    let signal: AbortSignal | undefined
    vi.mocked(createZip)
      .mockImplementationOnce((_entries, _level, request, progress) => {
        signal = request
        progress({ path: "backup.bin", percent: 22 })
        return new Promise((resolve) => {
          request.addEventListener(
            "abort",
            () =>
              queueMicrotask(() => {
                progress({ path: "backup.bin", percent: 98 })
                resolve(new Blob(["late result"]))
              }),
            { once: true }
          )
        })
      })
      .mockRejectedValueOnce(new Error("could not create zip"))
    setup().selectFile(source)
    fireEvent.click(button(messages.downloadZip))
    expect(screen.getByRole("progressbar").getAttribute("value")).toBe("22")
    await act(async () => fireEvent.click(button(messages.cancel)))
    expect(signal?.aborted).toBe(true)
    expect(screen.queryByRole("progressbar")).toBeNull()
    expect(downloadBlob).not.toHaveBeenCalled()
    fireEvent.click(button(messages.downloadZip))
    expect((await screen.findByRole("alert")).textContent).toBe(
      messages.zipError
    )
    expect(button(messages.replaceFile)).toBeTruthy()
  })
})
