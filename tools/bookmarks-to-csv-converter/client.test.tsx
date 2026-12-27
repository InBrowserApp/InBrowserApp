import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { convert, type Result } from "./core/bookmarks"
import Client from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const file = (s: string) => new File([s], "export.html")
const link =
  '<DT><A HREF="https://example.org/?a=1&amp;b=2" ADD_DATE="1704067200">A <b>&amp;</b> B<!--ignore--><script>ignored</script></A>'
test("keeps order across nested folders, description tags and duplicate addresses", async () => {
  const data = await convert(
    file(`<DL><p><DT><H3>Work</H3><DD>description<DL><p>${link}
<DT><H3>Sub</H3><DL><p><DT><a href="http://example.org/" add_date="0">=2+3</a></DL><p>
${link}</DL><p>${link}<a href="https://example.com" add_date="999999999999"></a></DL>`)
  )
  if ("error" in data) throw Error(data.error)
  expect(data.preview.map((r) => r[2])).toEqual([
    "Work",
    "Work/Sub",
    "Work",
    "",
    "",
  ])
  expect(data.preview[0]).toEqual([
    "https://example.org/?a=1&b=2",
    "A & B",
    "Work",
    "2024-01-01T00:00:00Z",
  ])
  expect(await data.file.text()).toContain(
    `http://example.org/,'=2+3,Work/Sub,`
  )
})
test("ignores non-web and credential-bearing links; rejects unreadable and excessive input", async () => {
  const r = await convert(
    file(
      `<dl><template>${link}</template><svg><a href="https://fake.com"></a></svg>${link}<a href="https://user:pass@example.com"></a><a href="javascript:void(0)"></a><a href="https://["></a><a></a></dl>`
    )
  )
  expect(r).toMatchObject({ total: 1, skipped: 4 })
  expect(await convert(file(link))).toEqual({ error: "empty" })
  expect(await convert(new File([new Uint8Array([255])], "bad"))).toEqual({
    error: "error",
  })
  expect(await convert({ size: 21000000 } as File)).toEqual({ error: "large" })
  expect(await convert(file("<dl>".repeat(130)))).toEqual({ error: "large" })
  expect(
    await convert(
      file("<dl><h3>" + "X".repeat(40000) + "</h3><dl>" + link.repeat(900))
    )
  ).toEqual({ error: "large" })
})
test("downloads every row and discards stale results when replacing the file", async () => {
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
  await screen.findByText("W3C")
  const load = (html: string) =>
    fireEvent.change(container.querySelector("input")!, {
      target: { files: [file(html)] },
    })
  load("<dl>" + link.repeat(55) + "<a href='file:///tmp'></a></dl>")
  await screen.findByText(m.preview)
  expect(container.querySelectorAll("tbody tr")).toHaveLength(50)
  fireEvent.click(screen.getByText(m.download))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("bookmarks.csv")
  expect((await blob.text()).trim().split("\r\n")).toHaveLength(56)
  load("no bookmarks")
  expect(screen.queryByText(m.download)).toBeNull()
  await screen.findByText(m.empty)
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.chooseFile)).toBeTruthy()
})
test("shows an error when a worker cannot start", () => {
  vi.stubGlobal("Worker", undefined)
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText(m.error)).toBeTruthy()
})

test("protects alternate separators and hidden formula prefixes without rewriting URLs", async () => {
  const r = await convert(
    file(
      `<dl><dt><h3>\u200B=folder</h3><dl><dt><a href="https://example.org/">Report;=1+1;Q1\t+2\n@hidden</a><dt><a href="https://example.org/;=1">unsafe</a></dl></dl>`
    )
  )
  if ("error" in r) throw Error(r.error)
  expect(r.skipped).toBe(1)
  const text = await r.file.text()
  expect(text).toContain("Report;'=1+1;Q1\t'+2\n'@hidden")
  expect(text).toContain("'\u200B=folder")
})
test("loads deeply wrapped bookmark labels without recursive calls", async () => {
  const r = await convert(
    file(
      '<dl><dt><a href="https://example.org/">' +
        "<span>".repeat(2000) +
        "name" +
        "</span>".repeat(2000) +
        "</a></dl>"
    )
  )
  expect(r).toMatchObject({
    preview: [["https://example.org/", "name", "", ""]],
  })
})

test("rejects joined addresses and raw spaces but keeps URL path punctuation", async () => {
  const data = await convert(
    file(`<dl>
      <dt><a href="https://a.example;https://b.example">joined</a>
      <dt><a href="https://a.example%2Cb.example">comma</a>
      <dt><a href="https://a.example/path with spaces">spaces</a>
      <dt><a href="https://a.example/a,b;c%20d">valid</a>
    </dl>`)
  )
  expect(data).toMatchObject({
    skipped: 3,
    preview: [["https://a.example/a,b;c%20d", "valid", "", ""]],
  })
})

test("keeps literal slashes and escape sequences distinct from folder boundaries", async () => {
  const data = await convert(
    file(`<dl>
      <dt><h3>UI/UX</h3><dl>${link}</dl>
      <dt><h3>UI</h3><dl><dt><h3>UX</h3><dl>${link}</dl></dl>
      <dt><h3>UI~1UX</h3><dl>${link}</dl>
    </dl>`)
  )
  if ("error" in data) throw Error(data.error)
  expect(data.preview.map((row) => row[2])).toEqual([
    "UI~1UX",
    "UI/UX",
    "UI~01UX",
  ])
  const csv = await data.file.text()
  expect(csv).toContain("URL,Title,Folder,AddedUTC,FolderEncoding")
  expect(csv).toContain("UI~1UX,2024-01-01T00:00:00Z,JSONPointer")
})
