import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { readCsvRows } from "@workspace/record-csv"
import { convert, type Result } from "./core/playlist"
import Client from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const file = (s: string) => new File([s], "export.m3u8")
async function read(s: string) {
  const result = await convert(file(s))
  if ("error" in result) throw Error(result.error)
  const csv = await result.file.text()
  return {
    ...result,
    csv,
    rows: readCsvRows(csv.replace(/^\uFEFF/, ""), [","]).slice(1),
  }
}
test("exports quoted IPTV attributes, title punctuation and repeated paths in order", async () => {
  const { rows, protected: guarded } = await read(
    '\ufeff#EXTM3U\r\n#EXTINF:-1 group-title="City, News" TVG-ID=007 tvg-name="One" tvg-logo="https://example.org/logo.png",News, "Live"\r\n#EXTVLCOPT:http-referrer=test\r\nhttps://example.org/a.m3u8\r\n#EXTINF:2.75,雨\rMusic/a.flac\nMusic/a.flac\n'
  )
  expect(rows).toEqual([
    [
      'News, "Live"',
      "https://example.org/a.m3u8",
      "City, News",
      "",
      "007",
      "One",
      "https://example.org/logo.png",
    ],
    ["雨", "Music/a.flac", "", "2.75", "", "", ""],
    ["", "Music/a.flac", "", "", "", "", ""],
  ])
  expect(guarded).toBe(false)
})
test("persists EXTGRP until a reset or per-entry group", async () => {
  const { rows } = await read(
    '#EXTGRP:Radio\na\n#extinf:0,A\nb\n#EXTGRP:\nc\n#EXTGRP:Other\n#EXTINF: group-title="Sport",D\nd\ne'
  )
  expect(rows.map((r) => r[2])).toEqual(["Radio", "Radio", "", "Sport", ""])
})
test("protects formula cells and alternate delimiters", async () => {
  const {
    rows,
    preview,
    protected: guarded,
  } = await read("#EXTINF:1,=1+2\n@file\nfolder;=3")
  expect(preview[0]?.slice(0, 2)).toEqual(["=1+2", "@file"])
  expect(preview[1]?.[1]).toBe("folder;=3")
  expect(rows[0]?.slice(0, 2)).toEqual(["'=1+2", "'@file"])
  expect(rows[1]?.[1]).toBe("folder;'=3")
  expect(guarded).toBe(true)
})
test("reports invalid encoding, HLS and incomplete metadata", async () => {
  for (const text of [
    "#EXTINF:2",
    " #EXTINF:-1,Title\n#EXTINF:2,B\nb",
    " #EXTINF:3,Title\n",
    '#EXTINF:-1 tvg-id="unclosed,A\nb',
  ]) {
    expect(await convert(file("#EXTM3U\n" + text))).toEqual({
      error: "invalid",
      line: 2,
    })
  }
  expect(
    await convert(
      file("#EXTM3U\r\n  #EXT-X-STREAM-INF:BANDWIDTH=1000\nindex.m3u8")
    )
  ).toEqual({ error: "hls" })
  expect(await convert(file("#EXTM3U\n\n"))).toEqual({ error: "empty" })
  expect(await convert(file("a\0b"))).toEqual({ error: "error" })
  expect(await convert(new File([new Uint8Array([255])], "bad.m3u"))).toEqual({
    error: "error",
  })
})
test("bounds the file, lines, row count and repeated metadata", async () => {
  expect(await convert({ size: 11 * 1024 * 1024 } as File)).toEqual({
    error: "large",
  })
  for (const text of [
    "a".repeat(65537),
    "a\n".repeat(100001),
    "#EXTGRP:" + "z".repeat(60000) + "\n" + "a\n".repeat(400),
  ]) {
    expect(await convert(file(text))).toEqual({ error: "large" })
  }
})
test("exports all rows and removes stale results when replaced", async () => {
  vi.stubGlobal(
    "Worker",
    class {
      onmessage!: (e: MessageEvent<Result>) => void
      async postMessage(f: File) {
        this.onmessage(new MessageEvent("message", { data: await convert(f) }))
      }
      terminate() {}
    }
  )
  const { container } = render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  await screen.findByText(m.sampleTrack)
  expect(document.activeElement).toBe(
    screen.getByRole("button", { name: m.changeFile })
  )
  const load = (s: string) =>
    fireEvent.change(container.querySelector("input")!, {
      target: { files: [file(s)] },
    })
  load("audio.wav\n".repeat(12))
  await screen.findByText("12")
  expect(container.querySelectorAll("tbody tr")).toHaveLength(10)
  fireEvent.click(screen.getByText(m.download))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("export.csv")
  expect((await blob.text()).trim().split("\r\n")).toHaveLength(13)
  load("2020")
  await screen.findByText("2020")
  expect(screen.getAllByText("—")).toHaveLength(3)
  load("#EXTINF:1,Missing")
  expect(screen.queryByText(m.download)).toBeNull()
  await screen.findByText(m.invalid)
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.chooseFile)).toBeTruthy()
})
test("reports an unavailable worker", () => {
  vi.stubGlobal("Worker", undefined)
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText(m.error)).toBeTruthy()
})
