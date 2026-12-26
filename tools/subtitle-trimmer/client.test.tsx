import { afterEach, expect, it, vi } from "vitest"
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})
const input = "00:01:32,000 --> 00:01:35,000\nHello"
function picker() {
  const { container } = render(<Client lang="en" messages={m} />)
  const field = container.querySelector('input[type="file"]')!
  return (file: File) => fireEvent.change(field, { target: { files: [file] } })
}
it("rebases the download to the cut, blocks invalid selections and resets on replacement", async () => {
  const choose = picker()
  choose(new File([input], "lecture.srt"))
  const start = await screen.findByLabelText(m.start)
  const end = screen.getByLabelText(m.end)
  fireEvent.focus(start)
  fireEvent.change(start, { target: { value: "01:30" } })
  expect(screen.getByText("00:00:02.000 → 00:00:05.000")).toBeTruthy()
  fireEvent.change(end, { target: { value: "89" } })
  expect(screen.getByRole("alert").textContent).toBe(m.order)
  expect(screen.queryByText("Download SRT")).toBeNull()
  fireEvent.change(end, { target: { value: "94" } })
  expect(screen.getByText(m.clipped)).toBeTruthy()
  fireEvent.click(screen.getByText("Download SRT"))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("lecture-clip.srt")
  expect(await blob.text()).toBe("1\n00:00:02,000 --> 00:00:04,000\nHello\n")
  fireEvent.click(screen.getByText(m.reset))
  expect(start).toHaveProperty("value", "00:00:00.000")
  fireEvent.change(start, { target: { value: "bad" } })
  choose(
    new File(
      ["WEBVTT\n\n" + Array(5).fill(input.replaceAll(",", ".")).join("\n\n")],
      ".vtt"
    )
  )
  fireEvent.click(await screen.findByText("Download WebVTT"))
  expect(screen.getByText(m.edges)).toBeTruthy()
  expect(screen.getAllByText("Hello")).toHaveLength(4)
  expect(vi.mocked(downloadBlob).mock.calls[1]![1]).toBe("subtitles-clip.vtt")
  expect(screen.getByLabelText(m.start)).toHaveProperty("value", "00:00:00.000")
})
it("ignores older reads and reports only errors from the latest file", async () => {
  const choose = picker()
  const old = new File([input], "old.srt")
  let resolve!: (value: ArrayBuffer) => void
  vi.spyOn(old, "arrayBuffer").mockReturnValue(
    new Promise<ArrayBuffer>((r) => {
      resolve = r
    })
  )
  choose(old)
  expect(screen.getByText(m.reading)).toBeTruthy()
  choose(new File(["not subtitles"], "bad.srt"))
  expect(await screen.findByText(m.invalid)).toBeTruthy()
  await act(async () => resolve(new TextEncoder().encode(input).buffer))
  expect(screen.getByText(m.invalid)).toBeTruthy()
  choose(new File([new Uint8Array([0xff])], "bad-encoding.srt"))
  expect(await screen.findByText(m.encoding)).toBeTruthy()
})
it("does not replace a new preview with a delayed read failure", async () => {
  const choose = picker()
  const old = new File([], "old.vtt")
  let reject!: (err: Error) => void
  vi.spyOn(old, "arrayBuffer").mockReturnValue(
    new Promise<ArrayBuffer>((_, fail) => {
      reject = fail
    })
  )
  choose(old)
  choose(new File([input], "new.srt"))
  await screen.findByText("Hello")
  await act(async () => reject(new Error("Old file became unavailable")))
  expect(screen.getByText("Hello")).toBeTruthy()
})
