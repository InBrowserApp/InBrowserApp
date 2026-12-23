import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { read, validName, convert, limit } from "./core/xml"
import Tool from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)
test("reads quoted records and distinguishes quoted empty values from blank lines", () => {
  for (const delimiter of [";", "\t"]) {
    const input = "1,23" + delimiter + "3,44"
    expect(read(input, "")?.error).toBe("ambiguous")
    expect(read(input, delimiter)?.records).toEqual([["1,23", "3,44"]])
  }
  expect(read("", "")).toBeNull()
  expect(read("\n\n", "")).toBeNull()
  expect(read('sku\n\n""\n001\n', ",")?.records).toEqual([
    ["sku"],
    [""],
    ["001"],
  ])
  expect(read('\uFEFFsep=;\r\na;b\r\n"1;2";"3\r\n4"', "")?.records).toEqual([
    ["a", "b"],
    ["1;2", "3\r\n4"],
  ])
  expect(read("a;b,c\n1;2,3", "")).toEqual({ error: "ambiguous" })
  expect(read("a;b,c\n1;2,3", ";")?.columns).toBe(2)
  expect(read("a;b,c\n1;2", "")?.columns).toBe(2)
  expect(read('a,b\n"1,2', "")).toEqual({ error: "invalid" })
  expect(read("a,b\nx", "")).toEqual({ error: "uneven", row: 2 })
  for (const text of [
    "中".repeat(limit / 2),
    " ".repeat(limit + 1),
    ",".repeat(100),
    "1\n".repeat(50001),
  ])
    expect(read(text, ",")?.error).toBe("large")
  for (const text of ["\u0001", "\udc00", "\ufffe"])
    expect(read(text, "")?.error).toBe("characters")
})
test("escapes markup, attributes and whitespace without changing identifiers", () => {
  expect(validName("租金_2")).toBe(true)
  for (const name of ["xmlData", "1a", "a:b", "µ", "a".repeat(65)])
    expect(validName(name)).toBe(false)
  const result = convert(
    [
      ["a", "a", 'x"\t\n&', ""],
      ["001", "<x>&\r", "]]>", ""],
    ],
    true,
    "r",
    "i"
  )
  expect(result?.fallback).toBe(true)
  expect(result?.text).toContain(
    '    <field name="a">001</field>\n    <field name="a">&lt;x&gt;&amp;&#13;</field>\n    <field name="x&quot;&#9;&#10;&amp;">]]&gt;</field>\n    <field name=""></field>'
  )
  expect(convert([["007"]], false, "list", "item")?.text).toContain(
    "<column1>007</column1>"
  )
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const edit = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
test("downloads the configured XML and suppresses stale results on errors", async () => {
  render(<Tool messages={m} lang="en" />)
  click(m.example)
  edit(m.row, "product")
  edit(m.root, "catalog")
  click(m.download)
  const [blob, filename] = vi.mocked(downloadBlob).mock.calls.at(-1)!
  expect(filename).toBe("records.xml")
  expect(await blob.text()).toContain(
    "<catalog>\n  <product>\n    <sku>001</sku>\n    <title>Tea &amp; coffee, 2 kg</title>"
  )
  edit(m.root, "a b")
  expect(screen.getByText(m.name)).toBeTruthy()
  expect(
    screen.getByRole("button", { name: m.download }).hasAttribute("disabled")
  ).toBe(true)
  click(m.clear)
  edit(m.input, "a;b")
  expect(screen.getByText(m.onlyHeader)).toBeTruthy()
  fireEvent.click(screen.getByRole("checkbox"))
  fireEvent.change(screen.getByRole("combobox"), { target: { value: ";" } })
  expect(
    (screen.getByLabelText(m.output) as HTMLTextAreaElement).value
  ).toContain("<column2>b</column2>")
  edit(m.input, "x;y\nx")
  expect(screen.getByRole("alert").textContent).toContain("Record 2")
  edit(m.input, "\u0000")
  expect(screen.getByText(m.characters)).toBeTruthy()
})
test("handles UTF-8, bounds repeated headers and limits the visible preview", async () => {
  const { container } = render(<Tool messages={m} lang="en" />)
  function pick(file: File) {
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [file] },
    })
  }
  pick(new File(["a\ta\n" + "x\ty\n".repeat(500)], "test.tsv"))
  await screen.findByText(m.fallback)
  expect(screen.getByText(m.preview)).toBeTruthy()
  pick(new File(["x\n1"], "test.csv"))
  await screen.findByText("Rows: 1 · Columns: 1")
  pick(new File([new Uint8Array([255])], "test.csv"))
  await screen.findByText(m.fileError)
  expect(screen.getByLabelText(m.input).getAttribute("aria-invalid")).toBe(
    "false"
  )
  click(m.close)
  expect(
    (screen.getByLabelText(m.output) as HTMLTextAreaElement).value
  ).toContain("<x>1</x>")
  pick(new File([new Uint8Array(limit + 1)], "test.csv"))
  expect(screen.getByText(m.large)).toBeTruthy()
  edit(m.input, "x".repeat(5000) + "\n" + "a\n".repeat(500))
  expect(screen.getByText(m.big)).toBeTruthy()
})
