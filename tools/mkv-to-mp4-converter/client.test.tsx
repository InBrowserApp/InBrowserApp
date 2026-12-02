import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import MkvToMp4Converter from "./client"
import { readTrackPlan, remuxMkv } from "./media"
import messages from "./messages/en.json"
import type { TrackPlan } from "./media"

vi.mock("./media", () => ({ readTrackPlan: vi.fn(), remuxMkv: vi.fn() }))
const inspect = vi.mocked(readTrackPlan)
const remux = vi.mocked(remuxMkv)
const file = new File(["data"], "game-recording.mkv")
const blob = new Blob(["copy"], { type: "video/mp4" })
const plan: TrackPlan = {
  included: [
    { index: 0, kind: "video", codec: "h264" },
    {
      index: 1,
      kind: "audio",
      codec: "aac",
      language: "eng",
      title: "Desktop audio",
    },
    { index: 2, kind: "audio", codec: "opus", language: "pt-BR" },
  ],
  excluded: [
    { index: 3, kind: "subtitle", codec: "subrip", language: "und" },
    { index: 4, kind: "other" },
  ],
}

beforeEach(() => {
  vi.resetAllMocks()
  inspect.mockResolvedValue(plan)
  remux.mockResolvedValue(blob)
})
afterEach(cleanup)

function setup() {
  const { container } = render(
    <MkvToMp4Converter language="en" messages={messages} />
  )
  const input = container.querySelector('input[type="file"]')!
  return (next = file) => fireEvent.change(input, { target: { files: [next] } })
}

const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))

it("shows included and excluded tracks before copying and downloading MP4", async () => {
  setup()()
  expect(screen.getByRole("status").textContent).toBe(messages.loading)
  await screen.findByRole("heading", { name: messages.included })
  expect(screen.getByRole("heading", { name: messages.excluded })).toBeTruthy()
  expect(screen.getByText("AAC · English · Desktop audio")).toBeTruthy()
  expect(screen.getByText("Opus · Brazilian Portuguese")).toBeTruthy()
  expect(screen.getByText("SRT")).toBeTruthy()
  expect(screen.getByText(messages.subtitlesNote)).toBeTruthy()
  click(messages.export)
  expect(
    await screen.findByRole("link", { name: messages.download })
  ).toHaveProperty("download", "game-recording.mp4")
  expect(remux).toHaveBeenCalledWith(file, plan, expect.any(AbortSignal))
})

it("makes a video-only result explicit and blocks export with no compatible picture", async () => {
  const pick = setup()
  inspect.mockResolvedValueOnce({
    included: [plan.included[0]!],
    excluded: [{ index: 1, kind: "audio", codec: "pcm_s16le" }],
  })
  pick()
  expect(await screen.findByText(messages.silentNote)).toBeTruthy()
  click(messages.exportVideoOnly)
  await screen.findByRole("link", { name: messages.download })
  inspect.mockResolvedValueOnce({
    included: [],
    excluded: [{ index: 0, kind: "video", codec: "vp8" }],
  })
  pick(new File([], "old-recording.mkv"))
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.unsupported
  )
  expect(screen.queryByRole("button", { name: messages.export })).toBeNull()
})

it("handles invalid files, a cancelled export, and a recoverable worker error", async () => {
  const pick = setup()
  inspect.mockRejectedValueOnce(new Error("Invalid file"))
  pick(new File([], "unsupported.mp4"))
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.sourceError
  )
  pick()
  await screen.findByRole("heading", { name: messages.included })
  let done!: (result: Blob) => void
  remux.mockImplementationOnce(
    () =>
      new Promise((resolve) => {
        done = resolve
      })
  )
  click(messages.export)
  await waitFor(() => expect(remux).toHaveBeenCalledOnce())
  click(messages.cancel)
  expect(remux.mock.calls[0]![2].aborted).toBe(true)
  await act(async () => done(blob))
  expect(screen.queryByRole("link", { name: messages.download })).toBeNull()
  remux.mockRejectedValueOnce(new Error("Writing failed"))
  click(messages.export)
  expect((await screen.findByRole("alert")).textContent).toBe(messages.failed)
  click(messages.export)
  expect(
    await screen.findByRole("link", { name: messages.download })
  ).toBeTruthy()
})
