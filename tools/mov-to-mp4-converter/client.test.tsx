import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"

import MovToMp4Converter from "./client"
import { convertMov } from "./media"
import messages from "./messages/en.json"

vi.mock("./media", () => ({ convertMov: vi.fn() }))
const convert = vi.mocked(convertMov)
const result = {
  blob: new Blob(["video"], { type: "video/mp4" }),
  videoCopied: true,
}

beforeEach(() => convert.mockReset().mockResolvedValue(result))
afterEach(cleanup)

function setup() {
  const { container } = render(<MovToMp4Converter messages={messages} />)
  const picker = container.querySelector('input[type="file"]')!
  const select = (file: File) =>
    fireEvent.change(picker, { target: { files: [file] } })
  const run = () =>
    fireEvent.click(screen.getByRole("button", { name: messages.convert }))
  return { select, run }
}

it("keeps a copied MP4 available for download if the browser cannot preview it", async () => {
  const { select, run } = setup()
  const file = new File(["mov"], "recording.v1.MOV")
  select(file)
  run()
  const download = await screen.findByRole("link", { name: messages.download })
  expect(download.getAttribute("download")).toBe("recording.v1.mp4")
  expect(screen.getByText(messages.videoCopied)).toBeTruthy()
  expect(convert).toHaveBeenCalledWith(file, expect.any(AbortSignal))
  fireEvent.error(screen.getByLabelText(messages.preview))
  expect(screen.getByText(messages.previewUnavailable)).toBeTruthy()
  expect(screen.getByRole("link", { name: messages.download })).toBe(download)
})

it("cancels and retries with the selected video", async () => {
  const { select, run } = setup()
  const file = new File(["mov"], "camera.mov")
  let finish!: (output: typeof result) => void
  convert.mockReturnValueOnce(
    new Promise((resolve) => {
      finish = resolve
    })
  )
  select(file)
  run()
  await waitFor(() => expect(convert).toHaveBeenCalledOnce())
  fireEvent.click(screen.getByRole("button", { name: messages.cancel }))
  expect(convert.mock.calls[0]![1].aborted).toBe(true)
  await act(async () => finish(result))
  expect(screen.queryByRole("link", { name: messages.download })).toBeNull()

  convert.mockRejectedValueOnce(new Error("Invalid source"))
  run()
  expect((await screen.findByRole("alert")).textContent).toBe(messages.failed)
  convert.mockResolvedValueOnce({ ...result, videoCopied: false })
  run()
  expect(
    await screen.findByRole("link", { name: messages.download })
  ).toBeTruthy()
  expect(screen.queryByText(messages.videoCopied)).toBeNull()
  select(new File([], "other.mov"))
  expect(screen.queryByRole("link", { name: messages.download })).toBeNull()
})
