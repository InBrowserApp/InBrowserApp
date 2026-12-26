import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { parse, limit, markdown } from "./core/clippings"
import Tool from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)

const separator = "\n==========\n"
const highlight = "海 (A)\n- 您在第 4 页的标注 | 2025\n\n潮汐\n第二行"
const bookmark = "B\n- Votre signet à la page 8"
test("preserves mixed languages, file order, repeats and textless bookmarks", () => {
  const input = [
    highlight,
    bookmark,
    "bad",
    highlight,
    "A\n— Nota\n\nEnd",
  ].join(separator)
  const { books, skipped } = parse("\uFEFF" + input.replaceAll("\n", "\r\n"))!
  expect(skipped).toEqual([3])
  expect([...books!.keys()]).toEqual(["海 (A)", "B", "A"])
  expect(markdown(books!, "B")).toEqual({
    text: "## B\n\n- Votre signet à la page 8\n",
    count: 1,
  })
  const all = markdown(books!, "")
  expect(all.count).toBe(4)
  expect(all.text.split("> 潮汐  \n> 第二行")).toHaveLength(3)
  expect(all.text.indexOf("## B")).toBeGreaterThan(all.text.lastIndexOf("潮汐"))
})
test("protects Markdown syntax and only treats a complete line as a delimiter", () => {
  const { books } = parse(
    "[Book]\r- Note\r\r# Tag\r![x](url)\r1. list\r<div>\rA==========B\r==========\r"
  )!
  expect(markdown(books!, "").text).toBe(
    "## \\[Book\\]\n\n- Note\n\n> \\# Tag  \n> !\\[x\\](url)  \n> 1\\. list  \n> \\<div\\>  \n> A==========B\n"
  )
})
test("rejects malformed and oversized logs", () => {
  expect(parse(" ")).toBeNull()
  expect(parse("Book\nNo header")?.error).toBe("format")
  for (const value of [
    "a".repeat(limit + 1),
    "書".repeat(limit / 2),
    ("x" + separator).repeat(20001),
    Array.from({ length: 2001 }, (_, i) => i + "\n- note").join(separator),
  ])
    expect(parse(value)?.error).toBe("large")
})
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}
test("selects a book, clears the editor and downloads beyond the preview", async () => {
  render(<Tool messages={m} lang="en" />)
  click(m.example)
  const select = screen.getByLabelText(m.book)
  fireEvent.change(select, { target: { value: "Le jardin" } })
  const preview = screen.getByLabelText(m.preview) as HTMLTextAreaElement
  expect(preview.value).toContain("Votre signet")
  expect(preview.value).not.toContain("Field Notes")
  click(m.clear)
  expect(preview.value).toBe("")
  const input = screen.getByLabelText(m.input)
  fireEvent.change(input, {
    target: {
      value:
        ("bad" + separator).repeat(13) + highlight + "A".repeat(55000) + "End",
    },
  })
  expect(screen.queryByRole("combobox")).toBeNull()
  screen.getByText(m.truncated)
  screen.getByText(m.excerpt)
  expect(screen.getByText(/#1, #2, #3/).textContent).toContain("…")
  expect(preview.value).not.toContain("End")
  click(m.download)
  const [file, name] = vi.mocked(downloadBlob).mock.calls.at(-1)!
  expect(name).toBe("kindle-clippings.md")
  expect(await file.text()).toContain("End")
  fireEvent.change(input, { target: { value: "bad" + separator + bookmark } })
  screen.getByText("#1", { selector: "bdi" })
  fireEvent.change(input, { target: { value: "bad" } })
  screen.getByText(m.format)
})
test("blocks stale downloads on file errors and recovers the previous selection", async () => {
  const { container } = render(<Tool messages={m} lang="en" />)
  const pick = (file: File) =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [file] },
    })
  click(m.example)
  fireEvent.change(screen.getByLabelText(m.book), {
    target: { value: "Le jardin" },
  })
  pick(new File([new Uint8Array(limit + 1)], "large.txt"))
  screen.getByText(m.large)
  pick(new File([new Uint8Array([255])], "bad.txt"))
  await screen.findByText(m.failed)
  expect(
    screen.getByRole("button", { name: m.download }).hasAttribute("disabled")
  ).toBe(true)
  click(m.back)
  expect((screen.getByLabelText(m.book) as HTMLSelectElement).value).toBe(
    "Le jardin"
  )
  pick(new File([highlight], "My Clippings.txt"))
  await waitFor(() =>
    expect(
      (screen.getByLabelText(m.preview) as HTMLTextAreaElement).value
    ).toContain("潮汐")
  )
})

test("leaves bare links intact and escapes underline headings and adjacent HTML", () => {
  const url = "https://example.org/a_b?x=1&y=2#top"
  const plain = parse("A\n- Note\n\n" + url)!.books!
  expect(markdown(plain, "").text).toContain("> " + url + "\n")
  const { books } = parse("A\n- Note\n\n" + url + "<div>\n==\nend\n--")!
  expect(markdown(books!, "").text).toBe(
    "## A\n\n- Note\n\n> <" + url + ">\\<div\\>  \n> \\==  \n> end  \n> \\--\n"
  )
})

test("keeps citations outside URLs and Obsidian comments visible", () => {
  const cited = parse("A\n- Note\n\nwww.example.org/a_b[1]")!.books!
  expect(markdown(cited, "").text).toContain("www\\.example.org/a_b\\[1\\]")
  const url = "https://example.org/a%20b"
  const { books } = parse("A\n- Note\n\n" + url + "[1] 50% %%visible%%")!
  expect(markdown(books!, "").text).toContain(
    "> <" + url + ">\\[1\\] 50% \\%\\%visible\\%\\%"
  )
})

test("avoids accidental code blocks in indented notes", () => {
  const { books } = parse("A\n- Note\n\nIntro\n\n    *first*\n\n\t<div>")!
  const text = markdown(books!, "").text
  expect(text).toContain("> &#32;   \\*first\\*")
  expect(text).toContain("> &#9;\\<div\\>")
})
