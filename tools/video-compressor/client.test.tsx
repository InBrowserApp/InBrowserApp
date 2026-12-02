import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"

import VideoCompressor from "./client"
import { compressVideo } from "./media"
import messages from "./messages/en.json"
import type { CompressionResult } from "./media"

vi.mock("./media", () => ({ compressVideo: vi.fn() }))
const process = vi.mocked(compressVideo)
const output = {
  status: "ready",
  blob: new Blob(["video"], { type: "video/mp4" }),
  unchanged: false,
} as const

beforeEach(() => process.mockReset().mockResolvedValue(output))
afterEach(cleanup)

function setup(language = "en") {
  const { container } = render(
    <VideoCompressor language={language} messages={messages} />
  )
  const file = new File(["original"], "vacation.2026.mov")
  fireEvent.change(container.querySelector('input[type="file"]')!, {
    target: { files: [file] },
  })
  const target = screen.getByLabelText<HTMLInputElement>(
    `${messages.target} (${messages.megabytes})`
  )
  return {
    file,
    target,
    setTarget: (value: string) =>
      fireEvent.change(target, { target: { value } }),
    run: () =>
      fireEvent.click(screen.getByRole("button", { name: messages.compress })),
  }
}

it("uses localized decimals and downloads the current MP4", async () => {
  const { file, target, setTarget, run } = setup("de")
  expect(target.value).toBe("0,01")
  setTarget("1,5")
  run()
  const link = await screen.findByRole("link", { name: messages.download })
  expect(link.getAttribute("download")).toBe("vacation.2026-compressed.mp4")
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: messages.compress })
      .disabled
  ).toBe(true)
  expect(target.disabled).toBe(false)
  expect(process).toHaveBeenCalledWith(file, 1_500_000, expect.any(AbortSignal))
  setTarget("2")
  expect(screen.queryByRole("link", { name: messages.download })).toBeNull()
})

it("keeps the file available after invalid and unattainable targets", async () => {
  const { setTarget, run } = setup()
  setTarget("n/a")
  run()
  expect(screen.getByRole("alert").textContent).toBe(messages.invalidTarget)
  expect(process).not.toHaveBeenCalled()
  process.mockResolvedValueOnce({ status: "tooSmall" })
  setTarget("0.01")
  run()
  expect((await screen.findByRole("alert")).textContent).toBe(messages.tooSmall)
  run()
  expect(
    await screen.findByRole("link", { name: messages.download })
  ).toBeTruthy()
})

it("cancels the current operation and ignores its stale result", async () => {
  const { target, run } = setup()
  let finish!: (result: CompressionResult) => void
  process.mockReturnValueOnce(
    new Promise((resolve) => {
      finish = resolve
    })
  )
  run()
  await waitFor(() => expect(process).toHaveBeenCalledOnce())
  fireEvent.click(screen.getByRole("button", { name: messages.cancel }))
  expect(process.mock.calls[0]![2].aborted).toBe(true)
  expect(target.disabled).toBe(false)
  await act(async () => finish(output))
  expect(screen.queryByRole("link", { name: messages.download })).toBeNull()

  process.mockRejectedValueOnce(new Error("Could not read video"))
  run()
  expect((await screen.findByRole("alert")).textContent).toBe(messages.failed)
})
