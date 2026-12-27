import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { parse, limit, bookmarksHtml } from "./core/bookmarks"
import Tool from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)
test("preserves URL punctuation and skips unsafe, malformed and incomplete addresses", () => {
  const value = parse(
    [
      "https://example.org/a,b;c",
      "",
      "javascript:alert(1)",
      "https://example.org/a b",
      "https://",
      "https://user:pwd@example.org",
      "https://[",
      "https://example.org,foo",
      "https://example.org;Title",
      "https://example.org\\test",
      "http://example.org",
    ].join("\r\n")
  )!
  expect(value.items?.map((r) => r.url)).toEqual([
    "https://example.org/a,b;c",
    "http://example.org/",
  ])
  expect(value.skipped).toEqual([3, 4, 5, 6, 7, 8, 9, 10])
  expect(parse("bad")?.skipped).toEqual([1])
})
test("reads semicolons and quoted CSV fields, retains duplicate destinations and escapes HTML", () => {
  const url = "https://example.org/?x=1&y=2"
  const value = parse(
    [
      "\uFEFFFolder;URL;Title",
      "Work/Reading;" + url + ';"Guide, ""part 1""\n& <img>"',
      "Work/Reading;" + url + ";",
      "<tag>;https://example.com;Title",
      ";https://example.net;Home",
    ].join("\n")
  )!
  expect(value.items).toHaveLength(4)
  const html = bookmarksHtml(value.items!)
  expect(html.startsWith("<!DOCTYPE NETSCAPE-Bookmark-file-1>")).toBe(true)
  expect(html.match(/<H3>Reading<\/H3>/g)).toHaveLength(1)
  expect(html.match(/x=1&amp;y=2/g)).toHaveLength(3)
  expect(html).toContain("Guide, &quot;part 1&quot; &amp; &lt;img&gt;")
  expect(html).toContain("<H3>&lt;tag&gt;</H3>")
  expect(html).not.toContain("<img>")
  expect(html.match(/<DL>/g)).toHaveLength(4)
})
test("rejects ambiguous tables and reports logical row numbers", () => {
  for (const input of [
    "url,title",
    "Title,Website\nA,B",
    "URL,url\na,b",
    'url,Title\nhttps://example.org,"unfinished',
  ])
    expect(parse(input)?.error).toBe("format")
  expect(
    parse(
      'url,title,folder\nhttps://example.org,"a\nb",A\n,missing\nhttps://example.com,x,y,z\nhttps://example.net,,the/' +
        "a/".repeat(20)
    )?.skipped
  ).toEqual([3, 4, 5])
  expect(parse("sep=;\nURL;Title\nbad;Title")?.skipped).toEqual([3])
  expect(parse("Title\tURL\nMissing")?.skipped).toEqual([2])
  for (const input of [
    "a".repeat(limit + 1),
    "本".repeat(limit / 2),
    "x\n".repeat(10001),
  ])
    expect(parse(input)?.error).toBe("large")
})
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}
test("shows a sample, clears it and exports all accepted rows beyond the preview", async () => {
  render(<Tool messages={m} lang="en" />)
  click(m.example)
  expect(screen.getByText("MDN")).toBeTruthy()
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
  const input = screen.getByLabelText(m.input)
  fireEvent.change(input, {
    target: { value: "https://example.org/\n".repeat(51) + "bad\n".repeat(13) },
  })
  expect(screen.getByText(m.more)).toBeTruthy()
  expect(screen.getByText(/52, 53/).textContent).toContain("…")
  click(m.download)
  const [file, name] = vi.mocked(downloadBlob).mock.calls.at(-1)!
  expect(name).toBe("bookmarks.html")
  expect((await file.text()).match(/<A HREF=/g)).toHaveLength(51)
  fireEvent.change(input, { target: { value: "bad" } })
  expect(screen.getByText("1", { selector: "bdi" })).toBeTruthy()
})
test("failed replacements cannot download stale bookmarks and valid imports recover", async () => {
  const { container } = render(<Tool messages={m} lang="en" />)
  const pick = (file: File) =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [file] },
    })
  click(m.example)
  pick(new File([new Uint8Array(limit + 1)], "large.txt"))
  expect(screen.getByText(m.large)).toBeTruthy()
  pick(new File([new Uint8Array([255])], "bad.csv"))
  await screen.findByText(m.failed)
  expect(
    (screen.getByRole("button", { name: m.download }) as HTMLButtonElement)
      .disabled
  ).toBe(true)
  click(m.back)
  expect(screen.getByText("MDN")).toBeTruthy()
  pick(new File(["URL,Title\nhttps://example.org,Test"], "demo.csv"))
  await waitFor(() => expect(screen.getByText("Test")).toBeTruthy())
})

test("keeps empty spreadsheet cells and original record numbers", () => {
  const result = parse(
    "\n\tURL\tTitle\nhttps://ref.example\thttps://target.example\t\n2\tbad\t"
  )
  expect(result?.items?.map((b) => b.url)).toEqual(["https://target.example/"])
  expect(result?.skipped).toEqual([4])
  expect(parse("\n\nhttps://x.com/\nbad")?.skipped).toEqual([4])
  expect(parse("https://example.org\tNews")?.error).toBe("format")
})
test("preserves punctuation in a URL column and quoted header", () => {
  expect(
    parse(
      'URL\nhttps://example.org/1,2\n"https://example.org/3;4"'
    )?.items?.map((b) => b.url)
  ).toEqual(["https://example.org/1,2", "https://example.org/3;4"])
  expect(
    parse('URL;"Notes, extra";Title\nhttps://x.com/;z;OK')?.items?.[0]?.title
  ).toBe("OK")
})

test("decodes only explicitly escaped folder names from bookmark exports", () => {
  const data = parse(`URL,Folder,FolderEncoding
https://example.org,UI~1UX,JSONPointer
https://example.org,UI~01UX,JSONPointer
https://example.org,UI~1UX,
https://example.org,UI/UX,`)
  expect(data?.items?.map((item) => item.path)).toEqual([
    ["UI/UX"],
    ["UI~1UX"],
    ["UI~1UX"],
    ["UI", "UX"],
  ])
})
