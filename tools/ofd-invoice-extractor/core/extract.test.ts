import { strToU8, zipSync } from "fflate"
import { expect, test } from "vitest"
import { extractInvoiceDetails } from "./extract"

const namespace = 'xmlns="http://www.ofdspec.org/2016"'
const root = `<OFD ${namespace}><DocBody><DocRoot>Doc_0/Document.xml</DocRoot></DocBody></OFD>`
const attachmentDocument =
  "<Document><Attachments>Attachs/Attachments.xml</Attachments></Document>"
const invoicePart = "Doc_0/Attachs/original_invoice.xml"
const invoice = `<eInvoice xmlns:fp="http://www.edrm.org.cn/schema/e-invoice/2019">
  <fp:InvoiceNo> 00001234 </fp:InvoiceNo><fp:InvoiceCode>012345678901</fp:InvoiceCode>
  <fp:IssueDate>2025-01-10</fp:IssueDate>
  <fp:Buyer><fp:BuyerName>示例采购</fp:BuyerName></fp:Buyer>
  <fp:Seller><fp:SellerName>示例供应</fp:SellerName><fp:SellerTaxID>0000EXAMPLE</fp:SellerTaxID></fp:Seller>
  <fp:TaxExclusiveTotalAmount>-123.40</fp:TaxExclusiveTotalAmount>
  <fp:TaxTotalAmount>-12.34</fp:TaxTotalAmount>
  <fp:TaxInclusiveTotalAmount>-135.74</fp:TaxInclusiveTotalAmount>
  <fp:GoodsInfos><fp:GoodsInfo><fp:InvoiceNo>Other value</fp:InvoiceNo></fp:GoodsInfo></fp:GoodsInfos>
</eInvoice>`
const attachmentList =
  "<Attachments><Attachment><FileLoc>preview.xml</FileLoc></Attachment><Attachment><FileLoc>original_invoice.xml</FileLoc></Attachment></Attachments>"
const attachmentParts = {
  "Doc_0/Document.xml": attachmentDocument,
  "Doc_0/Attachs/Attachments.xml": attachmentList,
  [invoicePart]: invoice,
}
const tagPath = "Doc_0/Tags/CustomTag.xml"
const tagList =
  '<CustomTags><CustomTag TypeID="other"><FileLoc>unused.xml</FileLoc></CustomTag><CustomTag TypeID="root"><FileLoc>CustomTag.xml</FileLoc></CustomTag></CustomTags>'
const pages =
  '<Pages><Page ID="8" BaseLoc="Pages/irrelevant.xml"/><Page ID="9" BaseLoc="/Doc_0/Pages/content.xml"/><Page ID="10" BaseLoc="Pages/buyer.xml"/></Pages>'
const tagDocument = `<Document>${pages}<CustomTags>Tags/CustomTags.xml</CustomTags></Document>`
const ref = (id: number, page = 9) =>
  `<ObjectRef PageRef="${page}">${id}</ObjectRef>`
const object = (id: number, ...runs: string[]) =>
  `<TextObject ID="${id}">${runs.map((run) => `<TextCode>${run}</TextCode>`).join("")}</TextObject>`
const tagData = `<root>
  <InvoiceNo>${ref(2)}</InvoiceNo><IssueDate>${ref(3)}</IssueDate>
  <Buyer><BuyerName>${ref(2, 10)}</BuyerName><BuyerTaxID>${ref(4, 10)}</BuyerTaxID></Buyer>
  <Seller><SellerName>${ref(4)}</SellerName></Seller>
  <TaxExclusiveTotalAmount>${ref(5)}${ref(66)}</TaxExclusiveTotalAmount>
  <TaxTotalAmount>${ref(5)}${ref(6)}</TaxTotalAmount>
  <TaxInclusiveTotalAmount>${ref(5)}${ref(7)}</TaxInclusiveTotalAmount>
</root>`
const tagParts = {
  "Doc_0/Document.xml": tagDocument,
  "Doc_0/Tags/CustomTags.xml": tagList,
  [tagPath]: tagData,
  "Doc_0/Pages/content.xml": `<Page>${object(2, "0234567890", "0011223344")}${object(3, "2025年1月10日")}${object(4, "示例销售")}${object(5, "¥")}${object(6, "-12.30")}${object(7, "-135.70")}</Page>`,
  "Doc_0/Pages/buyer.xml": `<Page>${object(2, "示例购买")}${object(4, "0000SAMPLE")}</Page>`,
}

function ofd(parts: Record<string, string | Uint8Array> = {}) {
  const entries = Object.fromEntries(
    Object.entries({ "OFD.xml": root, "Doc_0/": "", ...parts }).map(
      ([name, value]) => [
        name,
        typeof value === "string" ? strToU8(value) : value,
      ]
    )
  )
  return new File([zipSync(entries)], "sample.OFD")
}

test("reads embedded XML, preserving amounts and leading zeros without extracting unrelated line items", async () => {
  await expect(extractInvoiceDetails(ofd(attachmentParts))).resolves.toEqual({
    invoiceNumber: "00001234",
    invoiceCode: "012345678901",
    issueDate: "2025-01-10",
    buyerName: "示例采购",
    sellerName: "示例供应",
    sellerTaxId: "0000EXAMPLE",
    netAmount: "-123.40",
    taxAmount: "-12.34",
    totalAmount: "-135.74",
  })
})

test("reads only complete tagged values and scopes text IDs to their referenced page", async () => {
  await expect(extractInvoiceDetails(ofd(tagParts))).resolves.toEqual({
    invoiceNumber: "02345678900011223344",
    issueDate: "2025年1月10日",
    buyerName: "示例购买",
    buyerTaxId: "0000SAMPLE",
    sellerName: "示例销售",
    taxAmount: "¥-12.30",
    totalAmount: "¥-135.70",
  })
})

test.each([
  "<unrelated/>",
  "<eInvoice><InvoiceNo>00001234</InvoiceNo></eInvoice>",
])(
  "tries structured tags if the listed attachment does not supply the needed invoice fields: %s",
  async (attachment) => {
    const parts = {
      ...attachmentParts,
      ...tagParts,
      [invoicePart]: attachment,
      "Doc_0/Document.xml": tagDocument.replace(
        "</Document>",
        "<Attachments>Attachs/Attachments.xml</Attachments></Document>"
      ),
    }
    await expect(extractInvoiceDetails(ofd(parts))).resolves.toMatchObject({
      invoiceNumber: "02345678900011223344",
    })
  }
)

test.each([true, false])(
  "reads a BOM-marked UTF-16 invoice (little endian %s)",
  async (littleEndian) => {
    const bytes = new Uint8Array(invoice.length * 2 + 2)
    const view = new DataView(bytes.buffer)
    view.setUint16(0, 0xfeff, littleEndian)
    for (let index = 0; index < invoice.length; index++)
      view.setUint16(index * 2 + 2, invoice.charCodeAt(index), littleEndian)
    await expect(
      extractInvoiceDetails(ofd({ ...attachmentParts, [invoicePart]: bytes }))
    ).resolves.toMatchObject({
      buyerName: "示例采购",
    })
  }
)

const unsupportedParts: Record<string, string>[] = [
  { "Doc_0/Document.xml": "<Document/>" },
  { "OFD.xml": "<OFD/>" },
  {
    ...attachmentParts,
    [invoicePart]: invoice.replace(
      "<fp:IssueDate>2025-01-10</fp:IssueDate>",
      ""
    ),
  },
  {
    ...attachmentParts,
    [invoicePart]: invoice.replace(
      "<fp:TaxInclusiveTotalAmount>-135.74</fp:TaxInclusiveTotalAmount>",
      ""
    ),
  },
  { ...tagParts, [tagPath]: "<other/>" },
  {
    ...tagParts,
    "Doc_0/Tags/CustomTags.xml":
      '<CustomTags><CustomTag TypeID="other"/></CustomTags>',
  },
]
test.each(unsupportedParts)(
  "reports unsupported OFD without complete structured invoice data",
  async (parts) => {
    await expect(extractInvoiceDetails(ofd(parts))).rejects.toThrow(
      "unsupported"
    )
  }
)

const invalidParts: Record<string, string>[] = [
  { "OFD.xml": "<notofD/>" },
  { "OFD.xml": "<OFD><DocBody/></OFD>" },
  {
    "OFD.xml":
      "<OFD><DocBody><DocRoot>https://example.org/doc.xml</DocRoot></DocBody></OFD>",
  },
  {
    "OFD.xml":
      "<OFD><DocBody><DocRoot>Document.xml?other</DocRoot></DocBody></OFD>",
  },
  {
    "OFD.xml":
      "<OFD><DocBody><DocRoot>Document.xml#other</DocRoot></DocBody></OFD>",
  },
  {
    "OFD.xml":
      "<OFD><DocBody><DocRoot>Doc_0\\Document.xml</DocRoot></DocBody></OFD>",
  },
  { "OFD.xml": "<parsererror/>" },
  { "OFD.xml": "<OFD><DocBody><DocRoot>missing.xml</DocRoot></DocBody></OFD>" },
  { "OFD.xml": "<!DOCTYPE OFD><OFD/>" },
  { "Doc_0/Document.xml": "<Other/>" },
  {
    ...tagParts,
    "Doc_0/Document.xml": tagDocument.replace(
      ' BaseLoc="/Doc_0/Pages/content.xml"',
      ""
    ),
  },
]
test.each(invalidParts)(
  "reports malformed or nonlocal OFD parts as an invalid file",
  async (parts) => {
    await expect(extractInvoiceDetails(ofd(parts))).rejects.toThrow("invalid")
  }
)

test("rejects mislabeled bytes and an oversized XML part", async () => {
  await expect(
    extractInvoiceDetails(new File(["not a zip"], "invalid.ofd"))
  ).rejects.toThrow("invalid")
  await expect(
    extractInvoiceDetails(ofd({ "OFD.xml": " ".repeat(16 * 1024 * 1024 + 1) }))
  ).rejects.toThrow("invalid")
})

test("uses the logical invoice attachment name when its filename differs", async () => {
  await expect(
    extractInvoiceDetails(
      ofd({
        ...attachmentParts,
        "Doc_0/Attachs/Attachments.xml":
          '<Attachments><Attachment Name="original_invoice" Format="XML"><FileLoc>different.xml</FileLoc></Attachment></Attachments>',
        "Doc_0/Attachs/different.xml": invoice,
      })
    )
  ).resolves.toMatchObject({ totalAmount: "-135.74" })
})

test("reads canonical invoice fields alongside a same-name foreign field", async () => {
  const shadow = invoice.replace(
    "<fp:TaxInclusiveTotalAmount>",
    '<other:TaxInclusiveTotalAmount xmlns:other="urn:foreign">999.00</other:TaxInclusiveTotalAmount><fp:TaxInclusiveTotalAmount>'
  )
  await expect(
    extractInvoiceDetails(ofd({ ...attachmentParts, [invoicePart]: shadow }))
  ).resolves.toMatchObject({
    totalAmount: "-135.74",
  })
})

const ambiguousParts: Record<string, string>[] = [
  {
    ...attachmentParts,
    [invoicePart]: invoice.replace(
      "<fp:TaxInclusiveTotalAmount>",
      "<fp:TaxInclusiveTotalAmount>999.00</fp:TaxInclusiveTotalAmount><fp:TaxInclusiveTotalAmount>"
    ),
  },
  {
    ...attachmentParts,
    "Doc_0/Attachs/Attachments.xml": attachmentList.replace(
      "</Attachments>",
      "<Attachment><FileLoc>original_invoice.xml</FileLoc></Attachment></Attachments>"
    ),
  },
  {
    ...tagParts,
    "Doc_0/Tags/CustomTags.xml": tagList.replace(
      "</CustomTags>",
      '<CustomTag TypeID="root"><FileLoc>unused.xml</FileLoc></CustomTag></CustomTags>'
    ),
  },
  {
    ...tagParts,
    "Doc_0/Document.xml": tagDocument.replace(
      "</Pages>",
      '<Page ID="9" BaseLoc="Other.xml"/></Pages>'
    ),
  },
  {
    ...tagParts,
    "Doc_0/Pages/content.xml": tagParts["Doc_0/Pages/content.xml"].replace(
      "</Page>",
      object(7, "999.00") + "</Page>"
    ),
  },
]

test.each(ambiguousParts)(
  "rejects conflicting structured fields or references",
  async (parts) => {
    await expect(extractInvoiceDetails(ofd(parts))).rejects.toThrow("invalid")
  }
)

test("rejects ambiguous package entries", async () => {
  const data = zipSync({
    "OFD.xml": strToU8(root),
    "AFD.xml": strToU8(root),
  })
  // Rename the equal-length second path in the local and central ZIP headers.
  for (let index = 0; index < data.length - 7; index++) {
    if (
      data[index] === 65 &&
      new TextDecoder().decode(data.subarray(index, index + 7)) === "AFD.xml"
    )
      data[index] = 79
  }
  await expect(
    extractInvoiceDetails(new File([data], "duplicate.ofd"))
  ).rejects.toThrow("invalid")
})

const unusableParts: Record<string, string>[] = [
  {
    ...tagParts,
    "Doc_0/Pages/content.xml": tagParts["Doc_0/Pages/content.xml"].replace(
      "0234567890",
      "Invoice "
    ),
  },
  {
    ...tagParts,
    "Doc_0/Pages/content.xml": tagParts["Doc_0/Pages/content.xml"].replace(
      "-135.70",
      "TOTAL DUE"
    ),
  },
  {
    ...tagParts,
    "Doc_0/Pages/content.xml": tagParts["Doc_0/Pages/content.xml"].replace(
      "2025年1月10日",
      "Invoice Title"
    ),
  },
  {
    ...tagParts,
    [tagPath]: tagData.replace(ref(2), "<ObjectRef>2</ObjectRef>"),
  },
  { ...tagParts, [tagPath]: tagData.replace(ref(2), ref(2, 11)) },
  { ...attachmentParts, [invoicePart]: "<eInvoice/>" },
  {
    ...attachmentParts,
    "Doc_0/Attachs/Attachments.xml":
      '<Attachments><Attachment Name="preview"><FileLoc>unrelated.xml</FileLoc></Attachment></Attachments>',
  },
  {
    ...attachmentParts,
    [invoicePart]:
      '<eInvoice xmlns:f="urn:foreign"><f:InvoiceNo>00001234</f:InvoiceNo></eInvoice>',
  },
]

test.each(unusableParts)(
  "reports unsupported for missing or nonnumeric required data",
  async (parts) => {
    await expect(extractInvoiceDetails(ofd(parts))).rejects.toThrow(
      "unsupported"
    )
  }
)

test("ignores duplicate text objects that do not supply any invoice field", async () => {
  const page = tagParts["Doc_0/Pages/content.xml"].replace(
    "</Page>",
    object(30, "first") + object(30, "second") + "</Page>"
  )
  await expect(
    extractInvoiceDetails(ofd({ ...tagParts, "Doc_0/Pages/content.xml": page }))
  ).resolves.toMatchObject({
    totalAmount: "¥-135.70",
  })
})

const nonScalarParts: Record<string, string>[] = [
  {
    ...attachmentParts,
    [invoicePart]: invoice.replace(
      "-135.74",
      '-135.7<foreign:Number xmlns:foreign="urn:foreign">4</foreign:Number>'
    ),
  },
  {
    ...tagParts,
    "Doc_0/Pages/content.xml": tagParts["Doc_0/Pages/content.xml"].replace(
      "-135.70",
      '-135.7<foreign:Number xmlns:foreign="urn:foreign">0</foreign:Number>'
    ),
  },
  {
    ...tagParts,
    [tagPath]: tagData.replace(
      ref(2),
      '<ObjectRef PageRef="9"><Other>2</Other></ObjectRef>'
    ),
  },
  {
    ...tagParts,
    "Doc_0/Pages/content.xml": tagParts["Doc_0/Pages/content.xml"].replace(
      "<Page>",
      '<Page xmlns="urn:foreign">'
    ),
  },
  {
    ...tagParts,
    "Doc_0/Pages/content.xml": tagParts["Doc_0/Pages/content.xml"].replaceAll(
      "Page>",
      "Other>"
    ),
  },
]
test.each(nonScalarParts)(
  "rejects scalar fields with nested content or invalid page parts",
  async (parts) => {
    await expect(extractInvoiceDetails(ofd(parts))).rejects.toThrow("invalid")
  }
)
