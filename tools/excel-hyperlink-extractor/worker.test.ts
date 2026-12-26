import { strToU8, zipSync } from "fflate"
import { test, expect, vi, afterEach } from "vitest"
import { extract } from "./read"

function book(cells: string, links = "", extra: Record<string, string> = {}) {
  const files = {
    "[Content_Types].xml": "<Types/>",
    "xl/workbook.xml":
      '<workbook xmlns:r="urn:r"><sheets><sheet name="A &amp; B" state="hidden" r:id="s"/></sheets></workbook>',
    "xl/_rels/workbook.xml.rels":
      '<Relationships><Relationship Type="urn:r/worksheet" Id="s" Target="/xl/worksheets/sheet1.xml"/></Relationships>',
    "xl/worksheets/sheet1.xml":
      '<worksheet xmlns:r="urn:r"><sheetData>' +
      cells +
      "</sheetData><hyperlinks>" +
      links +
      "</hyperlinks></worksheet>",
    "xl/worksheets/_rels/sheet1.xml.rels":
      '<Relationships><Relationship Type="urn:r/hyperlink" Id="u" Target="https://example.org/?x=1&amp;y=2"/></Relationships>',
    ...extra,
  }
  const data = zipSync(
    Object.fromEntries(Object.entries(files).map(([k, v]) => [k, strToU8(v)]))
  )
  return new File([new Uint8Array(data)], "book.xlsx")
}
test("keeps linked ranges compact and reads hidden sheets, rich text and internal addresses", async () => {
  const rows = await extract(
    book(
      '<c r="A1" t="s"><v>0</v></c><c r="B1" t="inlineStr"><is><t>Go</t><rPh><t>reading</t></rPh></is></c>',
      '<hyperlink ref="A1:A1048576" r:id="u" location="section"/><hyperlink ref="B1" location="Price_x005F_x0041_!A1"/><hyperlink ref="C1" display="File" r:id="u"/>',
      {
        "xl/sharedStrings.xml":
          "<sst><si><r><t>Doc</t></r><r><t>s &amp; FAQ</t></r><rPh><t>phonetic</t></rPh></si></sst>",
      }
    )
  )
  expect(rows).toEqual([
    {
      sheet: "A & B",
      address: "A1:A1048576",
      target: "https://example.org/?x=1&y=2#section",
      label: "Docs & FAQ",
    },
    { sheet: "A & B", address: "B1", target: "#Price_x0041_!A1", label: "Go" },
    {
      sheet: "A & B",
      address: "C1",
      target: "https://example.org/?x=1&y=2",
      label: "File",
    },
  ])
})
test("reads literal formulas without evaluating dynamic URLs or treating text as a link", async () => {
  const rows = await extract(
    book(
      '<c r="B1"><f>HYPERLINK("mailto:a@example.org","A ""name""")</f></c><c r="C1"><f>HYPERLINK("https://"&amp;D1,"Dynamic")</f></c><c r="D1"><v>https://example.org</v></c><c r="D2"><f>hyperlink("#Sheet1!B1")</f></c>'
    )
  )
  expect(rows.map((x) => [x.target, x.label])).toEqual([
    ["mailto:a@example.org", 'A "name"'],
    ["#Sheet1!B1", "#Sheet1!B1"],
  ])
})
afterEach(() => vi.unstubAllGlobals())
test("runs in a worker and reports invalid or oversized files without leaking content", async () => {
  const worker = {
    postMessage: vi.fn(),
    onmessage: undefined as
      | undefined
      | ((event: { data: File }) => Promise<void>),
  }
  vi.stubGlobal("self", worker)
  await import("./worker")
  for (const data of [
    book(""),
    new File(["bad"], "bad.xlsx"),
    book("", "", { "xl/sharedStrings.xml": "<!DOCTYPE test><sst/>" }),
    { size: 33554433 } as File,
  ]) {
    await worker.onmessage!({ data })
  }
  expect(worker.postMessage.mock.calls).toEqual([
    [[]],
    ["failed"],
    ["failed"],
    ["limit"],
  ])
})

test("combines formula and inserted links in sheet order and reads cached labels", async () => {
  const file = book(
    '<c r="A1" t="inlineStr"><is><t>_x0041_</t></is></c><c r="B2" t="str"><f>HYPERLINK("https://example.org",A1)</f><v>Label</v></c>',
    '<hyperlink ref="A1" r:id="u"/>'
  )
  const rows = await extract(file)
  expect(rows.map((r) => [r.address, r.label])).toEqual([
    ["A1", "A"],
    ["B2", "Label"],
  ])
})

test("uses each saved label for shared literal targets and skips calculated targets", async () => {
  const data = book(
    `
 <c r="A1" t="str"><f t="shared" si="0" ref="A1:A1048576">HYPERLINK("https://example.org",Catalog!B1)</f><v>First</v></c>
 <c r="A2" t="str"><f t="shared" si="0"/><v>Second</v></c>
 <c r="C2" t="str"><f>HYPERLINK("docs","Open " &amp; B2)</f><v>Open notes</v></c>
 <c r="A3"><f>HYPERLINK("docs","Open") &amp; SUM(A1:A2)</f></c>
 <c r="A4"><f>HYPERLINK(A3,B2)</f></c>
 <c r="B5" t="str"><v>Header</v></c>`,
    '<hyperlink ref="$b$5:C6" r:id="u"/>'
  )
  expect(
    (await extract(data)).map((r) => [r.address, r.target, r.label])
  ).toEqual([
    ["A1", "https://example.org", "First"],
    ["A2", "https://example.org", "Second"],
    ["C2", "docs", "Open notes"],
    ["$b$5:C6", "https://example.org/?x=1&y=2", "Header"],
  ])
})

test("infers omitted cell references after row and column gaps", async () => {
  const rows = await extract(
    book(
      `<row r="7">
         <c><f>HYPERLINK("https://example.org","First")</f></c>
         <c r="D7"/><c t="inlineStr"><is><t>Fifth</t></is></c>
       </row>
       <row><c><f>HYPERLINK("#A7","Back")</f></c></row>`,
      '<hyperlink ref="E7" r:id="u"/>'
    )
  )
  expect(rows.map(({ address, label }) => [address, label])).toEqual([
    ["A7", "First"],
    ["E7", "Fifth"],
    ["A8", "Back"],
  ])
})
