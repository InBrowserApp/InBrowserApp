import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import VideoAudioEditor from "./client"
import { editAudio } from "./media"
import messages from "./messages/en.json"
import type { AudioEditResult } from "./media"

vi.mock("./media", () => ({ editAudio: vi.fn() }))
const edit = vi.mocked(editAudio)
const source = new File(["video"], "clip.mp4", { type: "video/mp4" })
const sound = new File(["audio"], "narration.wav", { type: "audio/wav" })
const output = {
  status: "ready",
  blob: new Blob(["mp4"], { type: "video/mp4" }),
} as const

beforeEach(() => edit.mockReset().mockResolvedValue(output))
afterEach(cleanup)

function setup() {
  const { container } = render(<VideoAudioEditor messages={messages} />)
  return (file: File, index = 0) =>
    fireEvent.change(container.querySelectorAll('input[type="file"]')[index]!, {
      target: { files: [file] },
    })
}

const button = (name: string) => screen.getByRole("button", { name })
const click = (name: string) => fireEvent.click(button(name))

it("exports a silent MP4, and keeps its download when browser playback fails", async () => {
  const pick = setup()
  expect(button(messages.chooseFile)).toBeTruthy()
  pick(source)
  expect(button(messages.remove).getAttribute("aria-pressed")).toBe("true")
  expect(screen.getByText(messages.removeHint)).toBeTruthy()
  click(messages.export)
  const download = await screen.findByRole("link", { name: messages.download })
  expect(download.getAttribute("download")).toBe("clip-silent.mp4")
  expect(edit).toHaveBeenCalledWith(source, undefined, expect.any(AbortSignal))
  fireEvent.error(screen.getByLabelText(messages.preview))
  expect(screen.getByText(messages.previewError)).toBeTruthy()
  expect(screen.getByRole("link", { name: messages.download })).toBe(download)
  click(messages.remove)
  expect(screen.getByRole("link", { name: messages.download })).toBe(download)
})

it("uses the chosen soundtrack, and invalidates the download on a mode change", async () => {
  const pick = setup()
  pick(source)
  click(messages.replace)
  expect(screen.queryByRole("button", { name: messages.export })).toBeNull()
  expect(button(messages.chooseAudio)).toBeTruthy()
  expect(screen.getByText(messages.replaceHint)).toBeTruthy()
  pick(sound, 1)
  click(messages.export)
  const download = await screen.findByRole("link", { name: messages.download })
  expect(download.getAttribute("download")).toBe("clip-new-audio.mp4")
  expect(edit).toHaveBeenCalledWith(source, sound, expect.any(AbortSignal))
  click(messages.remove)
  expect(screen.queryByRole("link", { name: messages.download })).toBeNull()
  expect(screen.queryByText(sound.name)).toBeNull()
})

it("cancels the active worker, rejects stale results, and displays recoverable errors", async () => {
  const pick = setup()
  pick(source)
  let finish!: (result: AudioEditResult) => void
  edit.mockImplementationOnce(
    () =>
      new Promise((resolve) => {
        finish = resolve
      })
  )
  click(messages.export)
  await waitFor(() => expect(edit).toHaveBeenCalledOnce())
  click(messages.cancel)
  expect(edit.mock.calls[0]![2].aborted).toBe(true)
  await act(async () => finish(output))
  expect(screen.queryByRole("link", { name: messages.download })).toBeNull()

  edit.mockResolvedValueOnce({ status: "invalidVideo" })
  click(messages.export)
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.invalidVideo
  )
  click(messages.replace)
  pick(sound, 1)
  edit.mockResolvedValueOnce({ status: "invalidAudio" })
  click(messages.export)
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.invalidAudio
  )
  edit.mockRejectedValueOnce(new Error("Export failed"))
  click(messages.export)
  expect((await screen.findByRole("alert")).textContent).toBe(messages.failed)
})
