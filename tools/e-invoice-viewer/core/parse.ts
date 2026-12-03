import { readCii } from "./cii"
import { readUbl } from "./ubl"
import { decodeXml } from "./xml"
import type { Invoice } from "./model"

export function parseInvoice(bytes: Uint8Array): Invoice | undefined {
  const document = new DOMParser().parseFromString(
    decodeXml(bytes),
    "application/xml"
  )
  const root = document.documentElement
  if (
    document.getElementsByTagNameNS(
      "http://www.mozilla.org/newlayout/xml/parsererror.xml",
      "parsererror"
    ).length
  ) {
    throw new SyntaxError("Malformed invoice XML")
  }

  let invoice: Invoice | undefined
  if (
    (root.localName === "Invoice" || root.localName === "CreditNote") &&
    root.namespaceURI ===
      `urn:oasis:names:specification:ubl:schema:xsd:${root.localName}-2`
  ) {
    invoice = readUbl(root)
  }
  if (
    root.localName === "CrossIndustryInvoice" &&
    root.namespaceURI ===
      "urn:un:unece:uncefact:data:standard:CrossIndustryInvoice:100"
  ) {
    invoice = readCii(root)
  }
  if (invoice && !invoice.number)
    throw new SyntaxError("Missing invoice number")
  return invoice
}
