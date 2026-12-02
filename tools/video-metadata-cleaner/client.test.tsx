import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import VideoMetadataCleaner from "./client"
import { cleanVideo, readMetadata } from "./media"
import messages from "./messages/en.json"
import type { VideoMetadata } from "./media"

vi.mock("./media", () => ({ readMetadata: vi.fn(), cleanVideo: vi.fn() }))
const inspect = vi.mocked(readMetadata)
const clean = vi.mocked(cleanVideo)
const video = new File(["data"], "test.mov")
const blob = new Blob(["clean"], { type: "video/quicktime" })
const source: VideoMetadata = {
  format: "mov",
  tracks: [{ index: 0 }],
  tags: [
    { key: "location", value: "+12.300-065.400/", label: "location" },
    { key: "date", value: "2026-10-16T15:40:22.000000Z", label: "date" },
    { key: "make", value: "Camera Co.", label: "deviceMake" },
    { key: "model", value: "Model 3", label: "deviceModel" },
    { key: "title", value: "Walk", label: "title" },
    { key: "custom_tag", value: "Secret title" },
  ],
  chapters: 1,
  extraTracks: 2,
}

beforeEach(() => {
  vi.resetAllMocks()
  inspect.mockResolvedValue(source)
  clean.mockResolvedValue(blob)
})
afterEach(cleanup)

function setup() {
  const { container } = render(
    <VideoMetadataCleaner language="en" messages={messages} />
  )
  const input = container.querySelector('input[type="file"]')!
  return (file = video) =>
    fireEvent.change(input, { target: { files: [file] } })
}

const action = (name: string) => screen.getByRole("button", { name })

it("previews the original tags and keeps the download in the same workflow", async () => {
  setup()()
  expect(screen.getByRole("status").textContent).toBe(messages.loading)
  expect(
    await screen.findByRole("heading", { name: messages.metadata })
  ).toBeTruthy()
  expect(screen.getByText("+12.300-065.400/")).toBeTruthy()
  expect(screen.getByText("2026-10-16 15:40:22 UTC")).toBeTruthy()
  expect(screen.getByText(messages.chapters)).toBeTruthy()
  expect(screen.getByText(messages.extraTracks)).toBeTruthy()
  const more = screen.getByText(messages.more)
  expect(more.tagName).toBe("SUMMARY")
  expect(more.parentElement?.textContent).toContain("Secret title")
  fireEvent.click(action(messages.clean))
  const download = await screen.findByRole("link", { name: messages.download })
  expect(download).toHaveProperty("download", "test-cleaned.mov")
  expect(clean).toHaveBeenCalledWith(video, source, expect.any(AbortSignal))
  expect(screen.getByRole("status").textContent).toBe(messages.ready)
})

it("lets the user recover from unsupported files and cleaning failures", async () => {
  const pick = setup()
  inspect.mockRejectedValueOnce(new Error("Bad video"))
  pick(new File([], "broken.mp4"))
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.sourceError
  )
  inspect.mockResolvedValueOnce({
    ...source,
    format: "mp4",
    tags: [],
    chapters: 0,
    extraTracks: 0,
  })
  pick(new File([], "untagged.mp4"))
  expect(await screen.findByText(messages.empty)).toBeTruthy()
  clean.mockRejectedValueOnce(new Error("Failed"))
  fireEvent.click(action(messages.clean))
  expect((await screen.findByRole("alert")).textContent).toBe(messages.failed)
  fireEvent.click(action(messages.clean))
  expect(
    await screen.findByRole("link", { name: messages.download })
  ).toHaveProperty("download", "untagged-cleaned.mp4")
})

it("ignores cancelled cleaning and outdated metadata after switching files", async () => {
  const pick = setup()
  let finish!: (blob: Blob) => void
  clean.mockImplementationOnce(
    () =>
      new Promise((resolve) => {
        finish = resolve
      })
  )
  pick()
  await screen.findByRole("heading", { name: messages.metadata })
  fireEvent.click(action(messages.clean))
  await waitFor(() => expect(clean).toHaveBeenCalledOnce())
  fireEvent.click(action(messages.cancel))
  expect(clean.mock.calls[0]![2].aborted).toBe(true)
  await act(async () => finish(blob))
  expect(screen.queryByRole("link", { name: messages.download })).toBeNull()

  let old!: (metadata: VideoMetadata) => void
  inspect.mockImplementationOnce(
    () =>
      new Promise((resolve) => {
        old = resolve
      })
  )
  pick(new File([], "older.mov"))
  await waitFor(() => expect(inspect).toHaveBeenCalledTimes(2))
  inspect.mockResolvedValueOnce({
    ...source,
    tags: [],
    chapters: 0,
    extraTracks: 0,
  })
  pick(new File([], "newer.mov"))
  expect(await screen.findByText(messages.empty)).toBeTruthy()
  await act(async () => old(source))
  expect(inspect.mock.calls[1]![1].aborted).toBe(true)
  expect(screen.queryByText("+12.300-065.400/")).toBeNull()
})
