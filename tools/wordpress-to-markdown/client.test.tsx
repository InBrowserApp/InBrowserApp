import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import { createZip } from "@workspace/archive/write-zip"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { openFile } from "./core/open"
import Client from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/archive/write-zip", () => ({ createZip: vi.fn() }))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.resetAllMocks()
})
const wxr = (items: string) =>
  '<rss xmlns:wp="http://wordpress.org/export/1.2/" xmlns:content="http://purl.org/rss/1.0/modules/content/"><channel><wp:wxr_version>1.2</wp:wxr_version>' +
  items +
  "</channel></rss>"
const post = (body: string, extra = "", type = "post", status = "publish") =>
  `<item><wp:post_type>${type}</wp:post_type><wp:status>${status}</wp:status><content:encoded><![CDATA[${body}]]></content:encoded>${extra}</item>`
const file = (s: string) => new File([s], "export.xml")
const open = (s: string) =>
  openFile(file(s), m.untitled, new AbortController().signal)
test("exports public entries, not comments, other types, protected or unpublished posts", async () => {
  const xml = wxr(
    post(
      '<!-- wp:heading --><h2>Route</h2><!-- /wp:heading --><p>A <strong>bold</strong> <a href="https://example.org">link</a></p><img src="/photo.png" alt="View"><script>secret</script><a href="javascript:alert(1)">skip</a>',
      `<title>Foo &amp; Bar</title><wp:post_password/><wp:post_name>../path</wp:post_name><wp:post_date>2026-03-01 09:00:00</wp:post_date><category domain="category">Places</category><category domain="post_tag">日</category><wp:comment><title>secret</title></wp:comment>`
    ) +
      post(
        "First\n\nSecond",
        "<wp:post_date>0000-00-00 00:00:00</wp:post_date>",
        "page"
      ) +
      post("hidden", "<wp:post_password>secret</wp:post_password>") +
      post("draft", "", "post", "draft") +
      post("image", "", "attachment")
  )
  const data = await open(xml)
  if (typeof data === "string") throw Error(data)
  expect(data.skipped).toBe(3)
  expect(data.notes).toHaveLength(2)
  const { name, text } = data.notes[0]!
  expect(name).toBe("1--path.md")
  for (const part of [
    'title: "Foo & Bar"',
    'date: "2026-03-01T09:00:00"',
    'categories: ["Places"]',
    'tags: ["日"]',
    "## Route",
    "**bold**",
    "[link](https://example.org)",
    "![View](/photo.png)",
  ])
    expect(text).toContain(part)
  expect(text).not.toMatch(/secret|javascript/)
  expect(data.notes[1]!.text).toMatch(/First\s*\n\s*Second/)
  expect(data.notes[1]!.title).toBe(m.untitled)
})
test("rejects unrelated XML, invalid documents, DTD and oversized files", async () => {
  expect(await open("<rss><channel><item/></channel></rss>")).toBe("invalid")
  expect(await open(wxr(""))).toBe("empty")
  await expect(open("<!DOCTYPE rss><rss/>")).rejects.toThrow(
    /doctype|unclosed tag/i
  )
  await expect(open("<rss>")).rejects.toThrow(/doctype|unclosed tag/i)
  expect(await open(wxr(post("a".repeat(1048577))))).toBe("large")
  expect(
    await openFile(
      { size: 17 * 1024 * 1024 } as File,
      "",
      new AbortController().signal
    )
  ).toBe("large")
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
function setup() {
  const { container } = render(<Client messages={m} lang="en" />)
  return (...files: File[]) =>
    fireEvent.change(container.querySelector("input")!, { target: { files } })
}
test("search only filters the preview and ZIP errors are recoverable", async () => {
  const load = setup()
  click(m.example)
  await screen.findByRole("searchbox")
  click(m.download)
  expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "1-river-walk.md")
  fireEvent.change(screen.getByLabelText(m.select), { target: { value: "1" } })
  expect(screen.getByLabelText(m.preview)).toHaveProperty(
    "value",
    expect.stringContaining(m.sampleAbout)
  )
  const search = screen.getByRole("searchbox")
  fireEvent.change(search, { target: { value: "zzz" } })
  expect(screen.getByText(m.matches)).toBeTruthy()
  fireEvent.change(search, { target: { value: "RIVER" } })
  vi.mocked(createZip)
    .mockRejectedValueOnce(Error())
    .mockResolvedValueOnce(new Blob())
  click(m.all)
  await screen.findByText(m.failed)
  click(m.all)
  await waitFor(() => expect(downloadBlob).toHaveBeenCalledTimes(2))
  expect(vi.mocked(createZip).mock.calls[1]![0]).toHaveLength(2)
  load(file(wxr(post("abc".repeat(11000)) + post("x", "", "attachment"))))
  await screen.findByText(m.partial)
  click(m.clear)
  expect(screen.queryByLabelText(m.preview)).toBeNull()
  load(file("<rss/>"))
  await screen.findByText(m.invalid)
  load(file("<oops>"))
  await screen.findByText(m.invalid)
})
test("replacement and clear ignore late reads, saves and failures", async () => {
  const load = setup()
  load(file("x"), file("y"))
  await screen.findByText(m.invalid)
  load(file("<bad>"))
  click(m.clear)
  load(file("plain".repeat(3500000)))
  click(m.clear)
  for (const fail of [false, true]) {
    click(m.example)
    await screen.findByLabelText(m.preview)
    let done!: () => void
    vi.mocked(createZip).mockImplementationOnce(
      (_items, _level, _signal, progress) => {
        progress({ percent: 30, path: "a" })
        return new Promise<Blob>((resolve, reject) => {
          done = () => (fail ? reject(Error("aborted")) : resolve(new Blob()))
        })
      }
    )
    click(m.all)
    click(m.clear)
    await act(async () => {
      done()
    })
    expect(screen.queryByRole("alert")).toBeNull()
    expect(downloadBlob).not.toHaveBeenCalled()
  }
})
test("keeps inline paragraphs separate and fences preformatted lines safely", async () => {
  const data = await open(
    wxr(
      post(
        '<strong>First</strong>\n\n<em>Second</em><pre>one<br>  ```\ntwo</pre><pre><code class="language-js">let i<br>i = 1</code></pre>'
      )
    )
  )
  if (typeof data === "string") throw Error(data)
  const text = data.notes[0]!.text
  expect(text).toContain("**First**\n\n_Second_")
  expect(text).toContain("````\none\n  ```\ntwo\n````")
  expect(text).toContain("```js\nlet i\ni = 1\n```")
})
