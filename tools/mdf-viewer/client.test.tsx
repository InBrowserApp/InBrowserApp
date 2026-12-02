import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { DiscError, openMdfImage } from "@workspace/disc-image"
import { afterEach, expect, test, vi } from "vitest"

import Client from "./client"
import messages from "./messages/en.json"

import type { DiscVolume } from "@workspace/disc-image"

vi.mock("@workspace/disc-image", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@workspace/disc-image")>()),
  openMdfImage: vi.fn(),
}))

const open = vi.mocked(openMdfImage)
const volume: DiscVolume = {
  label: "Sample disc",
  root: { kind: "folder", name: "", list: async () => [] },
}

afterEach(() => {
  cleanup()
  vi.resetAllMocks()
})

function select(...files: File[]) {
  fireEvent.change(document.querySelector('input[type="file"]')!, {
    target: { files },
  })
}

test("keeps a descriptor selected while the user adds its MDF file", async () => {
  open.mockResolvedValue(volume)
  render(<Client messages={messages} lang="en" />)
  const descriptor = new File(["descriptor"], "Sample.MDS")
  const image = new File(["image"], "Sample.MDF")
  select(descriptor)

  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.missingMdf
  )
  expect(open).not.toHaveBeenCalled()
  const add = screen.getByRole("button", { name: messages.addFiles })
  fireEvent.drop(add, {
    dataTransfer: { files: [new File(["other"], "photo.png")] },
  })
  expect(screen.getByRole("alert").textContent).toBe(messages.unsupportedFile)
  expect(screen.getByText("Sample.MDS")).toBeTruthy()
  expect(screen.getByRole("button", { name: messages.addFiles })).toBe(add)

  select(image)
  expect(await screen.findByText(messages.empty)).toBeTruthy()
  expect(open).toHaveBeenCalledWith(image, descriptor)
  expect(screen.queryByRole("alert")).toBeNull()
})

test("offers to add an MDS descriptor after a standalone MDF cannot be read", async () => {
  open
    .mockRejectedValueOnce(new DiscError("unsupportedFilesystem"))
    .mockResolvedValueOnce(volume)
  render(<Client messages={messages} lang="en" />)
  const image = new File(["image"], "Sample.mdf")
  const descriptor = new File(["descriptor"], "Sample.mds")
  select(image)

  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.invalidImage
  )
  fireEvent.drop(screen.getByRole("button", { name: messages.addFiles }), {
    dataTransfer: { files: [descriptor] },
  })
  expect(await screen.findByText("Sample disc")).toBeTruthy()
  expect(open.mock.calls).toEqual([
    [image, undefined],
    [image, descriptor],
  ])
})

test("opens a fully selected pair as a replacement for a pending descriptor", async () => {
  open.mockResolvedValue(volume)
  render(<Client messages={messages} lang="en" />)
  const incomplete = new File(["descriptor"], "First.mds")
  const image = new File(["image"], "Second.mdf")
  const descriptor = new File(["descriptor"], "Second.mds")
  select(incomplete)

  await screen.findByRole("button", { name: messages.addFiles })
  select(descriptor, image)
  expect(await screen.findByText("Sample disc")).toBeTruthy()
  expect(open).toHaveBeenCalledOnce()
  expect(open).toHaveBeenCalledWith(image, descriptor)
})

test.each([".mdf", ".mds"])(
  "asks the user to choose one image when given two %s files",
  async (extension) => {
    render(<Client messages={messages} lang="en" />)
    select(
      new File(["one"], "First" + extension),
      new File(["two"], "Second" + extension)
    )
    expect((await screen.findByRole("alert")).textContent).toBe(
      messages.ambiguousInput
    )
    expect(open).not.toHaveBeenCalled()
  }
)

test("lets the user replace an unreadable pair and retry after an unexpected error", async () => {
  open
    .mockRejectedValueOnce(new DiscError("invalidImage"))
    .mockRejectedValueOnce(new Error("read failed"))
    .mockResolvedValueOnce(volume)
  render(<Client messages={messages} lang="en" />)
  const image = new File(["image"], "Sample.mdf")
  select(image, new File(["descriptor"], "Sample.mds"))

  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.invalidImage
  )
  expect(
    screen.getByRole("button", { name: messages.replaceFiles })
  ).toBeTruthy()
  select(image)
  await waitFor(() =>
    expect(screen.getByRole("alert").textContent).toBe(messages.operationFailed)
  )
  select(image)
  expect(await screen.findByText("Sample disc")).toBeTruthy()
  expect(screen.queryByRole("alert")).toBeNull()
})

test("explains when a complete pair contains no supported filesystem", async () => {
  open.mockRejectedValue(new DiscError("unsupportedFilesystem"))
  render(<Client messages={messages} lang="en" />)
  select(
    new File(["image"], "Sample.mdf"),
    new File(["descriptor"], "Sample.mds")
  )
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.unsupportedFilesystem
  )
  expect(
    screen.getByRole("button", { name: messages.replaceFiles })
  ).toBeTruthy()
})
