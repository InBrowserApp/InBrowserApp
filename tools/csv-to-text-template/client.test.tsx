import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { read, merge, limit } from "./core/template"
import Tool from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)
test("requires unambiguous named columns and data rows", () => {
  expect(read("", "")).toBeNull()
  expect(read("\n", "")).toBeNull()
  for (const source of [
    "文".repeat(limit),
    "a".repeat(limit + 1),
    ",".repeat(100),
    "a\n".repeat(50001),
  ])
    expect(read(source, ",")?.error).toBe("large")
  for (const source of [
    "name, name\nx,y",
    ",name\nx,y",
    "{x}\nx",
    "a".repeat(81) + "\nx",
    '"a\nb"\nx',
  ])
    expect(read(source, ",")?.error).toBe("headers")
  expect(read("a,b\n", "")?.error).toBe("onlyHeader")
  expect(read('a,b\n"open', "")?.error).toBe("invalid")
  expect(read("a,b\nx", "")).toEqual({ error: "uneven", row: 2 })
  expect(read("a,b;c\n1,2;3", "")?.error).toBe("ambiguous")
  expect(read("sep=;\na,b;c\n1,2;3", "")?.names).toEqual(["a,b", "c"])
  expect(read("a,b;c\nx,y", "")?.rows).toEqual([["x", "y"]])
})
test("merges once in order without interpreting cell contents", () => {
  const parsed = read(
    ' First name ,ID\r\n"Mina, A.",0042\r\n\r\n"{{ID}}\r\n$&",\r\n',
    ""
  )
  if (!parsed?.names) throw Error()
  expect(merge(parsed, "{{ First name }}: {{ID}}/{{ID}}!", "\n")?.text).toBe(
    "Mina, A.: 0042/0042!\n{{ID}}\r\n$&: /!"
  )
  expect(merge(parsed, "", "")).toBeNull()
  for (const t of ["{{ID", "{{}}", "{{{ID}}}", "{{ID}}}", "text"])
    expect(merge(parsed, t, "")?.error).toBe("syntax")
  expect(merge(parsed, "{{id}}", "")).toEqual({ error: "unknown", field: "id" })
  expect(merge(parsed, "t".repeat(4001), "")?.error).toBe("long")
  expect(
    merge(
      { ...parsed, rows: [["", "x".repeat(100000)]] },
      "{{ID}}".repeat(25),
      ""
    )?.error
  ).toBe("big")
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const edit = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
test("inserts a column over selected text and downloads all records", async () => {
  render(<Tool lang="en" messages={m} />)
  click(m.example)
  edit(m.template, "ID: ???")
  const editor = screen.getByLabelText(m.template) as HTMLTextAreaElement
  editor.setSelectionRange(4, 7)
  click("Order")
  expect(editor.value).toBe("ID: {{Order}}")
  edit(m.between, "line")
  click(m.download)
  const [blob, name] = vi.mocked(downloadBlob).mock.calls.at(-1)!
  expect(name).toBe("records.txt")
  expect(await blob.text()).toBe("ID: 0042\nID: 0075")
  edit(m.template, "{{$&}}")
  expect(screen.getByRole("alert").textContent).toContain("$&")
  expect(
    screen.getByRole("button", { name: m.download }).hasAttribute("disabled")
  ).toBe(true)
  click(m.clear)
  edit(m.input, "a;b\n1")
  edit(m.separator, ";")
  expect(screen.getByRole("alert").textContent).toContain("Record 2")
  edit(m.input, "a;a\n1;2")
  expect(screen.getByText(m.headers)).toBeTruthy()
})
test("reads tabular files, bounds preview and recovers from failed imports", async () => {
  const { container } = render(<Tool lang="en" messages={m} />)
  const pick = (file: File) =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [file] },
    })
  edit(m.template, "{{A}}")
  pick(new File(["A\tB\n" + "123456789\t1\n".repeat(2000)], "data.tsv"))
  await screen.findByText(m.preview, { exact: false })
  pick(new File([new Uint8Array([255])], "data.csv"))
  await screen.findByText(m.fileError)
  click(m.close)
  expect(screen.getByText(m.preview, { exact: false })).toBeTruthy()
  pick(new File([new Uint8Array(limit + 1)], "large.csv"))
  expect(screen.getByText(m.large)).toBeTruthy()
  pick(new File(["A\n001"], "test.csv"))
  await screen.findByDisplayValue("001")
})
test("keeps emoji intact across the preview cutoff and full export", async () => {
  render(<Tool lang="en" messages={m} />)
  const prefix = "x".repeat(16383)
  edit(m.input, "a\n" + prefix + "😀")
  edit(m.template, "{{a}}")
  expect((screen.getByLabelText(m.output) as HTMLTextAreaElement).value).toBe(
    prefix
  )
  click(m.download)
  const [blob] = vi.mocked(downloadBlob).mock.calls.at(-1)!
  expect(await blob.text()).toBe(prefix + "😀")
})
test("budgets repeated columns, literals and separators before expansion", () => {
  const table = {
    names: ["a"],
    rows: Array.from({ length: 49999 }, () => ["x"]),
    delimiter: ",",
  }
  expect(merge(table, "{{a}}".repeat(800), "")?.error).toBe("big")
  expect(merge(table, "{{a}}" + "!".repeat(40), "\n\n")?.error).toBe("big")
})
