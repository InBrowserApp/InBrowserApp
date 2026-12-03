// @vitest-environment jsdom
import { expect, it } from "vitest"
import { openInvoice } from "./read"
import { exampleXml } from "./example"

it("reads UTF-8, and UTF-16 with both byte orders", async () => {
  const unicode = exampleXml.replace("Officina Carta", "Officina Caffè")
  const utf16 = (littleEndian: boolean) => {
    const data = new Uint8Array((unicode.length + 1) * 2)
    const view = new DataView(data.buffer)
    view.setUint16(0, 0xfeff, littleEndian)
    for (let index = 0; index < unicode.length; index++) {
      view.setUint16((index + 1) * 2, unicode.charCodeAt(index), littleEndian)
    }
    return data.buffer
  }
  for (const bytes of [
    unicode,
    utf16(true),
    utf16(false),
    unicode.replace(/^<\?xml[^?]+\?>/, ""),
  ]) {
    const invoice = await openInvoice(new File([bytes], "invoice.xml"))
    expect(invoice?.supplier.name).toBe("Officina Caffè S.r.l.")
  }
})
