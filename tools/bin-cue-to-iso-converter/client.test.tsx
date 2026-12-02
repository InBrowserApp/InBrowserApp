import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import {
  DiscError,
  MissingCueFiles,
  prepareCueIso,
} from "@workspace/disc-image"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { afterEach, expect, test, vi } from "vitest"

import Client from "./client"
import messages from "./messages/en.json"
import french from "./messages/fr.json"

import type { IsoOutput } from "@workspace/disc-image"

vi.mock("@workspace/disc-image", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@workspace/disc-image")>()),
  prepareCueIso: vi.fn(),
}))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

const prepare = vi.mocked(prepareCueIso)
const download = vi.mocked(downloadBlob)
const cue = new File(["descriptor"], "Backup.CUE")
const first = new File(["first"], "First.BIN")
const second = new File(["second"], "Deuxième.bin")
const bytes = new Uint8Array([1, 2, 3])
const iso: IsoOutput = {
  name: "Backup.iso",
  size: bytes.length,
  hasOtherTracks: true,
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

function select(...files: File[]) {
  fireEvent.change(document.querySelector('input[type="file"]')!, {
    target: { files },
  })
}

test("locally lists the missing BINs, retains companions, and produces a downloadable ISO", async () => {
  vi.stubGlobal("showSaveFilePicker", undefined)
  prepare
    .mockRejectedValueOnce(new MissingCueFiles([first.name, second.name]))
    .mockRejectedValueOnce(new MissingCueFiles([second.name]))
    .mockResolvedValueOnce(iso)
  render(<Client messages={french} lang="fr" />)
  select(cue)

  expect((await screen.findByRole("alert")).textContent).toBe(
    `${french.missingBin} \u2068${first.name}\u2069 et \u2068${second.name}\u2069`
  )
  fireEvent.drop(screen.getByRole("button", { name: french.addFiles }), {
    dataTransfer: { files: [first] },
  })
  expect((await screen.findByRole("alert")).textContent).toBe(
    `${french.missingBin} \u2068${second.name}\u2069`
  )
  select(second)
  await screen.findByText(french.audioOmitted)
  expect(prepare.mock.calls).toEqual([
    [[], cue],
    [[first], cue],
    [[first, second], cue],
  ])
  expect(screen.getByText(iso.name)).toBeTruthy()

  fireEvent.click(screen.getByRole("button", { name: french.convert }))
  fireEvent.click(await screen.findByRole("button", { name: french.saveIso }))
  const [output, filename] = download.mock.calls[0]!
  expect(filename).toBe("Backup.iso")
  expect(new Uint8Array(await output.arrayBuffer())).toEqual(bytes)
})

test("lets the user supplement an unreadable standalone BIN with its CUE", async () => {
  prepare.mockRejectedValueOnce(new DiscError("unsupportedFilesystem"))
  prepare.mockResolvedValueOnce({ ...iso, hasOtherTracks: false })
  render(<Client messages={messages} lang="en" />)
  select(first)

  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.invalidImage
  )
  await screen.findByRole("button", { name: messages.addFiles })
  select(cue)
  expect(
    await screen.findByRole("button", { name: messages.convert })
  ).toBeTruthy()
  expect(prepare).toHaveBeenLastCalledWith([first], cue)
  expect(screen.queryByText(messages.audioOmitted)).toBeNull()
})

test("asks the user to select one disc when the selection contains only two BINs", async () => {
  render(<Client messages={messages} lang="en" />)
  select(first, second)
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.ambiguousInput
  )
  expect(prepare).not.toHaveBeenCalled()
})

test.each([
  [new DiscError("unsupportedFilesystem"), messages.unsupportedFilesystem],
  [new DiscError("invalidImage"), messages.invalidImage],
  [new Error("file read failed"), messages.operationFailed],
])(
  "shows the correct repair path when conversion preparation fails",
  async (error, message) => {
    prepare.mockRejectedValue(error)
    render(<Client messages={messages} lang="en" />)
    select(cue, first)

    expect((await screen.findByRole("alert")).textContent).toBe(message)
    expect(
      screen.getByRole("button", { name: messages.replaceFiles })
    ).toBeTruthy()
  }
)
