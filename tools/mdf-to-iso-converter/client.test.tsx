import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import {
  DiscError,
  IncompatibleMdfTrack,
  prepareMdfIso,
} from "@workspace/disc-image"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { afterEach, expect, test, vi } from "vitest"

import Client from "./client"
import messages from "./messages/en.json"

import type { IsoOutput } from "@workspace/disc-image"

vi.mock("@workspace/disc-image", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@workspace/disc-image")>()),
  prepareMdfIso: vi.fn(),
}))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

const prepare = vi.mocked(prepareMdfIso)
const download = vi.mocked(downloadBlob)
const image = new File(["image"], "Sample.mdf")
const descriptor = new File(["descriptor"], "Sample.mds")
const bytes = new Uint8Array([1, 2, 3, 4])
const iso: IsoOutput = {
  name: "Sample.iso",
  size: bytes.length,
  hasOtherTracks: true,
  stream: () =>
    new ReadableStream({
      start(controller) {
        controller.enqueue(bytes.subarray(0, 2))
        controller.enqueue(bytes.subarray(2))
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

function deferred<T>() {
  let resolve!: (value: T) => void
  const promise = new Promise<T>((done) => {
    resolve = done
  })
  return { promise, resolve }
}

async function convert() {
  fireEvent.click(await screen.findByRole("button", { name: messages.convert }))
}

test("keeps the descriptor when adding its MDF and downloads the converted bytes", async () => {
  vi.stubGlobal("showSaveFilePicker", undefined)
  prepare.mockResolvedValue(iso)
  render(<Client messages={messages} lang="en" />)
  select(descriptor)

  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.missingMdf
  )
  fireEvent.drop(screen.getByRole("button", { name: messages.addFiles }), {
    dataTransfer: { files: [new File(["other"], "Photo.png")] },
  })
  expect(screen.getByRole("alert").textContent).toBe(messages.unsupportedFile)
  select(image)
  await screen.findByText(messages.audioOmitted)
  expect(prepare).toHaveBeenCalledWith(image, descriptor)
  expect(screen.getByText(iso.name)).toBeTruthy()

  await convert()
  const save = await screen.findByRole("button", { name: messages.saveIso })
  expect(download).not.toHaveBeenCalled()
  fireEvent.click(save)
  const [blob, filename] = download.mock.calls[0]!
  expect(filename).toBe("Sample.iso")
  expect(new Uint8Array(await blob.arrayBuffer())).toEqual(bytes)
})

test("writes the ISO directly to the file chosen through the native picker", async () => {
  const written: number[] = []
  const close = vi.fn()
  const picker = vi.fn(async () => ({
    createWritable: async () =>
      new WritableStream<Uint8Array>({
        write(chunk) {
          written.push(...chunk)
        },
        close,
      }),
  }))
  vi.stubGlobal("showSaveFilePicker", picker)
  prepare.mockResolvedValue(iso)
  render(<Client messages={messages} lang="en" />)
  select(image)

  await convert()
  expect(await screen.findByText(messages.written)).toBeTruthy()
  expect(picker).toHaveBeenCalledWith({ suggestedName: "Sample.iso" })
  expect(written).toEqual(Array.from(bytes))
  expect(close).toHaveBeenCalledOnce()
  expect(screen.queryByRole("button", { name: messages.saveIso })).toBeNull()
})

test.each(["SecurityError", "NotAllowedError"])(
  "makes an ISO download available if the native picker throws %s",
  async (name) => {
    vi.stubGlobal(
      "showSaveFilePicker",
      vi.fn().mockRejectedValue(new DOMException("Picker unavailable", name))
    )
    prepare.mockResolvedValue(iso)
    render(<Client messages={messages} lang="en" />)
    select(image)

    await convert()
    expect(
      await screen.findByRole("button", { name: messages.saveIso })
    ).toBeTruthy()
    expect(screen.queryByRole("alert")).toBeNull()
  }
)

test("leaves the ready output available after dismissing the native picker", async () => {
  vi.stubGlobal(
    "showSaveFilePicker",
    vi
      .fn()
      .mockRejectedValue(new DOMException("Picker dismissed", "AbortError"))
  )
  prepare.mockResolvedValue(iso)
  render(<Client messages={messages} lang="en" />)
  select(image)

  await convert()
  await screen.findByRole("button", { name: messages.convert })
  expect(screen.queryByText(messages.written)).toBeNull()
  expect(screen.queryByRole("alert")).toBeNull()
})

test("cancels a streaming conversion and keeps its prepared image available to retry", async () => {
  vi.stubGlobal("showSaveFilePicker", undefined)
  const reading = vi.fn()
  const cancel = vi.fn()
  prepare.mockResolvedValue({
    ...iso,
    stream: () => new ReadableStream({ pull: reading, cancel }),
  })
  render(<Client messages={messages} lang="en" />)
  select(image)

  await convert()
  await waitFor(() => expect(reading).toHaveBeenCalled())
  fireEvent.click(screen.getByRole("button", { name: messages.cancel }))
  await waitFor(() => expect(cancel).toHaveBeenCalled())
  expect(screen.getByRole("button", { name: messages.convert })).toBeTruthy()
  expect(screen.queryByRole("button", { name: messages.saveIso })).toBeNull()
})

test("discards a native save still opening its destination when a different image is selected", async () => {
  const abort = vi.fn()
  const write = vi.fn()
  const destination = deferred<WritableStream<Uint8Array>>()
  const createWritable = vi.fn(() => destination.promise)
  vi.stubGlobal(
    "showSaveFilePicker",
    vi.fn(async () => ({ createWritable }))
  )
  prepare.mockResolvedValueOnce(iso).mockResolvedValueOnce({
    ...iso,
    name: "Replacement.iso",
  })
  render(<Client messages={messages} lang="en" />)
  select(image)
  await convert()
  await waitFor(() => expect(createWritable).toHaveBeenCalledOnce())

  select(new File(["image"], "Replacement.mdf"))
  await screen.findByText("Replacement.iso")
  await act(async () => {
    destination.resolve(new WritableStream({ write, abort }))
  })
  await waitFor(() => expect(abort).toHaveBeenCalled())
  expect(write).not.toHaveBeenCalled()
  expect(screen.queryByText(messages.written)).toBeNull()
  expect(screen.queryByRole("alert")).toBeNull()
})

test("preserves a typed streaming error so the user can add the descriptor and retry", async () => {
  vi.stubGlobal("showSaveFilePicker", undefined)
  prepare
    .mockResolvedValueOnce({
      ...iso,
      stream: () =>
        new ReadableStream({
          start(controller) {
            controller.error(new DiscError("unsupportedFilesystem"))
          },
        }),
    })
    .mockResolvedValueOnce(iso)
  render(<Client messages={messages} lang="en" />)
  select(image)

  await convert()
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.invalidImage
  )
  expect(screen.getByRole("button", { name: messages.addFiles })).toBeTruthy()
  expect(screen.queryByRole("button", { name: messages.convert })).toBeNull()
  select(descriptor)
  await screen.findByRole("button", { name: messages.convert })
  expect(prepare).toHaveBeenLastCalledWith(image, descriptor)
})

test("explains duplicate images, incompatible tracks, and other failed reads", async () => {
  prepare
    .mockRejectedValueOnce(new IncompatibleMdfTrack())
    .mockRejectedValueOnce(new Error("read failed"))
  render(<Client messages={messages} lang="en" />)
  select(image, new File(["image"], "Second.mdf"))
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.ambiguousInput
  )
  select(image, descriptor)
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.incompatibleTrack
  )
  select(image)
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.operationFailed
  )
})
