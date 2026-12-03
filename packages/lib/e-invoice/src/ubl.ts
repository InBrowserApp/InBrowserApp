import { at, attribute, children, text, texts } from "./xml"
import { isCreditType } from "./model"
import type { Invoice, Line, Party } from "./model"

function readParty(root: Element, role: string): Party {
  const party = at(root, role, "Party")
  const address = at(party, "PostalAddress")
  const taxScheme = children(party, "PartyTaxScheme").find(
    (entry) => text(entry, "TaxScheme", "ID").toUpperCase() === "VAT"
  )
  return {
    name:
      text(party, "PartyLegalEntity", "RegistrationName") ||
      text(party, "PartyName", "Name"),
    address: [
      text(address, "StreetName"),
      text(address, "AdditionalStreetName"),
      text(address, "AddressLine", "Line"),
      [text(address, "PostalZone"), text(address, "CityName")]
        .filter(Boolean)
        .join(" "),
      text(address, "CountrySubentity"),
      text(address, "Country", "IdentificationCode"),
    ].filter(Boolean),
    vatId: text(taxScheme, "CompanyID"),
  }
}

function readLines(node: Element, creditNote: boolean, depth = 0): Line[] {
  const quantityName = creditNote ? "CreditedQuantity" : "InvoicedQuantity"
  const quantity = at(node, quantityName)
  const item = at(node, "Item")
  const basis = at(node, "Price", "BaseQuantity")
  const line: Line = {
    depth,
    id: text(node, "ID"),
    name: text(item, "Name"),
    description: texts(item, "Description").join("\n"),
    quantity: text(quantity),
    unit: attribute(quantity, "unitCode"),
    priceQuantity: text(basis),
    priceUnit: attribute(basis, "unitCode") || attribute(quantity, "unitCode"),
    unitPrice: text(node, "Price", "PriceAmount"),
    taxRate: text(item, "ClassifiedTaxCategory", "Percent"),
    amount: text(node, "LineExtensionAmount"),
  }
  const sublines = children(
    node,
    creditNote ? "SubCreditNoteLine" : "SubInvoiceLine"
  )
  return [
    line,
    ...sublines.flatMap((child) => readLines(child, creditNote, depth + 1)),
  ]
}

export function readUbl(root: Element): Invoice {
  const isCreditNote = root.localName === "CreditNote"
  const currency = text(root, "DocumentCurrencyCode")
  const taxTotals = children(root, "TaxTotal")
  const taxTotal = taxTotals.find((total) => {
    const taxCurrency = attribute(at(total, "TaxAmount"), "currencyID")
    return !taxCurrency || taxCurrency === currency
  })
  const totals = at(root, "LegalMonetaryTotal")
  const paymentReference = text(root, "PaymentMeans", "PaymentID")
  return {
    syntax: "UBL",
    creditNote: isCreditNote || isCreditType(text(root, "InvoiceTypeCode")),
    number: text(root, "ID"),
    issueDate: text(root, "IssueDate"),
    dueDate:
      text(root, "DueDate") || text(root, "PaymentMeans", "PaymentDueDate"),
    ...(paymentReference ? { paymentReference } : {}),
    buyerReference: text(root, "BuyerReference"),
    currency,
    seller: readParty(root, "AccountingSupplierParty"),
    buyer: readParty(root, "AccountingCustomerParty"),
    lines: children(
      root,
      isCreditNote ? "CreditNoteLine" : "InvoiceLine"
    ).flatMap((line) => readLines(line, isCreditNote)),
    taxes: children(taxTotal, "TaxSubtotal").map((tax) => ({
      category: text(tax, "TaxCategory", "ID"),
      rate: text(tax, "TaxCategory", "Percent"),
      basis: text(tax, "TaxableAmount"),
      amount: text(tax, "TaxAmount"),
    })),
    totals: {
      netTotal: text(totals, "TaxExclusiveAmount"),
      vatAmount: text(taxTotal, "TaxAmount"),
      grossTotal: text(totals, "TaxInclusiveAmount"),
      paidAmount: text(totals, "PrepaidAmount"),
      roundingAmount: text(totals, "PayableRoundingAmount"),
      amountDue: text(totals, "PayableAmount"),
    },
    paymentTerms: children(root, "PaymentTerms").flatMap((term) =>
      texts(term, "Note")
    ),
    notes: texts(root, "Note"),
  }
}
