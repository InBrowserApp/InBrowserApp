import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import MkvTrackExtractor from "./client"
import { extractTrack, readTracks } from "./media"
import messages from "./messages/en.json"
import type { ExtractableTrack } from "./media"

vi.mock("./media", () => ({ readTracks: vi.fn(), extractTrack: vi.fn() }))
const inspect = vi.mocked(readTracks)
const extract = vi.mocked(extractTrack)
const file = new File(["data"], "clip.mkv")
const blob = new Blob(["track"], { type: "audio/mp4" })
const tracks: ExtractableTrack[] = [
  {
    index: 1,
    kind: "audio",
    codec: "aac",
    title: "Feature",
    language: "eng",
    format: "m4a",
  },
  {
    index: 2,
    kind: "subtitle",
    codec: "subrip",
    title: "Script",
    language: "jpn",
    format: "srt",
  },
  { index: 3, kind: "subtitle", codec: "hdmv_pgs_subtitle" },
  { index: 4, kind: "subtitle", codec: "text" },
]

beforeEach(() => {
  vi.resetAllMocks()
  inspect.mockResolvedValue(tracks)
  extract.mockResolvedValue(blob)
})
afterEach(cleanup)

function setup() {
  const { container } = render(
    <MkvTrackExtractor language="en" messages={messages} />
  )
  const input = container.querySelector('input[type="file"]')!
  return (next = file) => fireEvent.change(input, { target: { files: [next] } })
}

const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))

it("puts a separate extraction action beside each supported track", async () => {
  setup()()
  expect(screen.getByRole("status").textContent).toBe(messages.loading)
  expect(
    await screen.findByRole("heading", { name: messages.audio })
  ).toBeTruthy()
  expect(screen.getByRole("heading", { name: messages.subtitle })).toBeTruthy()
  expect(screen.getByText("Feature")).toBeTruthy()
  expect(screen.getByText("AAC · English · Track 2")).toBeTruthy()
  expect(screen.getByText("Script")).toBeTruthy()
  expect(screen.getByText("SRT · Japanese · Track 3")).toBeTruthy()
  expect(screen.getByText(messages.imageSubtitle)).toBeTruthy()
  expect(screen.getByText(messages.unsupported)).toBeTruthy()
  click("Extract M4A")
  expect(
    await screen.findByRole("link", { name: "Download M4A" })
  ).toHaveProperty("download", "clip-audio-2.m4a")
  expect(extract).toHaveBeenCalledWith(file, tracks[0], expect.any(AbortSignal))
  click("Extract SRT")
  expect(
    await screen.findByRole("link", { name: "Download SRT" })
  ).toHaveProperty("download", "clip-subtitle-3.srt")
  expect(screen.queryByRole("link", { name: "Download M4A" })).toBeNull()
  expect(extract).toHaveBeenLastCalledWith(
    file,
    tracks[1],
    expect.any(AbortSignal)
  )
})

it("handles malformed files, empty lists, and a recoverable track error", async () => {
  const pick = setup()
  inspect.mockRejectedValueOnce(new Error("Malformed"))
  pick(new File([], "broken.mkv"))
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.sourceError
  )
  inspect.mockResolvedValueOnce([])
  pick(new File([], "silent.mkv"))
  expect(await screen.findByText(messages.empty)).toBeTruthy()
  pick()
  await screen.findByRole("heading", { name: messages.audio })
  extract.mockRejectedValueOnce(new Error("Missing packets"))
  click("Extract M4A")
  expect((await screen.findByRole("alert")).textContent).toBe(messages.failed)
  click("Extract SRT")
  expect(await screen.findByRole("link", { name: "Download SRT" })).toBeTruthy()
})

it("cancels an extraction without attaching its late file to the track", async () => {
  setup()()
  await screen.findByRole("heading", { name: messages.audio })
  let resolve!: (blob: Blob) => void
  extract.mockImplementationOnce(
    () =>
      new Promise((finish) => {
        resolve = finish
      })
  )
  click("Extract M4A")
  await waitFor(() => expect(extract).toHaveBeenCalledOnce())
  expect(screen.getByRole("button", { name: "Extract SRT" })).toHaveProperty(
    "disabled",
    true
  )
  click(messages.cancel)
  expect(extract.mock.calls[0]![2].aborted).toBe(true)
  await act(async () => resolve(blob))
  expect(screen.queryByRole("link", { name: "Download M4A" })).toBeNull()
  expect(screen.getByRole("button", { name: "Extract SRT" })).toHaveProperty(
    "disabled",
    false
  )
})
