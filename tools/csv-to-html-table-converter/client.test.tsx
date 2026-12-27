import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import { defaults, documentHtml, format } from "./core/htable"
import { limit, parse } from "@workspace/record-csv/grid"
import Converter from "./client"
import m from "./messages/en.json"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("keeps quoted fields and physical blank lines separate and enforces input limits", () => {
  const input =
    '\uFEFFsep=;\r\nID;Name;Text\r\n\r\n001;"Green, ""tea""";"a\r\nb"\r\n;;'
  const data = parse(input, "")
  expect(data?.records).toEqual([
    ["ID", "Name", "Text"],
    ["001", 'Green, "tea"', "a\r\nb"],
    ["", "", ""],
  ])
  expect(parse("a,b\nc", ",")).toMatchObject({ error: "uneven", row: 2 })
  expect(parse('a,"x', ",")?.error).toBe("invalid")
  for (const s of [
    ",".repeat(50),
    "a\n".repeat(2001),
    "a".repeat(limit + 1),
    "茶".repeat(limit / 2),
  ])
    expect(parse(s, ",")?.error).toBe("large")
  expect(parse("a".repeat(limit), ",")?.width).toBe(1)
})
test("escapes the caption and cells in a standalone document without interpreting markup", () => {
  const caption = "</title><img src=x>"
  const table = format(
    [
      ["A", "B"],
      ["<b>", "A & B\nC"],
    ],
    { ...defaults, caption, rowHeaders: true }
  )
  const doc = new DOMParser().parseFromString(
    documentHtml(table, caption, "fr"),
    "text/html"
  )
  expect(doc.documentElement.lang).toBe("fr")
  expect(doc.title).toBe(caption)
  expect(documentHtml(table, "", "en")).toContain("<title>CSV</title>")
  expect(doc.querySelector("caption")?.textContent).toBe(caption)
  expect(doc.querySelector("img,b")).toBeNull()
  expect(doc.querySelector("th[scope=row]")?.textContent).toBe("<b>")
  expect(doc.querySelectorAll("th[scope=col]")).toHaveLength(2)
  expect(table).toContain("A &amp; B<br>C")
})

const button = (name: string) => screen.getByRole("button", { name })
const click = (name: string) => fireEvent.click(button(name))
const edit = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
test("previews only ten rows, exports all rows and clears stale results after a bad edit", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { ...navigator, clipboard: { writeText } })
  render(<Converter lang="en" messages={m} />)
  click(m.example)
  expect(screen.getAllByRole("columnheader")).toHaveLength(2)
  edit(m.caption, "Prices")
  fireEvent.click(screen.getByLabelText(m.rowHeaders))
  expect(screen.getAllByRole("rowheader")).toHaveLength(2)
  fireEvent.click(screen.getByLabelText(m.columnHeaders))
  edit(m.input, "a|b\n".repeat(10) + "c|end")
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "|" } })
  expect(screen.getAllByRole("row")).toHaveLength(10)
  screen.getByText(m.limited)
  click(m.code)
  const code = (screen.getByLabelText(m.code) as HTMLTextAreaElement).value
  expect(code).toContain("<td>end</td>")
  expect(code).not.toContain("<thead>")
  click(m.copy)
  await waitFor(() => expect(writeText).toHaveBeenCalledWith(code))
  click(m.download)
  expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "table.html")
  edit(m.input, "x|y\nz")
  screen.getByText(m.uneven.replace("{row}", "2"))
  expect(button(m.download).hasAttribute("disabled")).toBe(true)
  click(m.clear)
  screen.getByText(m.empty)
})
test("reads UTF-8 files and blocks exports when import fails", async () => {
  const { container } = render(<Converter lang="en" messages={m} />)
  const open = (file: File) =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [file] },
    })
  open(new File(["A\tB\n1\t2"], "demo.tsv"))
  await screen.findByText("2")
  open(new File(["x".repeat(limit + 1)], "big.csv"))
  screen.getByText(m.large)
  open(new File([new Uint8Array([0xff])], "invalid.csv"))
  await screen.findByText(m.fileError)
  open(new File(["A,B\n3,4"], "demo.csv"))
  await screen.findByText("4")
  edit(m.input, 'a,"')
  screen.getByText(m.invalid)
  edit(m.caption, "a".repeat(limit + 1))
  screen.getByText(m.large)
})

test("detects tabular decimal commas without splitting quoted tabs or overriding a delimiter", () => {
  const text = "1,25\t2,50\n3,50\t5,75"
  expect(parse(text, "")?.records).toEqual([
    ["1,25", "2,50"],
    ["3,50", "5,75"],
  ])
  expect(parse(text, ",")?.width).toBe(3)
  expect(parse('a,"b\tc"', "")?.records).toEqual([["a", "b\tc"]])
  expect(parse("a,b\nx,y\tz", "")?.records).toEqual([
    ["a", "b"],
    ["x", "y\tz"],
  ])
  expect(parse("sep=;\na;b\tc", "")?.records).toEqual([["a", "b\tc"]])
  expect(parse("\t\n\t", "")?.records).toEqual([
    ["", ""],
    ["", ""],
  ])
  expect(parse("\t", "\t")?.records).toEqual([["", ""]])
  expect(parse("sep=\t\n\n", "")).toBeNull()
})
