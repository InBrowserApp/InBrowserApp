import { expect, it } from "vitest"
import { strFromU8, unzipSync } from "fflate"
import { convert } from "./convert"
import { inspect, maxBytes } from "./text"

async function read(text: string, mono = false, letter = false) {
  const file = await convert({ text, mono, letter })
  const zip = unzipSync(new Uint8Array(await file.arrayBuffer()))
  return {
    document: strFromU8(zip["word/document.xml"]!),
    styles: strFromU8(zip["word/styles.xml"]!),
  }
}

it("keeps markup literal, including Word field names, tabs and blank paragraphs", async () => {
  const { document, styles } = await read(
    "  # Hello 👋  \r\n\r\n**x**\t\t<&>\rCURRENT\tTOTAL_PAGES\n"
  )
  expect(document).toContain('xml:space="preserve">  # Hello 👋  </w:t>')
  expect(document).toContain("**x**")
  expect(document).toContain("&lt;&amp;&gt;")
  expect(document.match(/<w:p[ />]/g)).toHaveLength(5)
  expect(document.match(/<w:tab\/>/g)).toHaveLength(3)
  expect(document).toContain(">CURRENT</w:t>")
  expect(document).toContain(">TOTAL_PAGES</w:t>")
  expect(document).not.toContain("w:fldChar")
  expect(document).toContain('w:w="11906" w:h="16838"')
  expect(styles).toContain('w:ascii="Arial"')
})

it("sets paper and font and detects paragraph direction independently", async () => {
  const { document, styles } = await read(
    "#1 مرحبا\nשלום\n你好\nEnglish",
    true,
    true
  )
  expect(document.match(/<w:bidi\/>/g)).toHaveLength(2)
  expect(document).toContain('w:w="12240" w:h="15840"')
  expect(styles).toContain('w:ascii="Courier New"')
})

it("honors direction marks before the first letter", async () => {
  const { document } = await read("\u200fHello\n\u200eمرحبا\n\u061cHello")
  const paragraphs = document.split("</w:p>").slice(0, 3)
  expect(paragraphs.map((p) => p.includes("<w:bidi/>"))).toEqual([
    true,
    false,
    true,
  ])
})

it("applies XML, byte, line and tab limits before document assembly", () => {
  expect(inspect("👋\t\r\n")).toBeNull()
  for (const text of ["\u0000", "\u000c", "\ud800", "\uffff"])
    expect(inspect(text)).toBe("readError")
  expect(inspect("a".repeat(maxBytes))).toBeNull()
  expect(inspect("\t".repeat(50000) + "\r\n".repeat(19999))).toBeNull()
  for (const text of [
    "a".repeat(maxBytes + 1),
    "中".repeat(700000),
    "\r".repeat(20000),
    "\t".repeat(50001),
  ])
    expect(inspect(text)).toBe("limit")
})

it("keeps the default numbering placeholder as ordinary text", async () => {
  const source = "a & <b> {default-bullet-numbering-0} b"
  const { document } = await read(source)
  const xml = new DOMParser().parseFromString(document, "application/xml")
  expect(xml.documentElement.textContent).toBe(source)
})
