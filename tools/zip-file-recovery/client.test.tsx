import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import { recoverZip } from "@workspace/archive/recover-zip"
import { createZip } from "@workspace/archive/write-zip"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import Client from "./client"
import messages from "./messages/en.json"

vi.mock("@workspace/archive/recover-zip", () => ({ recoverZip: vi.fn() }))
vi.mock("@workspace/archive/write-zip", () => ({ createZip: vi.fn() }))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

const file = new File(["contents"], "plan.txt")
const result = {
  entries: [{ path: "festival/plan.txt", file }],
  skipped: ["broken.csv"],
  partial: true,
}

beforeEach(() => {
  vi.resetAllMocks()
  vi.mocked(recoverZip).mockResolvedValue(result)
})
afterEach(cleanup)

function mount() {
  const { container } = render(<Client messages={messages} lang="en" />)
  const input = container.querySelector("input[type=file]")!
  return (name = "festival.zip") =>
    fireEvent.change(input, { target: { files: [new File([], name)] } })
}

it("shows partial recovery and downloads a single file or a new ZIP", async () => {
  const open = mount()
  const zip = new Blob(["new zip"])
  vi.mocked(createZip).mockResolvedValue(zip)
  open()
  expect(await screen.findByText(messages.partial)).toBeTruthy()
  expect(screen.getByRole("status").textContent).toBe("Files recovered: 1")
  expect(screen.getByText("broken.csv")).toBeTruthy()
  fireEvent.click(
    screen.getByRole("button", { name: "Download festival/plan.txt" })
  )
  expect(downloadBlob).toHaveBeenCalledWith(file, "plan.txt")
  const download = screen.getByRole("button", { name: messages.downloadAll })
  fireEvent.click(download)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(zip, "festival - recovered.zip")
  )
  fireEvent.click(download)
  expect(createZip).toHaveBeenCalledOnce()
  expect(downloadBlob).toHaveBeenCalledTimes(3)
})

it("supports cancellation, unreadable inputs, and empty results", async () => {
  const open = mount()
  let finish: () => void = () => {}
  vi.mocked(recoverZip).mockImplementationOnce(
    () =>
      new Promise((resolve) => {
        finish = () => resolve(result)
      })
  )
  open()
  await screen.findByText(messages.scanning)
  fireEvent.click(screen.getByRole("button", { name: messages.cancel }))
  await act(async () => finish())
  expect(screen.queryByText(messages.partial)).toBeNull()
  vi.mocked(recoverZip).mockRejectedValueOnce(new Error("open"))
  open("broken.zip")
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.openError
  )
  vi.mocked(recoverZip).mockResolvedValueOnce({
    entries: [],
    skipped: [],
    partial: false,
  })
  open("empty.zip")
  await waitFor(() =>
    expect(screen.getByRole("status").textContent).toBe(messages.none)
  )
})

it("keeps individual downloads after stopping or failing to package a ZIP", async () => {
  const open = mount()
  open()
  const pack = await screen.findByRole("button", { name: messages.downloadAll })
  let finish: () => void = () => {}
  vi.mocked(createZip).mockImplementationOnce(
    () =>
      new Promise((resolve) => {
        finish = () => resolve(new Blob())
      })
  )
  fireEvent.click(pack)
  await screen.findByText(messages.packing)
  fireEvent.click(screen.getByRole("button", { name: messages.cancel }))
  await act(async () => finish())
  expect(downloadBlob).not.toHaveBeenCalled()
  vi.mocked(createZip).mockRejectedValueOnce(new Error("pack"))
  fireEvent.click(pack)
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.packError
  )
  expect(
    screen.getByRole("button", { name: "Download festival/plan.txt" })
  ).toBeTruthy()
})
