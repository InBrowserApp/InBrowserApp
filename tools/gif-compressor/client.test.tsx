import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import GifCompressor from "./client"
import messages from "./messages/en.json"
import type { Request, Result } from "./worker"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

class TestWorker {
  static instances: TestWorker[] = []
  onmessage: ((event: { data: Result }) => void) | null = null
  onerror: (() => void) | null = null
  postMessage = vi.fn<(request: Request) => void>()
  terminate = vi.fn()
  constructor() {
    TestWorker.instances.push(this)
  }
}

const currentWorker = () => TestWorker.instances.at(-1)!

beforeEach(() => {
  TestWorker.instances = []
  vi.clearAllMocks()
  vi.stubGlobal("Worker", TestWorker)
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

const file = (name = "motion.gif") =>
  new File(["GIF89a", new Uint8Array(2000)], name, { type: "image/gif" })
const button = (name: string) => screen.getByRole("button", { name })

function setup() {
  const view = render(<GifCompressor messages={messages} lang="en" />)
  const input =
    view.container.querySelector<HTMLInputElement>("input[type=file]")!
  return {
    pick: (next = file()) =>
      fireEvent.change(input, { target: { files: [next] } }),
  }
}

it("compresses the selected animation, reports the reduction, and downloads the result", async () => {
  const { pick } = setup()
  const image = file("motion.GIF")
  pick(image)
  await screen.findByText("motion.GIF")
  fireEvent.click(button(messages.compress))
  const worker = currentWorker()
  expect(worker.postMessage).toHaveBeenCalledWith({
    file: image,
    mode: "lossless",
  })
  const result = new Blob([new Uint8Array(800)], { type: "image/gif" })
  await act(async () =>
    worker.onmessage?.({ data: { kind: "success", blob: result } })
  )
  expect(screen.getByText("60.1% smaller")).toBeTruthy()
  fireEvent.click(button(messages.download))
  expect(downloadBlob).toHaveBeenCalledWith(result, "motion-compressed.gif")
  expect(worker.terminate).toHaveBeenCalledOnce()
})

it("reports no reduction and ignores an older worker after selecting another GIF", async () => {
  const { pick } = setup()
  pick()
  await screen.findByText("motion.gif")
  fireEvent.click(button(messages.compress))
  await act(async () => currentWorker().onmessage?.({ data: { kind: "same" } }))
  expect(screen.getByText(messages.noReduction)).toBeTruthy()
  expect(screen.queryByRole("button", { name: messages.download })).toBeNull()

  fireEvent.click(button(messages.compress))
  const old = currentWorker()
  pick(file("new.gif"))
  await screen.findByText("new.gif")
  expect(old.terminate).toHaveBeenCalledOnce()
  await act(async () => old.onmessage?.({ data: { kind: "failed" } }))
  expect(screen.queryByText(messages.error)).toBeNull()
})

it("leaves a valid selection in place after a non-GIF replacement or worker error", async () => {
  const { pick } = setup()
  pick()
  await screen.findByText("motion.gif")
  pick(new File(["not a gif"], "wrong.gif"))
  await screen.findByText(messages.invalid)
  expect(screen.getByText("motion.gif")).toBeTruthy()
  fireEvent.click(button(messages.compress))
  await act(async () => currentWorker().onerror?.())
  await waitFor(() => expect(screen.getByText(messages.error)).toBeTruthy())
  expect(button(messages.compress)).toBeTruthy()
})

it("restarts both preview URLs together and lets a user cancel a running compression", async () => {
  const { pick } = setup()
  pick()
  await screen.findByText("motion.gif")
  fireEvent.click(button(messages.compress))
  const first = currentWorker()
  await act(async () =>
    first.onmessage?.({
      data: {
        kind: "success",
        blob: new Blob(["smaller"], { type: "image/gif" }),
      },
    })
  )
  const original = await screen.findByRole("img", { name: messages.original })
  const result = await screen.findByRole("img", { name: messages.result })
  const originalUrl = original.getAttribute("src")
  const resultUrl = result.getAttribute("src")
  fireEvent.click(button(messages.replay))
  await waitFor(() => {
    expect(original.getAttribute("src")).not.toBe(originalUrl)
    expect(result.getAttribute("src")).not.toBe(resultUrl)
  })

  fireEvent.click(button(messages.compress))
  const second = currentWorker()
  fireEvent.click(button(messages.cancel))
  expect(second.terminate).toHaveBeenCalledOnce()
  expect(button(messages.compress)).toBeTruthy()
})
