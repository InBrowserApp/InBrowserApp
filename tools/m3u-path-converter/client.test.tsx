import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { convert, limit, type Options } from "./core/playlist"
import Tool from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)

const defaults: Options = { from: "", to: "", slash: "/" }
test("changes only local separators with metadata, streams and duplicates intact", () => {
  const header = "#EXTM3U\n#EXTINF:20,D:\\Audio\n\n"
  const streams =
    "https://example.org/live?a=1&b=2\nfile:///D:/Audio/a.mp3\nrtsp://example.org/r\n"
  expect(
    convert(
      "\uFEFF" + header + "  本\\音.wav  \n本\\音.wav\n" + streams,
      defaults
    )
  ).toEqual({
    paths: 2,
    changed: 2,
    text: header + "  本/音.wav  \n本/音.wav\n" + streams,
  })
})
test("maps complete case-sensitive folder prefixes and allows relative output", () => {
  const paths =
    "D:\\Audio\\Field/a.flac\r\nD:\\AudioBooks\\b.mp3\r\nd:\\audio\\c.wav\r\n"
  const map = { ...defaults, from: "D:/Audio/" }
  expect(convert(paths, map)).toEqual({
    paths: 3,
    changed: 1,
    text: "./Field/a.flac\nD:\\AudioBooks\\b.mp3\nd:\\audio\\c.wav\n",
  })
  expect(convert(paths, { ...map, to: "/mnt/$&/" })?.text).toContain(
    "/mnt/$&/Field/a.flac"
  )
  expect(convert(paths, { ...map, from: "D:", to: "/" })?.text).toContain(
    "/Audio/Field/a.flac"
  )
})
test("supports UNC shares and drive roots without mixing them with a Unix root", () => {
  const paths = "\\\\nas\\Media\\Audio\\a.wav\n/b.wav"
  expect(convert(paths, { ...defaults, from: "/", to: "D:\\" })?.text).toBe(
    "\\\\nas\\Media\\Audio\\a.wav\nD:/b.wav\n"
  )
  expect(
    convert(paths, { from: "//nas/Media", to: "E:", slash: "\\" })?.text
  ).toBe("E:\\Audio\\a.wav\r\n/b.wav\r\n")
  expect(convert("a/b.mp3", defaults)?.changed).toBe(0)
})
test("keeps root mappings local and distinguishes Windows drives from URL schemes", () => {
  expect(
    convert("/mnt/audio//nas/share/a.mp3", {
      from: "/mnt/audio",
      to: "\\",
      slash: "\\",
    })?.text
  ).toBe("\\nas\\share\\a.mp3\r\n")
  expect(
    convert("D:Audio\\a.mp3\nC:\\\\Media\\a.mp3\nx://stream", defaults)?.text
  ).toBe("D:Audio/a.mp3\nC:/Media/a.mp3\nx://stream\n")
})
test("blocks HLS, malformed inputs and unmatched paths", () => {
  expect(convert(" ", defaults)).toBeNull()
  expect(
    convert("#EXTM3U\n#EXT-X-TARGETDURATION:6\npart.ts", defaults)?.error
  ).toBe("hls")
  expect(convert("https://example.org/a", defaults)?.error).toBe("format")
  expect(convert("a\0b", defaults)?.error).toBe("failed")
  expect(convert("/abc/d", { ...defaults, from: "/a" })?.error).toBe("noMatch")
  for (const o of [
    { to: "D:" },
    { from: "/a", to: "#EXTINF" },
    { from: "/a", to: "x\nb" },
    { from: "https://example.org/" },
  ]) {
    expect(convert("/a/b", { ...defaults, ...o })?.error).toBe("invalid")
  }
})
test("limits input lines, UTF-8 bytes and expanded output", () => {
  for (const source of [
    "a".repeat(limit + 1),
    "音".repeat(limit / 2),
    "a\n".repeat(20001),
  ]) {
    expect(convert(source, defaults)?.error).toBe("large")
  }
  for (const to of ["a".repeat(220), "音".repeat(80)]) {
    expect(
      convert("/a/b\n".repeat(20000), { ...defaults, from: "/a", to })?.error
    ).toBe("large")
  }
})
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}
function change(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
}
test("previews both mappings, changes Windows line endings and downloads the complete playlist", async () => {
  render(<Tool messages={m} lang="en" />)
  click(m.example)
  const out = screen.getByLabelText(m.preview) as HTMLTextAreaElement
  expect(out.value).toContain("/mnt/audio/Field/Rain.flac")
  change(m.to, "")
  expect(out.value).toContain("./Field/Rain.flac")
  change(m.from, "")
  change(m.separator, "\\")
  screen.getByText(m.unchanged)
  click(m.clear)
  expect(out.value).toBe("")
  change(m.input, "A\\data.wav\n".repeat(5000))
  change(m.from, "B")
  screen.getByText(m.noMatch)
  screen.getByText(m.inputExcerpt)
  expect(screen.queryByText(m.excerpt)).toBeNull()
  change(m.from, "")
  screen.getByText(m.excerpt)
  expect(out.value.length).toBe(12000)
  click(m.download)
  const [file, name] = vi.mocked(downloadBlob).mock.calls.at(-1)!
  expect(name).toBe("playlist.m3u8")
  expect(await file.text()).toBe("A/data.wav\n".repeat(5000))
})
test("failed file loads cannot download stale paths and the previous options survive recovery", async () => {
  const { container } = render(<Tool messages={m} lang="en" />)
  const pick = (file: File) =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [file] },
    })
  click(m.example)
  pick(new File([new Uint8Array(limit + 1)], "large.m3u"))
  screen.getByText(m.large)
  pick(new File([new Uint8Array([255])], "bad.m3u"))
  await screen.findByText(m.failed)
  expect(
    screen.getByRole("button", { name: m.download }).hasAttribute("disabled")
  ).toBe(true)
  click(m.back)
  screen.getByDisplayValue("/mnt/audio")
  for (const [bad, message] of [
    ["D\0:\0", m.failed],
    ["a\n".repeat(20001), m.large],
    ["#EXT-X-ENDLIST", m.hls],
    ["", m.format],
  ] as const) {
    pick(new File([bad], "bad.m3u"))
    await screen.findByText(message)
    click(m.back)
    expect(
      (screen.getByLabelText(m.preview) as HTMLTextAreaElement).value
    ).toContain("/mnt/audio/Field/Rain.flac")
  }
  pick(new File(["D:\\Audio\\ok.mp3"], "demo.m3u8"))
  await waitFor(() =>
    expect(
      (screen.getByLabelText(m.preview) as HTMLTextAreaElement).value
    ).toBe("/mnt/audio/ok.mp3\n")
  )
})
