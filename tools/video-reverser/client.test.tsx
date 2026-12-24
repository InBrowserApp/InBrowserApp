import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import { hasSingleVideoTrack } from "@workspace/local-media/preview"
import VideoReverser from "./client"
import { reverseVideo } from "./media"
import messages from "./messages/en.json"

vi.mock("./media", () => ({ reverseVideo: vi.fn() }))
vi.mock("@workspace/local-media/preview", () => ({
  hasSingleVideoTrack: vi.fn(),
}))
const change = vi.mocked(reverseVideo)
const single = vi.mocked(hasSingleVideoTrack)
const file = new File(["video"], "clip.mov", { type: "video/quicktime" })
const blob = new Blob(["result"], { type: "video/mp4" })

beforeEach(() => {
  change.mockReset().mockResolvedValue(blob)
  single.mockReset().mockResolvedValue(true)
})
afterEach(cleanup)

function setup() {
  const { container } = render(<VideoReverser messages={messages} />)
  const picker = container.querySelector('input[type="file"]')!
  return (next = file) =>
    fireEvent.change(picker, { target: { files: [next] } })
}

function loadSource() {
  const player = screen.getByLabelText(
    messages.sourcePreview
  ) as HTMLVideoElement
  Object.defineProperties(player, {
    videoWidth: { value: 640 },
  })
  fireEvent.loadedMetadata(player)
}

const button = (name: string) => screen.getByRole("button", { name })
const click = (name: string) => fireEvent.click(button(name))

it("exports muted by default and clears the preview when sound changes", async () => {
  const pick = setup()
  pick()
  loadSource()
  await waitFor(() => expect(single).toHaveBeenCalledOnce())
  click(messages.reverse)
  const download = await screen.findByRole("link", { name: messages.download })
  expect(download.getAttribute("download")).toBe("clip-reversed.mp4")
  expect(change).toHaveBeenCalledWith(file, false, expect.any(AbortSignal))
  fireEvent.loadedMetadata(screen.getByLabelText(messages.preview))
  fireEvent.error(screen.getByLabelText(messages.preview))
  expect(screen.getByText(messages.previewError)).toBeTruthy()
  expect(screen.getByRole("link")).toBe(download)
  expect(screen.queryByLabelText(messages.preview)).toBeNull()
  fireEvent.click(screen.getByRole("checkbox"))
  expect(screen.queryByRole("link")).toBeNull()
  click(messages.reverse)
  await screen.findByRole("link")
  expect(change).toHaveBeenLastCalledWith(file, true, expect.any(AbortSignal))
})
it("allows export even when the browser cannot preview a file", async () => {
  const pick = setup()
  pick()
  single.mockRejectedValueOnce(new Error())
  loadSource()
  await screen.findByText(messages.sourcePreviewError)
  pick()
  fireEvent.error(screen.getByLabelText(messages.sourcePreview))
  expect(screen.getByText(messages.sourcePreviewError)).toBeTruthy()
  click(messages.reverse)
  await screen.findByRole("link")
})
it("rejects large files and disables repeated exports for long clips", async () => {
  const pick = setup()
  const large = new File([], "large.mp4")
  Object.defineProperty(large, "size", { value: 104857601 })
  pick(large)
  expect(screen.getByRole("alert").textContent).toBe(messages.tooLarge)
  pick()
  change.mockResolvedValueOnce(null)
  click(messages.reverse)
  expect((await screen.findByRole("alert")).textContent).toBe(messages.tooLong)
  expect(button(messages.reverse).hasAttribute("disabled")).toBe(true)
})
it("cancels stale output and makes export failure retryable", async () => {
  const pick = setup()
  pick()
  let finish!: (result: Blob) => void
  change.mockImplementationOnce(
    () =>
      new Promise((resolve) => {
        finish = resolve
      })
  )
  click(messages.reverse)
  await waitFor(() => expect(change).toHaveBeenCalledOnce())
  click(messages.cancel)
  expect(change.mock.calls[0]![2].aborted).toBe(true)
  await act(async () => finish(blob))
  expect(screen.queryByRole("link", { name: messages.download })).toBeNull()
  change.mockRejectedValueOnce(new Error("Invalid media"))
  click(messages.reverse)
  expect((await screen.findByRole("alert")).textContent).toBe(messages.failed)
  fireEvent.click(screen.getByRole("checkbox"))
  expect(screen.queryByRole("alert")).toBeNull()
  click(messages.reverse)
  expect(
    await screen.findByRole("link", { name: messages.download })
  ).toBeTruthy()
})
