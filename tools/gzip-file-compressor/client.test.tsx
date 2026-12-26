import { File as NativeFile } from "node:buffer"
import { gunzipSync } from "node:zlib"
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import GzipFileCompressor from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  vi.clearAllMocks()
})

function pick(...files: NativeFile[]) {
  fireEvent.change(document.querySelector('input[type="file"]')!, {
    target: { files },
  })
}

test.each([
  Buffer.from("重复 abc\r\n".repeat(500)),
  Buffer.from([0, 255, 4, 0]),
  Buffer.alloc(0),
  Buffer.from("a".repeat(23)),
])(
  "round trips bytes and reports the correct size change %#",
  async (bytes) => {
    render(<GzipFileCompressor lang="en" messages={m} />)
    pick(new NativeFile([bytes], "数据.csv"))
    fireEvent.click(await screen.findByText(m.download))
    const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
    expect(name).toBe("数据.csv.gz")
    expect(blob.type).toBe("application/gzip")
    const gzip = Buffer.from(await blob.arrayBuffer())
    expect(gzip[3]! & 8).toBe(0)
    expect(gunzipSync(gzip)).toEqual(bytes)
    expect(
      screen.getByText(
        bytes.length === gzip.length
          ? m.same
          : bytes.length > gzip.length
            ? m.smaller
            : m.larger
      )
    ).toBeTruthy()
    fireEvent.click(screen.getByText(m.reset))
    expect(screen.queryByText(m.download)).toBeNull()
  }
)

test("keeps both suffixes on long UTF-8 names and displays the actual download name", async () => {
  render(<GzipFileCompressor lang="en" messages={m} />)
  pick(new NativeFile(["log"], "数".repeat(83) + ".csv"))
  fireEvent.click(await screen.findByText(m.download))
  const [, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(Buffer.byteLength(name + ".crdownload")).toBeLessThanOrEqual(255)
  expect(name).toMatch(/^数+\.csv\.gz$/)
  expect(screen.getByText(name)).toBeTruthy()
})

test("recovers from a read error and preserves a valid result on multi-select", async () => {
  render(<GzipFileCompressor lang="en" messages={m} />)
  const file = new NativeFile(["ok"], "valid.txt")
  pick(file, file)
  expect(screen.getByRole("alert").textContent).toBe(m.multiple)
  const bad = new NativeFile([], "bad.txt")
  vi.spyOn(bad, "stream").mockImplementation(() => {
    throw Error()
  })
  pick(bad)
  expect(screen.getByText(m.failed)).toBeTruthy()
  pick(new NativeFile([], "old"))
  pick(file)
  await screen.findByText("valid.txt.gz")
  expect(screen.queryByRole("alert")).toBeNull()
  pick(bad, file)
  expect(screen.getByRole("alert").textContent).toBe(m.multiple)
  expect(screen.getByText("valid.txt.gz")).toBeTruthy()
})

test("explains when native gzip is unavailable", () => {
  vi.stubGlobal("CompressionStream", undefined)
  render(<GzipFileCompressor lang="en" messages={m} />)
  expect(screen.getByRole("alert").textContent).toBe(m.unsupported)
})

test("a late blob cannot restore a cleared download", async () => {
  let finish!: (blob: Blob) => void
  const pending = new Promise<Blob>((resolve) => {
    finish = resolve
  })
  vi.spyOn(Response.prototype, "blob").mockReturnValueOnce(pending)
  render(<GzipFileCompressor lang="en" messages={m} />)
  pick(new NativeFile(["test"], "old.txt"))
  fireEvent.click(screen.getByText(m.cancel))
  expect(screen.queryByText(m.compressing)).toBeNull()
  await act(async () => {
    finish(new Blob())
  })
  expect(screen.queryByText(m.download)).toBeNull()
})
