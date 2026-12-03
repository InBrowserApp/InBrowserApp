import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import Client from "./client"
import messages from "./messages/en.json"
import type { Request, Result } from "./worker"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

class WorkerMock {
  static requests: Request[] = []
  static terminated = vi.fn()
  static pause = false
  static fail = false
  onmessage?: (event: MessageEvent<Result | null>) => void
  onerror?: () => void
  postMessage(data: Request) {
    WorkerMock.requests.push(data)
    if (WorkerMock.pause) return
    queueMicrotask(() => {
      if (WorkerMock.fail) this.onerror?.()
      else
        this.onmessage?.(
          new MessageEvent("message", {
            data:
              data.kind === "inspect"
                ? data.files.map((file) => (file.name === "bad.tif" ? 0 : 4))
                : new Blob(["result"]),
          })
        )
    })
  }
  terminate() {
    WorkerMock.terminated()
  }
}

vi.stubGlobal("Worker", WorkerMock)
afterEach(() => {
  cleanup()
  WorkerMock.requests = []
  WorkerMock.pause = false
  WorkerMock.fail = false
  vi.clearAllMocks()
})

const button = (name: string) => screen.getByRole("button", { name })
const scan = (name: string) => new File(["TIFF"], name)

test("reorders files and cancels a long export without losing the file list", async () => {
  const { container } = render(<Client lang="en" messages={messages} />)
  const input = container.querySelector('input[type="file"]')!
  fireEvent.change(input, {
    target: { files: [scan("a.tif"), scan("b.tif"), scan("bad.tif")] },
  })
  await screen.findByText(messages.unreadable)
  fireEvent.click(button("Remove bad.tif"))
  fireEvent.click(button("Move b.tif up"))
  WorkerMock.pause = true
  fireEvent.click(button(messages.mergeDownload))
  expect(screen.getByRole("status").textContent).toBe(messages.working)
  fireEvent.click(button(messages.cancel))
  expect(vi.mocked(downloadBlob)).not.toHaveBeenCalled()
  expect(
    (WorkerMock.requests.at(-1) as { files: File[] }).files.map(
      ({ name }) => name
    )
  ).toEqual(["b.tif", "a.tif"])
  WorkerMock.pause = false
  fireEvent.click(button(messages.mergeDownload))
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "merged.tif")
  )
})

test("supports selecting, validating, and retrying a page export", async () => {
  const { container } = render(<Client lang="en" messages={messages} />)
  const split = screen.getByRole("tab", { name: messages.split })
  fireEvent.mouseDown(split, { button: 0, ctrlKey: false })
  const input = container.querySelectorAll('input[type="file"]')[1]!
  fireEvent.change(input, { target: { files: [scan("bad.tif")] } })
  await screen.findByRole("alert")
  fireEvent.change(input, { target: { files: [scan("good.tif")] } })
  const range = await screen.findByRole("textbox", { name: messages.pages })
  fireEvent.change(range, { target: { value: "0" } })
  expect((button(messages.extractDownload) as HTMLButtonElement).disabled).toBe(
    true
  )
  fireEvent.change(range, { target: { value: "2-3" } })
  WorkerMock.fail = true
  fireEvent.click(button(messages.extractDownload))
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.exportError
  )
  WorkerMock.fail = false
  fireEvent.click(button(messages.splitDownload))
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(
      expect.any(Blob),
      "good-pages.zip"
    )
  )
  expect(WorkerMock.requests.at(-1)).toMatchObject({
    kind: "extract",
    pages: [1, 2],
    separate: true,
  })
})

test("includes runnable scan examples for both modes", async () => {
  render(<Client lang="en" messages={messages} />)
  fireEvent.click(button(messages.example))
  expect(await screen.findByText("scan-front.tif")).toBeTruthy()
  fireEvent.mouseDown(screen.getByRole("tab", { name: messages.split }), {
    button: 0,
    ctrlKey: false,
  })
  fireEvent.click(button(messages.splitExample))
  expect(await screen.findByText("archived-scan.tif")).toBeTruthy()
  expect(
    await screen.findByRole("textbox", { name: messages.pages })
  ).toBeTruthy()
})

test("stops reading a superseded scan when another is selected", async () => {
  const { container } = render(<Client lang="en" messages={messages} />)
  fireEvent.mouseDown(screen.getByRole("tab", { name: messages.split }), {
    button: 0,
    ctrlKey: false,
  })
  const input = container.querySelectorAll('input[type="file"]')[1]!
  WorkerMock.pause = true
  fireEvent.change(input, { target: { files: [scan("first.tif")] } })
  WorkerMock.pause = false
  fireEvent.change(input, { target: { files: [scan("replacement.tif")] } })
  expect(WorkerMock.terminated).toHaveBeenCalledOnce()
  expect(
    await screen.findByRole("textbox", { name: messages.pages })
  ).toBeTruthy()
  expect(screen.getByText("replacement.tif")).toBeTruthy()
  expect(screen.queryByText("first.tif")).toBeNull()
})
