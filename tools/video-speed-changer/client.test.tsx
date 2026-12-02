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
import VideoSpeedChanger from "./client"
import { changeSpeed } from "./media"
import messages from "./messages/en.json"

vi.mock("./media", () => ({ changeSpeed: vi.fn() }))
vi.mock("@workspace/local-media/preview", () => ({
  hasSingleVideoTrack: vi.fn(),
}))
const change = vi.mocked(changeSpeed)
const single = vi.mocked(hasSingleVideoTrack)
const file = new File(["video"], "clip.mov", { type: "video/quicktime" })
const blob = new Blob(["result"], { type: "video/mp4" })

beforeEach(() => {
  change.mockReset().mockResolvedValue(blob)
  single.mockReset().mockResolvedValue(true)
})
afterEach(cleanup)

function setup() {
  const { container } = render(
    <VideoSpeedChanger language="en" messages={messages} />
  )
  const picker = container.querySelector('input[type="file"]')!
  return (next = file) =>
    fireEvent.change(picker, { target: { files: [next] } })
}

function loadSource(duration = 3) {
  const player = screen.getByLabelText(
    messages.sourcePreview
  ) as HTMLVideoElement
  Object.defineProperties(player, {
    duration: { value: duration },
    videoWidth: { value: 640 },
  })
  fireEvent.loadedMetadata(player)
  return player
}

const button = (name: string) => screen.getByRole("button", { name })
const click = (name: string) => fireEvent.click(button(name))

it("starts at the original speed and previews, estimates, and exports a selected rate", async () => {
  const pick = setup()
  expect(button(messages.chooseFile)).toBeTruthy()
  pick()
  const player = loadSource()
  const unit = new Intl.NumberFormat("en", {
    style: "unit",
    unit: "second",
    unitDisplay: "short",
    maximumFractionDigits: 2,
  })
  expect(await screen.findByText(unit.format(3))).toBeTruthy()
  expect(single).toHaveBeenCalledWith(file, { requireSingleAudioTrack: true })
  expect(button(messages.original).getAttribute("aria-pressed")).toBe("true")
  expect(screen.queryByRole("button", { name: messages.export })).toBeNull()
  click("0.5×")
  expect(player.playbackRate).toBe(0.5)
  expect(player.preservesPitch).toBe(true)
  expect(screen.getByText(unit.format(6))).toBeTruthy()
  player.currentTime = 2
  click(messages.export)
  const download = await screen.findByRole("link", { name: messages.download })
  expect(download.getAttribute("download")).toBe("clip-0.5x.mp4")
  expect(change).toHaveBeenCalledWith(file, 0.5, expect.any(AbortSignal))
  expect(screen.getByLabelText(messages.preview)).toBeTruthy()
  expect(screen.queryByLabelText(messages.sourcePreview)).toBeNull()
  click(messages.original)
  const restored = loadSource()
  expect(restored.playbackRate).toBe(1)
  await waitFor(() => expect(restored.currentTime).toBe(2))
  expect(screen.queryByRole("link", { name: messages.download })).toBeNull()
})

it("exports multitrack or unpreviewable input and clears stale state when replaced", async () => {
  const pick = setup()
  single.mockResolvedValueOnce(false)
  pick()
  loadSource()
  expect(await screen.findByText(messages.sourcePreviewError)).toBeTruthy()
  expect(screen.queryByLabelText(messages.sourcePreview)).toBeNull()
  click("2×")
  click(messages.export)
  expect(
    await screen.findByRole("link", { name: messages.download })
  ).toBeTruthy()
  pick(new File([], "next.webm"))
  expect(screen.queryByRole("link", { name: messages.download })).toBeNull()
  const player = loadSource(Infinity)
  await waitFor(() => expect(single).toHaveBeenCalledTimes(2))
  expect(screen.queryByText(messages.estimated)).toBeNull()
  fireEvent.error(player)
  expect(await screen.findByText(messages.sourcePreviewError)).toBeTruthy()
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
  click("4×")
  click(messages.export)
  await waitFor(() => expect(change).toHaveBeenCalledOnce())
  click(messages.cancel)
  expect(change.mock.calls[0]![2].aborted).toBe(true)
  await act(async () => finish(blob))
  expect(screen.queryByRole("link", { name: messages.download })).toBeNull()
  change.mockRejectedValueOnce(new Error("Invalid media"))
  click(messages.export)
  expect((await screen.findByRole("alert")).textContent).toBe(messages.failed)
  click("1.5×")
  expect(screen.queryByRole("alert")).toBeNull()
  click(messages.export)
  expect(
    await screen.findByRole("link", { name: messages.download })
  ).toBeTruthy()
})
