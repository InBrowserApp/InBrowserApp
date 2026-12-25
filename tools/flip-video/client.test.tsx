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
import FlipVideo from "./client"
import { flipVideo } from "./media"
import messages from "./messages/en.json"

vi.mock("./media", () => ({ flipVideo: vi.fn() }))
vi.mock("@workspace/local-media/preview", () => ({
  hasSingleVideoTrack: vi.fn(),
}))
const change = vi.mocked(flipVideo)
const single = vi.mocked(hasSingleVideoTrack)
const file = new File(["video"], "clip.webm", { type: "video/webm" })
const blob = new Blob(["result"], { type: "video/mp4" })

beforeEach(() => {
  change.mockReset().mockResolvedValue(blob)
  single.mockReset().mockResolvedValue(true)
})
afterEach(cleanup)

function setup() {
  const { container } = render(<FlipVideo messages={messages} />)
  const picker = container.querySelector('input[type="file"]')!
  return (next = file) =>
    fireEvent.change(picker, { target: { files: [next] } })
}

function loadSource() {
  const player = screen.getByLabelText(
    messages.sourcePreview
  ) as HTMLVideoElement
  Object.defineProperties(player, {
    duration: { value: 10 },
    videoWidth: { value: 640 },
  })
  fireEvent.loadedMetadata(player)
}

const button = (name: string) => screen.getByRole("button", { name })
const click = (name: string) => fireEvent.click(button(name))

it("exports MP4 and preserves the download if output playback fails", async () => {
  const pick = setup()
  pick()
  loadSource()
  await waitFor(() => expect(single).toHaveBeenCalledOnce())
  fireEvent.change(screen.getByRole("slider"), { target: { value: "4" } })
  expect(
    (screen.getByLabelText(messages.sourcePreview) as HTMLVideoElement)
      .currentTime
  ).toBe(4)
  click(messages.export)
  const download = await screen.findByRole("link", { name: messages.download })

  expect(download.getAttribute("download")).toBe("clip-flipped.mp4")
  expect(change).toHaveBeenCalledWith(
    file,
    "horizontal",
    expect.any(AbortSignal)
  )
  fireEvent.loadedMetadata(screen.getByLabelText(messages.preview))
  fireEvent.error(screen.getByLabelText(messages.preview))
  expect(screen.getByText(messages.previewError)).toBeTruthy()
  expect(screen.getByRole("link")).toBe(download)
  expect(screen.queryByLabelText(messages.preview)).toBeNull()
  fireEvent.click(screen.getByLabelText(messages.vertical))
  expect(screen.queryByRole("link")).toBeNull()
  expect(screen.getByLabelText(messages.sourcePreview).style.transform).toBe(
    "scaleY(-1)"
  )
  click(messages.export)
  await screen.findByRole("link")
  expect(change).toHaveBeenLastCalledWith(
    file,
    "vertical",
    expect.any(AbortSignal)
  )
})
it("allows export even when the browser cannot preview a file", async () => {
  const pick = setup()
  pick()
  single.mockRejectedValueOnce(new Error())
  loadSource()
  await screen.findByText(messages.sourcePreviewError)
  fireEvent.click(screen.getByLabelText(messages.vertical))
  screen.getByText(messages.sourcePreviewError)
  pick()
  fireEvent.error(screen.getByLabelText(messages.sourcePreview))
  expect(screen.getByText(messages.sourcePreviewError)).toBeTruthy()
  click(messages.export)
  await screen.findByRole("link")
})
it("rejects large files before conversion", async () => {
  const pick = setup()
  const large = new File([], "large.webm")
  Object.defineProperty(large, "size", { value: 104857601 })
  pick(large)
  expect(screen.getByRole("alert").textContent).toBe(messages.tooLarge)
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
  click(messages.export)
  await waitFor(() => expect(change).toHaveBeenCalledOnce())
  button(messages.cancel).focus()
  click(messages.cancel)
  expect(document.activeElement).toBe(button(messages.export))
  expect(change.mock.calls[0]![2].aborted).toBe(true)
  await act(async () => finish(blob))
  expect(screen.queryByRole("link", { name: messages.download })).toBeNull()
  fireEvent.error(screen.getByLabelText(messages.sourcePreview))
  change.mockRejectedValueOnce(new Error("Invalid media"))
  click(messages.export)
  expect((await screen.findByRole("alert")).textContent).toBe(messages.failed)
  expect(screen.queryByText(messages.sourcePreviewError)).toBeNull()
  click(messages.export)
  expect(
    await screen.findByRole("link", { name: messages.download })
  ).toBeTruthy()
})
