import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"

import Mp4ToMp3Converter from "./client"
import { convertMp4ToMp3 } from "./media"
import messages from "./messages/en.json"
import type { AudioResult } from "./media"

vi.mock("./media", () => ({ convertMp4ToMp3: vi.fn() }))
const convert = vi.mocked(convertMp4ToMp3)
const result = {
  status: "ready",
  blob: new Blob(["mp3"], { type: "audio/mpeg" }),
} as const

beforeEach(() => convert.mockReset().mockResolvedValue(result))
afterEach(cleanup)

function setup() {
  const { container } = render(<Mp4ToMp3Converter messages={messages} />)
  const picker = container.querySelector('input[type="file"]')!
  return {
    select: (file: File) =>
      fireEvent.change(picker, { target: { files: [file] } }),
    run: () =>
      fireEvent.click(screen.getByRole("button", { name: messages.convert })),
  }
}

it("explains a missing track and downloads the next video's MP3", async () => {
  const { select, run } = setup()
  convert.mockResolvedValueOnce({ status: "noAudio" })
  select(new File([], "silent.mp4"))
  run()
  expect((await screen.findByRole("alert")).textContent).toBe(messages.noAudio)
  expect(screen.queryByRole("button", { name: messages.convert })).toBeNull()

  const source = new File([], "lesson.v1.M4V")
  select(source)
  run()
  const download = await screen.findByRole("link", { name: messages.download })
  expect(download.getAttribute("download")).toBe("lesson.v1.mp3")
  expect(screen.getByLabelText(messages.preview).tagName).toBe("AUDIO")
  expect(convert).toHaveBeenLastCalledWith(source, expect.any(AbortSignal))
})

it("cancels conversion and retains the selected video for retry", async () => {
  const { select, run } = setup()
  const source = new File([], "recording.mp4")
  let finish!: (output: AudioResult) => void
  convert.mockReturnValueOnce(
    new Promise((resolve) => {
      finish = resolve
    })
  )
  select(source)
  run()
  await waitFor(() => expect(convert).toHaveBeenCalledOnce())
  fireEvent.click(screen.getByRole("button", { name: messages.cancel }))
  expect(convert.mock.calls[0]![1].aborted).toBe(true)
  await act(async () => finish(result))
  expect(screen.queryByRole("link", { name: messages.download })).toBeNull()

  convert.mockRejectedValueOnce(new Error("Broken file"))
  run()
  expect((await screen.findByRole("alert")).textContent).toBe(messages.failed)
  run()
  expect(
    await screen.findByRole("link", { name: messages.download })
  ).toBeTruthy()
  expect(convert).toHaveBeenLastCalledWith(source, expect.any(AbortSignal))
})
