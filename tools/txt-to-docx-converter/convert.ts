import { Document, Packer, Paragraph, Tab, TextRun } from "docx"

export type Options = { text: string; mono: boolean; letter: boolean }

function paragraph(line: string) {
  // A leading LRM, RLM or Arabic Letter Mark sets direction before any letters.
  const first = line.match(/[\p{L}\u200e\u200f\u061c]/u)?.[0]
  const rtl =
    first && /[\p{Script=Arabic}\p{Script=Hebrew}\u200f\u061c]/u.test(first)
  const children: TextRun[] = []
  // Split docx's reserved numbering placeholder across runs to keep it literal.
  for (const part of line.split(/(\t|\{(?=default-bullet-numbering-0\}))/)) {
    // A string in children, e.g. CURRENT, can become a field. Use text instead.
    if (part)
      children.push(
        new TextRun(part === "\t" ? { children: [new Tab()] } : { text: part })
      )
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
