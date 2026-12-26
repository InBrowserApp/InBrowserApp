import { Document, Packer, Paragraph, Tab, TextRun } from "docx"

export type Options = { text: string; mono: boolean; letter: boolean }

function paragraph(line: string) {
  const first = line.match(/\p{L}/u)?.[0]
  const rtl = first && /[\p{Script=Arabic}\p{Script=Hebrew}]/u.test(first)
  const children: TextRun[] = []
  for (const [i, text] of line.split("\t").entries()) {
    if (i) children.push(new TextRun({ children: [new Tab()] }))
    // The children overload interprets literal strings such as CURRENT as fields.
    if (text) children.push(new TextRun({ text }))
  }
  return new Paragraph({ children, bidirectional: rtl || undefined })
}

export function convert({ text, mono, letter }: Options) {
  const size = letter
    ? { width: 12240, height: 15840 }
    : { width: 11906, height: 16838 }
  return Packer.toBlob(
    new Document({
      styles: {
        default: {
          document: {
            run: {
              font: mono ? "Courier New" : "Arial",
              size: 22,
              sizeComplexScript: 22,
            },
            paragraph: { spacing: { before: 0, after: 0 } },
          },
        },
      },
      sections: [
        {
          properties: { page: { size } },
          children: text.split(/\r\n?|\n/).map(paragraph),
        },
      ],
    })
  )
}
