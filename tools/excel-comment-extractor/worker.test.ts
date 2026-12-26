import { strToU8, zipSync } from "fflate"
import { test, expect, vi, afterEach } from "vitest"
import { extract } from "./read"

function book(
  notes: string,
  threads = "",
  persons = "",
  extra: Record<string, string> = {}
) {
  const parts = {
    "[Content_Types].xml": "<Types/>",
    "xl/workbook.xml":
      '<workbook xmlns:r="urn:r"><sheets><sheet name="A &amp; B" state="hidden" r:id="s"/></sheets></workbook>',
    "xl/_rels/workbook.xml.rels":
      '<Relationships><Relationship Type="urn/worksheet" Id="s" Target="/xl/sheets/a.xml"/><Relationship Type="urn/person" Id="p" Target="persons/person.xml"/></Relationships>',
    "xl/sheets/a.xml": "<worksheet/>",
    "xl/sheets/_rels/a.xml.rels":
      '<Relationships><Relationship Type="urn/comments" Id="n" Target="../notes.xml"/><Relationship Type="urn/threadedComment" Id="c" Target="../thread.xml"/></Relationships>',
    "xl/notes.xml":
      "<comments><authors><author>R&amp;D</author></authors><commentList>" +
      notes +
      "</commentList></comments>",
    "xl/thread.xml": "<ThreadedComments>" + threads + "</ThreadedComments>",
    "xl/persons/person.xml": "<personList>" + persons + "</personList>",
    ...extra,
  }
  const bytes = zipSync(
    Object.fromEntries(Object.entries(parts).map(([k, v]) => [k, strToU8(v)]))
  )
  return new File([Uint8Array.from(bytes)], "review.xlsm")
}

test("keeps hidden sheet notes and individual messages without Excel compatibility duplicates", async () => {
  const file = book(
    '<comment ref="B7" authorId="0"><text><t>Fallback</t></text></comment><comment ref="C4" authorId="0"><text><r><t>Plan </t></r><rPh><t>phonetic</t></rPh><r><t>_x0041_</t></r></text></comment>',
    '<threadedComment ref="$b$7" personId="ABC" id="1"><text>Price?</text></threadedComment><threadedComment ref="B7" parentId="1"><text><![CDATA[<100]]></text></threadedComment>',
    '<person id="abc" displayName="Ada"/>'
  )
  expect(await extract(file)).toEqual([
    {
      sheet: "A & B",
      address: "C4",
      author: "R&D",
      kind: "note",
      text: "Plan A",
    },
    {
      sheet: "A & B",
      address: "B7",
      author: "Ada",
      kind: "comment",
      text: "Price?",
    },
    { sheet: "A & B", address: "B7", author: "", kind: "reply", text: "<100" },
  ])
})
test("skips pictures and preserves line breaks and authorless notes", async () => {
  const file = book(
    '<comment ref="A1"><text/></comment><comment ref="A2"><text><t>Line 1&#10;Line 2</t></text></comment>'
  )
  expect(await extract(file)).toEqual([
    {
      sheet: "A & B",
      address: "A2",
      author: "",
      kind: "note",
      text: "Line 1\nLine 2",
    },
  ])
})
test("rejects missing worksheets, invalid addresses and DTDs", async () => {
  await expect(
    extract(
      book("", "", "", {
        "xl/_rels/workbook.xml.rels":
          '<Relationships><Relationship Type="urn/worksheet" Id="s" Target="missing.xml"/></Relationships>',
      })
    )
  ).rejects.toThrow("missing")
  await expect(extract(book('<comment ref="XFE2"/>'))).rejects.toThrow(
    "invalidRange"
  )
  await expect(
    extract(book("", "", "", { "xl/notes.xml": "<!DOCTYPE test><comments/>" }))
  ).rejects.toThrow("doctype")
})
afterEach(() => vi.unstubAllGlobals())
test("distinguishes oversized and invalid workbooks from empty results", async () => {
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
    new File(["broken"], "invalid.xlsx"),
    { size: 33554433 } as File,
  ])
    await worker.onmessage!({ data })
  expect(worker.postMessage.mock.calls).toEqual([[[]], ["failed"], ["limit"]])
})

test("decodes Excel escapes inside a rich text run without combining neighboring runs into an escape", async () => {
  const rows = await extract(
    book(
      '<comment ref="B1"><text><r><t>_x00</t></r><r><t>41_</t></r><r><t>_x0042_</t></r></text></comment>'
    )
  )
  expect(rows[0]?.text).toBe("_x0041_B")
})

test("does not hide a written note when the conversation is empty", async () => {
  const file = book(
    '<comment ref="C4"><text><t>Keep</t></text></comment>',
    '<threadedComment ref="C4"><text> </text></threadedComment>'
  )
  expect(await extract(file)).toMatchObject([
    { address: "C4", kind: "note", text: "Keep" },
  ])
})
