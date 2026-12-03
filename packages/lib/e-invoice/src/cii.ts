import { at, attribute, children, text, texts } from "./xml"
import { isCreditType } from "./model"
import type { Invoice, Line, Party } from "./model"

function readParty(agreement: Element | undefined, role: string): Party {
  const party = at(agreement, role)
  const address = at(party, "PostalTradeAddress")
  const taxIds = children(party, "SpecifiedTaxRegistration")
  return {
    name: text(party, "Name"),
    address: [
      text(address, "LineOne"),
      text(address, "LineTwo"),
      text(address, "LineThree"),
      [text(address, "PostcodeCode"), text(address, "CityName")]
        .filter(Boolean)
        .join(" "),
      text(address, "CountrySubDivisionName"),
      text(address, "CountryID"),
    ].filter(Boolean),
    vatId: text(
      taxIds
        .map((entry) => at(entry, "ID"))
        .find((id) => attribute(id, "schemeID") === "VA")
    ),
  }
}

function readLine(node: Element): Line {
  const product = at(node, "SpecifiedTradeProduct")
  const quantity = at(node, "SpecifiedLineTradeDelivery", "BilledQuantity")
  const settlement = at(node, "SpecifiedLineTradeSettlement")
  const price = at(
    node,
    "SpecifiedLineTradeAgreement",
    "NetPriceProductTradePrice"
  )
  const basis = at(price, "BasisQuantity")
  return {
    depth: 0,
    id: text(node, "AssociatedDocumentLineDocument", "LineID"),
    name: text(product, "Name"),
    description: text(product, "Description"),
    quantity: text(quantity),
    unit: attribute(quantity, "unitCode"),
    priceQuantity: text(basis),
    priceUnit: attribute(basis, "unitCode") || attribute(quantity, "unitCode"),
    unitPrice: text(price, "ChargeAmount"),
    taxRate: text(settlement, "ApplicableTradeTax", "RateApplicablePercent"),
    amount: text(
      settlement,
      "SpecifiedTradeSettlementLineMonetarySummation",
      "LineTotalAmount"
    ),
  }
}

export function readCii(root: Element): Invoice {
  const document = at(root, "ExchangedDocument")
  const transaction = at(root, "SupplyChainTradeTransaction")
  const agreement = at(transaction, "ApplicableHeaderTradeAgreement")
  const settlement = at(transaction, "ApplicableHeaderTradeSettlement")
  const totals = at(
    settlement,
    "SpecifiedTradeSettlementHeaderMonetarySummation"
  )
  const terms = children(settlement, "SpecifiedTradePaymentTerms")
  const currency = text(settlement, "InvoiceCurrencyCode")
  const taxTotal = children(totals, "TaxTotalAmount").find((total) => {
    const taxCurrency = attribute(total, "currencyID")
    return !taxCurrency || taxCurrency === currency
  })
  const paymentReference = text(settlement, "PaymentReference")
  return {
    syntax: "CII",
    creditNote: isCreditType(text(document, "TypeCode")),
    number: text(document, "ID"),
    issueDate: text(document, "IssueDateTime", "DateTimeString"),
    dueDate:
      terms
        .map((term) => text(term, "DueDateDateTime", "DateTimeString"))
        .find(Boolean) ?? "",
    ...(paymentReference ? { paymentReference } : {}),
    buyerReference: text(agreement, "BuyerReference"),
    currency,
    seller: readParty(agreement, "SellerTradeParty"),
    buyer: readParty(agreement, "BuyerTradeParty"),
    lines: children(transaction, "IncludedSupplyChainTradeLineItem").map(
      readLine
    ),
    taxes: children(settlement, "ApplicableTradeTax").map((tax) => ({
      category: text(tax, "CategoryCode"),
      rate: text(tax, "RateApplicablePercent"),
      basis: text(tax, "BasisAmount"),
      amount: text(tax, "CalculatedAmount"),
    })),
    totals: {
      netTotal: text(totals, "TaxBasisTotalAmount"),
      vatAmount: text(taxTotal),
      grossTotal: text(totals, "GrandTotalAmount"),
      paidAmount: text(totals, "TotalPrepaidAmount"),
      roundingAmount: text(totals, "RoundingAmount"),
      amountDue: text(totals, "DuePayableAmount"),
    },
    paymentTerms: terms.flatMap((term) => texts(term, "Description")),
    notes: children(document, "IncludedNote").flatMap((note) =>
      texts(note, "Content")
    ),
  }
}
