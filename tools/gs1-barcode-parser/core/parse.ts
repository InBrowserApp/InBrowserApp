import { GS1encoder } from "gs1encoder"

export type Field = { ai: string; title: string; value: string }

export async function parseGs1(source: string): Promise<Field[] | null> {
  // Trim surrounding paste whitespace before passing the data to the engine.
  const input = source.trim()
  const encoder = await GS1encoder.create()
  try {
    // Warehouse checks may start with a standalone lot or date.
    encoder.setValidationEnabled(GS1encoder.validation.RequisiteAIs, false)
    if (input.startsWith("(")) {
      // Printed labels and copied fields may include spacing at AI boundaries.
      encoder.aiDataStr = input
        .split(/(?<!\\)(\(\d{2,4}\))/g)
        .map((part) => part.trim())
        .join("")
    } else if (/^https?:\/\//i.test(input)) {
      encoder.dataStr = input.replace(/^https?/i, (scheme) =>
        scheme.toLowerCase()
      )
    } else {
      const scan = input.replaceAll("{GS}", "\u001d")
      if (scan.startsWith("]")) {
        encoder.scanData = scan
      } else {
        const element = scan.replaceAll("\u001d", "^")
        encoder.dataStr = element.startsWith("^") ? element : `^${element}`
      }
    }

    encoder.includeDataTitlesInHRI = true
    // The syntax engine emits each field as "DATA TITLE (AI) VALUE".
    const fields = encoder.hri.map((line) => {
      const match = /^(.*?)\((\d{2,4})\) (.*)$/s.exec(line)!
      return { title: match[1]!.trim(), ai: match[2]!, value: match[3]! }
    })
    return fields.length ? fields : null
  } catch {
    return null
  } finally {
    encoder.free()
  }
}
