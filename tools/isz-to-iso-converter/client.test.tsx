import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { DiscError, prepareIszIso } from "@workspace/disc-image"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { afterEach, expect, test, vi } from "vitest"

import Client from "./client"
import messages from "./messages/en.json"

import type { IsoOutput } from "@workspace/disc-image"

vi.mock("@workspace/disc-image", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@workspace/disc-image")>()),
  prepareIszIso: vi.fn(),
}))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

const prepare = vi.mocked(prepareIszIso)
const download = vi.mocked(downloadBlob)
const image = new File(["compressed"], "Archive.ISZ")
const bytes = new Uint8Array([0x43, 0x44, 0x30, 0x30, 0x31])
const iso: IsoOutput = {
  name: "Archive.iso",
  size: bytes.length,
  hasOtherTracks: false,
  stream: () =>
    new ReadableStream({
      start(controller) {
        controller.enqueue(bytes)
        controller.close()
      },
    }),
}

afterEach(() => {
  cleanup()
  vi.resetAllMocks()
  vi.unstubAllGlobals()
})

function select(file: File) {
  fireEvent.change(document.querySelector('input[type="file"]')!, {
    target: { files: [file] },
  })
}

async function convert() {
  fireEvent.click(await screen.findByRole("button", { name: messages.convert }))
}

test("accepts an ISZ after the wrong file type and downloads the exact prepared ISO", async () => {
  vi.stubGlobal("showSaveFilePicker", undefined)
  prepare.mockResolvedValue(iso)
  render(<Client messages={messages} lang="en" />)
  select(new File(["uncompressed"], "Wrong.iso"))
  expect(screen.getByRole("alert").textContent).toBe(messages.unsupportedFile)
  expect(prepare).not.toHaveBeenCalled()

  fireEvent.drop(screen.getByRole("button", { name: messages.chooseFile }), {
    dataTransfer: { files: [image] },
  })
  expect(await screen.findByText(iso.name)).toBeTruthy()
  expect(prepare).toHaveBeenCalledWith(image)
  expect(screen.queryByRole("alert")).toBeNull()

  await convert()
  fireEvent.click(await screen.findByRole("button", { name: messages.saveIso }))
  const [result, filename] = download.mock.calls[0]!
  expect(filename).toBe("Archive.iso")
  expect(new Uint8Array(await result.arrayBuffer())).toEqual(bytes)
})

test.each([
  [
    "encrypted or split",
    new DiscError("unsupportedIsz"),
    messages.unsupportedIsz,
  ],
  ["corrupt", new DiscError("invalidImage"), messages.invalidImage],
  ["unreadable", new Error("file read failed"), messages.operationFailed],
])(
  "describes a %s archive and permits another selection",
  async (_, error, message) => {
    prepare.mockRejectedValueOnce(error).mockResolvedValueOnce(iso)
    render(<Client messages={messages} lang="en" />)
    select(new File(["bad"], "Bad.isz"))

    expect((await screen.findByRole("alert")).textContent).toBe(message)
    expect(
      screen.getByRole("button", { name: messages.replaceFiles })
    ).toBeTruthy()
    expect(screen.queryByRole("button", { name: messages.convert })).toBeNull()
    select(image)
    expect(
      await screen.findByRole("button", { name: messages.convert })
    ).toBeTruthy()
    expect(screen.queryByRole("alert")).toBeNull()
  }
)

test("does not offer a partial ISO when decompression fails during conversion", async () => {
  vi.stubGlobal("showSaveFilePicker", undefined)
  prepare
    .mockResolvedValueOnce({
      ...iso,
      stream() {
        let started = false
        return new ReadableStream({
          pull(controller) {
            if (!started) {
              started = true
              controller.enqueue(bytes.subarray(0, 1))
              return
            }
            controller.error(new DiscError("invalidImage"))
          },
        })
      },
    })
    .mockResolvedValueOnce(iso)
  render(<Client messages={messages} lang="en" />)
  select(new File(["bad"], "Bad.isz"))
  await convert()

  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.invalidImage
  )
  expect(screen.queryByRole("button", { name: messages.saveIso })).toBeNull()
  expect(download).not.toHaveBeenCalled()
  select(image)
  await convert()
  expect(
    await screen.findByRole("button", { name: messages.saveIso })
  ).toBeTruthy()
})
