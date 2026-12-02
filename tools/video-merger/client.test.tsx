import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"

import VideoMerger from "./client"
import { mergeVideos } from "./media"
import messages from "./messages/en.json"
import type { MergeResult } from "./media"

vi.mock("./media", () => ({ mergeVideos: vi.fn() }))
const merge = vi.mocked(mergeVideos)
const first = new File([], "intro.mov")
const second = new File([], "recording.webm")
const output = {
  status: "ready",
  blob: new Blob(["mp4"], { type: "video/mp4" }),
} as const

beforeEach(() => merge.mockReset().mockResolvedValue(output))
afterEach(cleanup)

function setup() {
  const { container } = render(
    <VideoMerger language="en" messages={messages} />
  )
  const picker = container.querySelector('input[type="file"]')!
  return {
    add: (files: File[]) => fireEvent.change(picker, { target: { files } }),
    run: () =>
      fireEvent.click(screen.getByRole("button", { name: messages.merge })),
    list: () =>
      within(screen.getByRole("list", { name: messages.order })).getAllByRole(
        "listitem"
      ),
  }
}

it("appends clips, reorders playback and names the output after the first clip", async () => {
  const { add, run, list } = setup()
  add([first])
  expect(screen.getByText(messages.addAnother)).toBeTruthy()
  add([second])
  fireEvent.click(
    screen.getByRole("button", { name: "Move recording.webm up" })
  )
  expect(list()[0]!.textContent).toContain("recording.webm")
  fireEvent.click(
    screen.getByRole("button", { name: "Move recording.webm down" })
  )
  expect(list()[0]!.textContent).toContain("intro.mov")
  fireEvent.click(
    screen.getByRole("button", { name: "Move recording.webm up" })
  )
  run()
  const download = await screen.findByRole("link", { name: messages.download })
  expect(download.getAttribute("download")).toBe("recording-merged.mp4")
  expect(merge).toHaveBeenCalledWith(
    [second, first],
    expect.any(AbortSignal),
    expect.any(Function)
  )
  fireEvent.click(screen.getByRole("button", { name: "Remove intro.mov" }))
  expect(screen.queryByRole("link", { name: messages.download })).toBeNull()
  expect(screen.getByText(messages.addAnother)).toBeTruthy()
})

it("reports cancellation and the failing clip while keeping the list editable", async () => {
  const { add, run, list } = setup()
  let finish!: (result: MergeResult) => void
  merge.mockImplementationOnce((_files, _signal, onClip) => {
    onClip(1)
    return new Promise((resolve) => {
      finish = resolve
    })
  })
  add([first, second])
  run()
  await screen.findByRole("button", { name: "Processing clip 1 of 2…" })
  fireEvent.click(screen.getByRole("button", { name: messages.cancel }))
  expect(merge.mock.calls[0]![1].aborted).toBe(true)
  await act(async () => finish(output))
  expect(screen.queryByRole("link", { name: messages.download })).toBeNull()
  expect(list()).toHaveLength(2)

  merge.mockResolvedValueOnce({ status: "clipError", index: 1 })
  run()
  await waitFor(() =>
    expect(screen.getByRole("alert").textContent).toContain("recording.webm")
  )
  merge.mockRejectedValueOnce(new Error("Export failed"))
  run()
  expect((await screen.findByRole("alert")).textContent).toBe(messages.failed)
})
