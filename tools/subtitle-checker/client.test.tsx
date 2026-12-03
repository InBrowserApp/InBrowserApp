import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import SubtitleChecker from "./client"
import messages from "./messages/en.json"
import { reportCsv } from "./report-csv"
import { checkSubtitles, defaultLimits } from "./core/check"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

const good = "1\n00:00:00,000 --> 00:00:02,000\nHello."
const check = () =>
  fireEvent.click(screen.getByRole("button", { name: messages.check }))
const input = () => screen.getByLabelText(messages.input)
const load = () =>
  fireEvent.click(screen.getByRole("button", { name: messages.sample }))

it("checks an example, exports timecoded CSV, and invalidates the report after a correction", async () => {
  render(<SubtitleChecker language="en" messages={messages} />)
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: messages.check })
      .disabled
  ).toBe(true)
  load()
  check()
  const report = screen.getByRole("region", { name: messages.report })
  expect(within(report).getAllByText(messages.overlap)).toHaveLength(2)
  expect(
    within(report).getAllByText("00:00:02.750 → 00:00:03.400")
  ).toHaveLength(4)

  fireEvent.click(
    within(report).getByRole("button", { name: messages.download })
  )
  const [blob, filename] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(filename).toBe("subtitles-qc.csv")
  expect(await blob.text()).toContain(
    "2,6,00:00:02.750,00:00:03.400,overlap,,,,1"
  )

  fireEvent.change(input(), { target: { value: good } })
  expect(screen.queryByRole("region", { name: messages.report })).toBeNull()
  check()
  expect(screen.getByText(messages.clean)).toBeTruthy()
})

it("reports reversed limits, clears the message after a change, and handles a file with no cues", () => {
  render(<SubtitleChecker language="en" messages={messages} />)
  fireEvent.change(input(), {
    target: { value: "WEBVTT\n\nNOTE No timed cue" },
  })
  const maximum = screen.getByLabelText(messages.maxDuration)
  fireEvent.change(maximum, { target: { value: "0.123" } })
  check()
  expect(screen.getByText(messages.invalidLimits)).toBeTruthy()
  fireEvent.change(maximum, { target: { value: "7" } })
  expect(screen.queryByText(messages.invalidLimits)).toBeNull()
  check()
  expect(screen.getByText(messages.noCues)).toBeTruthy()
  expect(screen.queryByRole("button", { name: messages.download })).toBeNull()
})

it("uses the last file or paste and keeps work after an unreadable file", async () => {
  const { container } = render(
    <SubtitleChecker language="en" messages={messages} />
  )
  const picker = container.querySelector('input[type="file"]')!
  const encode = (text: string) => new TextEncoder().encode(text).buffer
  let finish!: (value: ArrayBuffer) => void
  const pending = new Promise<ArrayBuffer>((resolve) => {
    finish = resolve
  })
  const slow = new File([], "old.srt")
  vi.spyOn(slow, "arrayBuffer").mockReturnValue(pending)
  const open = (file: File) =>
    fireEvent.change(picker, { target: { files: [file] } })
  open(slow)
  open(new File([good], "review.srt"))
  await waitFor(() => expect(screen.getByText("review.srt")).toBeTruthy())
  await act(async () => finish(encode("Old text")))
  expect(screen.getByLabelText<HTMLTextAreaElement>(messages.input).value).toBe(
    good
  )

  open(new File([new Uint8Array([255, 0, 254])], "broken.vtt"))
  await waitFor(() => expect(screen.getByText(messages.readError)).toBeTruthy())
  expect(screen.getByLabelText<HTMLTextAreaElement>(messages.input).value).toBe(
    good
  )
  check()
  fireEvent.click(screen.getByRole("button", { name: messages.download }))
  expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "review-qc.csv")

  let fail!: () => void
  const obsolete = new File([], "unused.srt")
  vi.spyOn(obsolete, "arrayBuffer").mockReturnValue(
    new Promise((_, reject) => {
      fail = () => reject(new Error("old file"))
    })
  )
  open(obsolete)
  load()
  await act(async () => fail())
  expect(screen.queryByText(messages.readError)).toBeNull()
})

it("paginates issues, exports all pages and identifies line-specific issues", async () => {
  const source = Array.from(
    { length: 27 },
    (_, index) =>
      `${index + 1}\n00:00:${String(index * 2).padStart(2, "0")},000 --> 00:00:${String(index * 2 + 1).padStart(2, "0")},000\n${"a".repeat(50)}`
  ).join("\n\n")
  render(<SubtitleChecker language="en" messages={messages} />)
  fireEvent.change(input(), { target: { value: source } })
  check()
  expect(screen.getByText("Page 1 of 3")).toBeTruthy()
  expect(screen.getAllByText("Subtitle line 1").length).toBeGreaterThan(0)
  fireEvent.click(screen.getByRole("button", { name: messages.next }))
  expect(screen.getByText("Page 2 of 3")).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: messages.previous }))
  expect(screen.getByText("Page 1 of 3")).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: messages.download }))
  expect(await vi.mocked(downloadBlob).mock.calls[0]![0].text()).toContain(
    "27,106,00:00:52.000,00:00:53.000"
  )
  expect(reportCsv(checkSubtitles("1\nnot a time", defaultLimits))).toContain(
    "1,2,,,invalidTiming"
  )
})
