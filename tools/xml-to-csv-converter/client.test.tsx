import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { parse, flatten, convert, limit } from "./core/xml"
import Tool from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)
function rows(xml: string, path?: string) {
  const parsed = parse(xml)
  if (!parsed || "error" in parsed) throw Error()
  return flatten(parsed.groups.get(path ?? parsed.suggested)!)
}
test("suggests the shallowest repeating element and numbers repeated child paths", () => {
  const xml =
    '<a xmlns:p="urn:t">\n<b id="007"><p:c>one</p:c><p:c>two</p:c></b><b><p:c/><d><![CDATA[A,"B"\n]]>&amp;</d></b></a>'
  const result = convert(rows(xml), ",", true)!
  expect(result.names).toEqual(["b/@id", "b/p:c", "b/p:c[2]", "b/d"])
  expect(result.text).toBe(
    'b/@id,b/p:c,b/p:c[2],b/d\r\n007,one,two,\r\n,,,"A,""B""\n&"\r\n'
  )
  expect(convert(rows(xml, "/a/b/p:c"), "\t", true)?.rows).toEqual([
    ["one"],
    ["two"],
    [""],
  ])
})
test("keeps significant whitespace, prototype-like names and protects formulas", () => {
  const data = rows(
    "<x><__proto__> a </__proto__><z>-12.30</z><k> =1+2</k><constructor>@x</constructor></x>"
  )
  expect(convert(data, ";", true)?.rows).toEqual([
    [" a ", "-12.30", "' =1+2", "'@x"],
  ])
  expect(convert(data, ",", false)?.rows[0]?.[2]).toBe(" =1+2")
})
test("bounds parsing and flattening and rejects invalid XML or DTDs", () => {
  expect(parse(" ")).toBeNull()
  expect(rows('<?xml version="1.0"?>\n<r/>\n')?.records).toHaveLength(1)
  expect(parse("a".repeat(limit + 1))).toEqual({ error: "large" })
  expect(parse("文".repeat(limit / 2))).toEqual({ error: "large" })
  expect(parse("<a>\n</b>")).toMatchObject({ error: "invalid", line: 2 })
  expect(parse("<!DOCTYPE root><root/>")).toEqual({ error: "doctype" })
  for (const xml of [
    "<r>".repeat(33),
    "<" + "a".repeat(512) + "/>",
    "<r>" + "<b/>".repeat(20000),
    "<r>" + Array.from({ length: 512 }, (_, i) => "<b" + i + "/>").join(""),
  ])
    expect(parse(xml)).toEqual({ error: "complex" })
  expect(
    convert(rows("<r>" + "<a/>".repeat(101) + "</r>", "/r"), ",", true)
  ).toBeNull()
  expect(
    convert(
      rows(
        "<r>" +
          ("<a>" + "<x/>".repeat(10) + "</a>") +
          "<a/>".repeat(10000) +
          "</r>"
      ),
      ",",
      true
    )
  ).toBeNull()
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const input = (value: string) =>
  fireEvent.change(screen.getByRole("textbox"), { target: { value } })
test("selects records and exports a tab-delimited file", async () => {
  render(<Tool messages={m} lang="en" />)
  click(m.example)
  expect(screen.getByText("007")).toBeTruthy()
  const [row, separator] = screen.getAllByRole("combobox")
  fireEvent.change(row!, { target: { value: "/catalog/item/tag" } })
  fireEvent.change(separator!, { target: { value: "\t" } })
  click("Download TSV")
  const [blob, filename] = vi.mocked(downloadBlob).mock.calls.at(-1)!
  expect(filename).toBe("records.tsv")
  expect(
    new TextDecoder("utf-8", { ignoreBOM: true }).decode(
      await blob.arrayBuffer()
    )
  ).toBe("\uFEFFtag\r\ngreen\r\norganic\r\ndark\r\n")
  click(m.clear)
  expect(screen.queryByRole("table")).toBeNull()
  input("<x>bad")
  expect(screen.getByRole("alert").textContent).toContain("Invalid XML")
  input("<x>=" + "1</x>")
  fireEvent.click(screen.getByRole("checkbox"))
  expect(screen.getByText(m.risk)).toBeTruthy()
  input("<x>=2</x>")
  expect(screen.getByText("'=2")).toBeTruthy()
})
test("loads UTF-8 files, limits preview rows and catches read failures", async () => {
  const { container } = render(<Tool messages={m} lang="en" />)
  function pick(file: File) {
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [file] },
    })
  }
  pick(new File(["<r>" + "<a/>".repeat(11) + "</r>"], "test.xml"))
  await screen.findByText(m.first)
  click("Download CSV")
  expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "records.csv")
  pick(new File([new Uint8Array([255])], "bad.xml"))
  await screen.findByText(m.fileError)
  expect(screen.getByText(m.first)).toBeTruthy()
  pick(new File([new Uint8Array(limit + 1)], "big.xml"))
  await screen.findByText(m.large)
  expect(screen.getByText(m.first)).toBeTruthy()
  input("<r>" + "<a/>".repeat(101) + "</r>")
  fireEvent.change(screen.getAllByRole("combobox")[0]!, {
    target: { value: "/r" },
  })
  expect(screen.getByText(m.wide)).toBeTruthy()
  input("<!DOCTYPE r><r/>")
  expect(screen.getByText(m.doctype)).toBeTruthy()
})

test("preserves leaf whitespace, inherited xml:space and its default override", () => {
  const table = rows(
    '<r xml:space="preserve"><a id="1"><![CDATA[   ]]></a><a id="2"> <b>hi</b> </a><a id="3" xml:space="default"> <b>ok</b> </a></r>'
  )
  expect(convert(table, ",", true)?.rows).toEqual([
    ["1", "   ", "", ""],
    ["2", "  ", "hi", ""],
    ["3", "", "ok", "default"],
  ])
  expect(convert(rows('<r id="1"/>'), ",", true)?.names).toEqual(["r/@id"])
})
test("never merges the same path from different namespaces", () => {
  expect(parse('<r><a xmlns="urn:1"/><a xmlns="urn:2"/></r>')).toEqual({
    error: "namespace",
  })
  expect(
    parse('<r><a xmlns:f="urn:1" f:id="1"/><a xmlns:f="urn:2" f:id="2"/></r>')
  ).toEqual({ error: "namespace" })
})
