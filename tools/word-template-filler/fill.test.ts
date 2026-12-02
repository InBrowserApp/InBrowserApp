import {
  Document,
  Footer,
  Header,
  ImageRun,
  Packer,
  Paragraph,
  Table,
  TableCell,
  TableRow,
  TextRun,
} from "docx"
import { strFromU8, unzipSync } from "fflate"
import { expect, it, vi } from "vitest"
import { readCsv } from "./csv"
import { fillBatch } from "./fill"

const csv = (text: string) => new File([text], "data.csv")
const word = async (doc: Document) =>
  new File([new Uint8Array(await Packer.toBuffer(doc))], "template.docx")
const plain = (text: string) =>
  word(
    new Document({
      sections: [{ children: [new Paragraph(text)] }],
    })
  )

it("fills repeated fields, including split runs, tables, headers and footers", async () => {
  const source = await word(
    new Document({
      sections: [
        {
          headers: {
            default: new Header({ children: [new Paragraph("For {{Name}}")] }),
          },
          footers: {
            default: new Footer({
              children: [new Paragraph("Office {{City}}")],
            }),
          },
          children: [
            new Paragraph({
              children: [
                new TextRun({ text: "{{Na", bold: true }),
                new TextRun({ text: "me}}", bold: true }),
                new TextRun(" {{Name}} ({{ID}})"),
              ],
            }),
            new Table({
              rows: [
                new TableRow({
                  children: [
                    new TableCell({ children: [new Paragraph("{{ City }}")] }),
                  ],
                }),
              ],
            }),
          ],
        },
      ],
    })
  )
  const report = vi.fn()
  const result = await fillBatch(
    source,
    csv(
      'Name,ID,City\nFrançois {{ID}},00123,"Basel, CH"\nMina,00420,"First line\nSecond line"\n'
    ),
    report
  )
  expect(result.kind).toBe("ready")
  if (result.kind !== "ready") return
  const archive = unzipSync(new Uint8Array(await result.archive.arrayBuffer()))
  expect(Object.keys(archive)).toEqual([
    "document-001.docx",
    "document-002.docx",
  ])
  expect(report.mock.calls).toEqual([
    [1, 2],
    [2, 2],
  ])
  const first = unzipSync(archive["document-001.docx"]!)
  const firstBody = strFromU8(first["word/document.xml"]!)
  expect(firstBody.match(/François {{ID}}/g)).toHaveLength(2)
  expect(firstBody).toContain("w:b/")
  expect(firstBody).toContain("00123")
  expect(firstBody).toContain("Basel, CH")
  expect(strFromU8(first["word/header1.xml"]!)).toContain("François {{ID}}")
  expect(strFromU8(first["word/footer1.xml"]!)).toContain("Basel, CH")

  const second = unzipSync(archive["document-002.docx"]!)
  const secondBody = strFromU8(second["word/document.xml"]!)
  expect(secondBody).toContain("Mina")
  expect(secondBody).toContain("00420")
  expect(secondBody).toContain("First line")
  expect(secondBody).toContain("<w:br")
  expect(secondBody).toContain("Second line")
})

it("reports missing fields without generating a partial batch", async () => {
  const report = vi.fn()
  await expect(
    fillBatch(await plain("{{Name}} {{City}}"), csv("Name\nAlex"), report)
  ).resolves.toEqual({ kind: "missingFields", fields: ["City"] })
  expect(report).not.toHaveBeenCalled()
})

it("fills document text and carries reviewer comments through byte for byte", async () => {
  const template = await word(
    new Document({
      comments: {
        children: [
          {
            id: 1,
            author: "Reviewer",
            children: [
              new Paragraph("Check {{Unrelated}} before approving {{Name}}."),
            ],
          },
        ],
      },
      sections: [{ children: [new Paragraph("For {{Name}}")] }],
    })
  )
  const original = unzipSync(new Uint8Array(await template.arrayBuffer()))
  const result = await fillBatch(template, csv("Name\nAlex"), vi.fn())
  expect(result.kind).toBe("ready")
  if (result.kind !== "ready") return
  const batch = unzipSync(new Uint8Array(await result.archive.arrayBuffer()))
  const filled = unzipSync(batch["document-001.docx"]!)
  expect(strFromU8(filled["word/document.xml"]!)).toContain("Alex")
  expect(filled["word/comments.xml"]).toEqual(original["word/comments.xml"])
  expect(strFromU8(filled["word/comments.xml"]!)).toContain("{{Unrelated}}")
  expect(strFromU8(filled["word/comments.xml"]!)).toContain("{{Name}}")
})

it("distinguishes invalid template and CSV and a template without placeholders", async () => {
  const data = csv("Name\nAlex")
  const report = vi.fn()
  await expect(
    fillBatch(new File(["bad"], "invalid.docx"), data, report)
  ).resolves.toEqual({ kind: "invalidTemplate" })
  await expect(
    fillBatch(await plain("A regular document"), data, report)
  ).resolves.toEqual({ kind: "noPlaceholders" })
  await expect(
    fillBatch(await plain("{{Name}}"), csv("Name,Name\nAlex,Other"), report)
  ).resolves.toEqual({ kind: "invalidCsv" })
  expect(report).not.toHaveBeenCalled()
})

it("leaves image placeholder templates for editing instead of returning an incomplete batch", async () => {
  const png =
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aDZsAAAAASUVORK5CYII="
  const source = await word(
    new Document({
      sections: [
        {
          children: [
            new Paragraph({
              children: [
                new ImageRun({
                  type: "png",
                  data: Buffer.from(png, "base64"),
                  transformation: { width: 1, height: 1 },
                  altText: {
                    name: "Test image",
                    title: "{{Name}}",
                    description: "{{Name}}",
                  },
                }),
              ],
            }),
          ],
        },
      ],
    })
  )
  await expect(fillBatch(source, csv("Name\nAlex"), vi.fn())).resolves.toEqual({
    kind: "unsupportedPlaceholders",
  })
})

it("reads common Excel CSV dialects and preserves intentional blank cells", async () => {
  await expect(
    readCsv(csv('sep=;\r\nName;Reference\r\n"Mina; Jr";0002\r\nAlex;\r\n'))
  ).resolves.toEqual({
    columns: ["Name", "Reference"],
    rows: [
      ["Mina; Jr", "0002"],
      ["Alex", ""],
    ],
  })
  await expect(readCsv(csv('Name\n""\n'))).resolves.toEqual({
    columns: ["Name"],
    rows: [[""]],
  })

  await expect(
    readCsv(csv("Name;Amount\r\nMina;12,34\r\nOlivier;56,78\r\n"))
  ).resolves.toEqual({
    columns: ["Name", "Amount"],
    rows: [
      ["Mina", "12,34"],
      ["Olivier", "56,78"],
    ],
  })
})

it.each([
  "Name",
  "Name,City\nAlex",
  "Name,\nAlex,Paris",
  'Name\n"Unclosed',
  "Name\nBad\u0000text",
])("rejects invalid CSV data (%j)", async (text) => {
  await expect(readCsv(csv(text))).resolves.toBeNull()
})
