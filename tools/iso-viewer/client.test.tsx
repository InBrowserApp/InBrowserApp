import { DiscError, openDiscImage } from "@workspace/disc-image"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"

import Client from "./client"
import messages from "./messages/en.json"

import type {
  DiscEntry,
  DiscFile,
  DiscFolder,
  DiscVolume,
} from "@workspace/disc-image"

vi.mock("@workspace/disc-image", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@workspace/disc-image")>()),
  openDiscImage: vi.fn(),
}))
vi.mock("@workspace/ui/lib/download-blob", () => ({
  downloadBlob: vi.fn(),
}))

const open = vi.mocked(openDiscImage)
const download = vi.mocked(downloadBlob)

afterEach(() => {
  cleanup()
  vi.resetAllMocks()
})

function folder(name: string, entries: DiscEntry[] = []): DiscFolder {
  return { kind: "folder", name, list: async () => [...entries] }
}

function volume(entries: DiscEntry[] = [], label = ""): DiscVolume {
  return { root: folder("", entries), label }
}

function discFile(name: string, blob = new Blob(["readme"])): DiscFile {
  return { kind: "file", name, size: blob.size, download: async () => blob }
}

function deferred<T>() {
  let resolve!: (value: T) => void
  const promise = new Promise<T>((done) => {
    resolve = done
  })
  return { promise, resolve }
}

function select(name: string) {
  const file = new File(["image"], name)
  fireEvent.change(document.querySelector('input[type="file"]')!, {
    target: { files: [file] },
  })
  return file
}

test("drops a disc, sorts and navigates its files, and downloads the selected entry", async () => {
  const readme = new Blob(["readme"])
  open.mockResolvedValue(
    volume(
      [
        discFile("File 10.txt"),
        folder("Docs", [discFile("Readme.txt", readme)]),
        discFile("File 2.txt"),
        folder("Empty"),
      ],
      "DATA_DISC"
    )
  )
  render(<Client messages={messages} lang="en" />)

  const image = new File(["image"], "disc.ISO")
  fireEvent.drop(screen.getByRole("button", { name: messages.chooseFile }), {
    dataTransfer: { files: [image] },
  })
  expect(screen.getByRole("status").textContent).toBe(messages.working)
  await screen.findByText("DATA_DISC")
  expect(open).toHaveBeenCalledWith(image)
  expect(
    screen
      .getAllByRole("listitem")
      .slice(1)
      .map((row) => row.textContent)
  ).toEqual([
    "Docs",
    "Empty",
    "File 2.txt6 BDownload",
    "File 10.txt6 BDownload",
  ])

  fireEvent.click(screen.getByRole("button", { name: "Docs" }))
  const button = await screen.findByRole("button", {
    name: "Download Readme.txt",
  })
  expect(document.activeElement).toBe(screen.getByRole("navigation"))
  fireEvent.click(button)
  await waitFor(() =>
    expect(download).toHaveBeenCalledWith(readme, "Readme.txt")
  )

  fireEvent.click(screen.getByRole("button", { name: messages.root }))
  fireEvent.click(await screen.findByRole("button", { name: "Empty" }))
  expect(await screen.findByText(messages.empty)).toBeTruthy()
})

test("distinguishes invalid file selections from unreadable images and allows replacement", async () => {
  open
    .mockRejectedValueOnce(new DiscError("invalidImage"))
    .mockResolvedValueOnce(volume())
  render(<Client messages={messages} lang="en" />)

  select("photo.png")
  expect(screen.getByRole("alert").textContent).toBe(messages.unsupportedFile)
  expect(open).not.toHaveBeenCalled()
  select("broken.isz")
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.invalidImage
  )
  expect(screen.getByText("broken.isz")).toBeTruthy()

  select("good.isz")
  expect(await screen.findByText(messages.empty)).toBeTruthy()
  expect(screen.queryByRole("alert")).toBeNull()
})

test("keeps the current folder when reading a different folder fails", async () => {
  const docs = folder("Docs")
  docs.list = vi
    .fn(docs.list)
    .mockRejectedValueOnce(new Error("unexpected read failure"))
  open.mockResolvedValue(volume([docs]))
  render(<Client messages={messages} lang="en" />)
  select("docs.iso")

  fireEvent.click(await screen.findByRole("button", { name: "Docs" }))
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.operationFailed
  )
  fireEvent.click(screen.getByRole("button", { name: "Docs" }))
  expect(await screen.findByText(messages.empty)).toBeTruthy()
  expect(screen.queryByRole("alert")).toBeNull()
})

test("shows only the latest image and folder selection when older reads finish late", async () => {
  const slowImage = deferred<DiscVolume>()
  const slowFolder = deferred<DiscEntry[]>()
  open
    .mockReturnValueOnce(slowImage.promise)
    .mockResolvedValueOnce(
      volume([
        { kind: "folder", name: "Slow folder", list: () => slowFolder.promise },
        folder("Fast folder"),
      ])
    )
  render(<Client messages={messages} lang="en" />)

  select("slow.iso")
  select("fast.iso")
  fireEvent.click(await screen.findByRole("button", { name: "Slow folder" }))
  fireEvent.click(screen.getByRole("button", { name: "Fast folder" }))
  expect(await screen.findByText(messages.empty)).toBeTruthy()
  await act(async () => {
    slowImage.resolve(volume([discFile("Old image.txt")]))
    slowFolder.resolve([discFile("Old folder.txt")])
  })
  expect(
    screen.getByText("Fast folder").closest('[aria-current="location"]')
  ).toBeTruthy()
  expect(screen.queryByText("Old image.txt")).toBeNull()
  expect(screen.queryByText("Old folder.txt")).toBeNull()
})

test("reports a failed download and discards downloads from a replaced image", async () => {
  const file = discFile("Readme.txt")
  const lateDownload = deferred<Blob>()
  file.download = vi
    .fn()
    .mockRejectedValueOnce(new DiscError("invalidImage"))
    .mockReturnValueOnce(lateDownload.promise)
  open.mockResolvedValueOnce(volume([file])).mockResolvedValueOnce(volume())
  render(<Client messages={messages} lang="en" />)
  select("first.iso")

  const button = await screen.findByRole("button", {
    name: "Download Readme.txt",
  })
  fireEvent.click(button)
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.invalidImage
  )
  fireEvent.click(button)
  expect(button).toHaveProperty("disabled", true)
  expect(screen.queryByRole("alert")).toBeNull()
  select("second.isz")

  await screen.findByText(messages.empty)
  await act(async () => lateDownload.resolve(new Blob(["old file"])))
  expect(download).not.toHaveBeenCalled()
  expect(screen.queryByRole("alert")).toBeNull()
})
