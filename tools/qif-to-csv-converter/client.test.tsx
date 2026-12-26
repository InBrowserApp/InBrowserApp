import { cleanup, fireEvent, render, screen, act } from "@testing-library/react"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { afterEach, test, expect, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import { example } from "./example"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})
function setup() {
  const { container } = render(<Client lang="en" messages={m} />)
  const input = container.querySelector("input")!
  return (file: File) => fireEvent.change(input, { target: { files: [file] } })
}
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}
test("opens, downloads and clears the sample", async () => {
  setup()
  click(m.example)
  await screen.findByText("Corner Market")
  click(m.download)
  expect(vi.mocked(downloadBlob).mock.calls[0]![1]).toBe("sample.csv")
  click(m.clear)
  expect(screen.queryByText("Corner Market")).toBeNull()
})
test("rejects an invalid replacement and recovers with a legacy preview", async () => {
  const upload = setup()
  upload(new File([example], "one.qif"))
  await screen.findByText("one.qif")
  upload(new File(["bad"], "wrong.qif"))
  await screen.findByText(m.invalid)
  expect(screen.queryByText("one.qif")).toBeNull()
  upload(
    new File(
      [
        "!Type:Bank\n",
        ("D1\nT1\nPCaf" + String.fromCharCode(233) + "\n^\n").repeat(13),
      ].map((s) => Uint8Array.from(s, (c) => c.charCodeAt(0))),
      ".qif"
    )
  )
  await screen.findByText(m.legacy)
  screen.getByText(m.preview.replace("{count}", "12"))
  expect(screen.getAllByText("Café")).toHaveLength(12)
  click(m.download)
  expect(vi.mocked(downloadBlob).mock.calls[0]![1]).toBe("transactions.csv")
})
test("ignores an older read that fails after a newer file opens", async () => {
  const upload = setup()
  const stale = new File([], "stale.qif")
  let fail!: (reason: Error) => void
  stale.arrayBuffer = () =>
    new Promise<ArrayBuffer>((_, reject) => {
      fail = reject
    })
  upload(stale)
  screen.getByText(m.reading)
  upload(new File(["!Type:Cash\nD1\nT-2\nMbus\n^\nD2\nT4\n^"], "new.qif"))
  await screen.findByText("bus")
  screen.getByText("—")
  await act(async () => fail(new Error("unavailable")))
  screen.getByText("new.qif")
})
