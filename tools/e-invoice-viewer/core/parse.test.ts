// @vitest-environment jsdom
import { describe, expect, it } from "vitest"
import { parseInvoice } from "./parse"
import { decodeXml } from "./xml"
import { exampleXml } from "../example"

const encode = (xml: string) => new TextEncoder().encode(xml)

describe("invoice XML", () => {
  it("reads the seller, buyer, prices, taxes and balance from UBL", () => {
    const xml = exampleXml
      .replace(
        "<cac:TaxTotal>",
        '<cac:TaxTotal><cbc:TaxAmount currencyID="USD">99</cbc:TaxAmount></cac:TaxTotal><cac:TaxTotal>'
      )
      .replace(
        "</cac:Price>",
        '<cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity></cac:Price>'
      )
    const invoice = parseInvoice(encode(xml))
    expect(invoice).toMatchObject({
      syntax: "UBL",
      creditNote: false,
      number: "RE-2026-0042",
      issueDate: "2026-11-12",
      dueDate: "2026-12-12",
      buyerReference: "EINKAUF-042",
      currency: "EUR",
      seller: {
        name: "Linden Bürobedarf GmbH",
        vatId: "DE000000001",
        address: ["Werkstraße 12", "10115 Berlin", "DE"],
      },
      buyer: {
        name: "Nordhafen Studio GmbH",
        address: ["Hafenallee 8", "20457 Hamburg", "DE"],
      },
      totals: {
        netTotal: "180.00",
        vatAmount: "29.40",
        grossTotal: "209.40",
        paidAmount: "50.00",
        amountDue: "159.40",
      },
      paymentTerms: ["Zahlbar innerhalb von 30 Tagen."],
    })
    expect(invoice?.lines[0]).toEqual({
      depth: 0,
      id: "1",
      name: "Dokumentenablage",
      description: "Schreibtischablage aus Eichenholz",
      quantity: "4",
      unit: "C62",
      priceQuantity: "1",
      priceUnit: "C62",
      unitPrice: "35.00",
      taxRate: "19",
      amount: "140.00",
    })
    expect(invoice?.taxes).toEqual([
      { category: "S", rate: "19", basis: "140.00", amount: "26.60" },
      { category: "S", rate: "7", basis: "40.00", amount: "2.80" },
    ])
  })

  it("keeps UBL extension sub-lines under their parent", () => {
    const invoice = parseInvoice(
      encode(
        exampleXml.replace(
          "</cac:InvoiceLine>",
          `
      <cac:SubInvoiceLine>
        <cbc:ID>1.1</cbc:ID>
        <cac:Item><cbc:Name>Eichenholz-Einsatz</cbc:Name></cac:Item>
      </cac:SubInvoiceLine>
    </cac:InvoiceLine>`
        )
      )
    )
    expect(invoice?.lines.map(({ id, depth }) => [id, depth])).toEqual([
      ["1", 0],
      ["1.1", 1],
      ["2", 0],
    ])
  })

  it("reads UBL credit note quantities and a payment-means due date", () => {
    const invoice = parseInvoice(
      encode(`
      <CreditNote xmlns="urn:oasis:names:specification:ubl:schema:xsd:CreditNote-2">
        <ID>001-CR</ID><DocumentCurrencyCode>GBP</DocumentCurrencyCode>
        <PaymentMeans><PaymentID>REM-001</PaymentID><PaymentDueDate>2026-12-04</PaymentDueDate></PaymentMeans>
        <AccountingSupplierParty><Party><PartyName><Name>Seller Ltd</Name></PartyName>
          <PartyTaxScheme><CompanyID>domestic number</CompanyID><TaxScheme><ID>FC</ID></TaxScheme></PartyTaxScheme>
        </Party></AccountingSupplierParty>
        <TaxTotal><TaxAmount>0.00</TaxAmount></TaxTotal>
        <CreditNoteLine><CreditedQuantity unitCode="C62">3</CreditedQuantity>
          <Price><PriceAmount>10.00</PriceAmount><BaseQuantity>1</BaseQuantity></Price>
        </CreditNoteLine>
      </CreditNote>`)
    )
    expect(invoice).toMatchObject({
      paymentReference: "REM-001",
      creditNote: true,
      number: "001-CR",
      dueDate: "2026-12-04",
      seller: { name: "Seller Ltd", vatId: "" },
      totals: { vatAmount: "0.00" },
      lines: [{ quantity: "3", priceUnit: "C62" }],
    })
    expect(
      parseInvoice(encode(exampleXml.replace(">380<", ">381<")))?.creditNote
    ).toBe(true)
  })

  it("reads CII without mistaking an accounting-currency VAT amount for invoice-currency VAT", () => {
    const xml = `<d:CrossIndustryInvoice xmlns:d="urn:un:unece:uncefact:data:standard:CrossIndustryInvoice:100"
      xmlns:r="urn:un:unece:uncefact:data:standard:ReusableAggregateBusinessInformationEntity:100">
      <d:ExchangedDocument><r:ID>GT-42</r:ID><r:TypeCode>381</r:TypeCode>
        <r:IssueDateTime><r:DateTimeString format="102">20260927</r:DateTimeString></r:IssueDateTime>
        <r:IncludedNote><r:Content>Correction</r:Content></r:IncludedNote>
      </d:ExchangedDocument>
      <d:SupplyChainTradeTransaction>
        <r:IncludedSupplyChainTradeLineItem>
          <r:AssociatedDocumentLineDocument><r:LineID>1</r:LineID></r:AssociatedDocumentLineDocument>
          <r:SpecifiedTradeProduct><r:Name>Büroregal</r:Name><r:Description>Holz</r:Description></r:SpecifiedTradeProduct>
          <r:SpecifiedLineTradeAgreement><r:NetPriceProductTradePrice>
            <r:ChargeAmount>70.00</r:ChargeAmount><r:BasisQuantity unitCode="C62">2</r:BasisQuantity>
          </r:NetPriceProductTradePrice></r:SpecifiedLineTradeAgreement>
          <r:SpecifiedLineTradeDelivery><r:BilledQuantity unitCode="C62">2</r:BilledQuantity></r:SpecifiedLineTradeDelivery>
          <r:SpecifiedLineTradeSettlement>
            <r:ApplicableTradeTax><r:RateApplicablePercent>19</r:RateApplicablePercent></r:ApplicableTradeTax>
            <r:SpecifiedTradeSettlementLineMonetarySummation><r:LineTotalAmount>70.00</r:LineTotalAmount></r:SpecifiedTradeSettlementLineMonetarySummation>
          </r:SpecifiedLineTradeSettlement>
        </r:IncludedSupplyChainTradeLineItem>
        <r:ApplicableHeaderTradeAgreement><r:BuyerReference>REF-2</r:BuyerReference>
          <r:SellerTradeParty><r:Name>Verkäufer GmbH</r:Name>
            <r:PostalTradeAddress><r:LineOne>Hauptstraße 6</r:LineOne><r:PostcodeCode>14469</r:PostcodeCode><r:CityName>Potsdam</r:CityName><r:CountryID>DE</r:CountryID></r:PostalTradeAddress>
            <r:SpecifiedTaxRegistration><r:ID schemeID="FC">111/222/333</r:ID></r:SpecifiedTaxRegistration>
            <r:SpecifiedTaxRegistration><r:ID schemeID="VA">DE111111111</r:ID></r:SpecifiedTaxRegistration>
          </r:SellerTradeParty>
          <r:BuyerTradeParty><r:Name>Käufer GbR</r:Name></r:BuyerTradeParty>
        </r:ApplicableHeaderTradeAgreement>
        <r:ApplicableHeaderTradeSettlement><r:PaymentReference>REM-002</r:PaymentReference><r:InvoiceCurrencyCode>USD</r:InvoiceCurrencyCode>
          <r:ApplicableTradeTax><r:CalculatedAmount>13.30</r:CalculatedAmount><r:BasisAmount>70.00</r:BasisAmount>
            <r:CategoryCode>S</r:CategoryCode><r:RateApplicablePercent>19</r:RateApplicablePercent>
          </r:ApplicableTradeTax>
          <r:SpecifiedTradePaymentTerms><r:Description>First term</r:Description></r:SpecifiedTradePaymentTerms>
          <r:SpecifiedTradePaymentTerms><r:DueDateDateTime><r:DateTimeString format="102">20261027</r:DateTimeString></r:DueDateDateTime></r:SpecifiedTradePaymentTerms>
          <r:SpecifiedTradeSettlementHeaderMonetarySummation>
            <r:TaxBasisTotalAmount>70.00</r:TaxBasisTotalAmount>
            <r:TaxTotalAmount currencyID="EUR">12.01</r:TaxTotalAmount>
            <r:TaxTotalAmount currencyID="USD">13.30</r:TaxTotalAmount>
            <r:GrandTotalAmount>83.30</r:GrandTotalAmount>
            <r:TotalPrepaidAmount>13.30</r:TotalPrepaidAmount>
            <r:DuePayableAmount>70.00</r:DuePayableAmount>
          </r:SpecifiedTradeSettlementHeaderMonetarySummation>
        </r:ApplicableHeaderTradeSettlement>
      </d:SupplyChainTradeTransaction>
    </d:CrossIndustryInvoice>`
    const withoutReference = xml.replace(
      "<r:PaymentReference>REM-002</r:PaymentReference>",
      ""
    )
    expect(
      parseInvoice(encode(withoutReference))?.paymentReference
    ).toBeUndefined()
    expect(parseInvoice(encode(xml))).toEqual({
      paymentReference: "REM-002",
      syntax: "CII",
      creditNote: true,
      number: "GT-42",
      issueDate: "20260927",
      dueDate: "20261027",
      buyerReference: "REF-2",
      seller: {
        name: "Verkäufer GmbH",
        vatId: "DE111111111",
        address: ["Hauptstraße 6", "14469 Potsdam", "DE"],
      },
      buyer: { name: "Käufer GbR", vatId: "", address: [] },
      currency: "USD",
      totals: {
        netTotal: "70.00",
        vatAmount: "13.30",
        grossTotal: "83.30",
        paidAmount: "13.30",
        roundingAmount: "",
        amountDue: "70.00",
      },
      lines: [
        {
          depth: 0,
          id: "1",
          name: "Büroregal",
          description: "Holz",
          quantity: "2",
          unit: "C62",
          priceQuantity: "2",
          priceUnit: "C62",
          unitPrice: "70.00",
          taxRate: "19",
          amount: "70.00",
        },
      ],
      taxes: [{ category: "S", rate: "19", basis: "70.00", amount: "13.30" }],
      paymentTerms: ["First term"],
      notes: ["Correction"],
    })
    for (const code of ["81", "83", "261", "396"]) {
      expect(
        parseInvoice(encode(xml.replace(">381<", `>${code}<`)))?.creditNote
      ).toBe(true)
    }
    const missing = xml
      .replace(
        /<r:SpecifiedTradePaymentTerms>[\s\S]*?<\/r:SpecifiedTradePaymentTerms>/g,
        ""
      )
      .replace(' currencyID="EUR"', "")
      .replace(' unitCode="C62">2</r:BasisQuantity>', ">2</r:BasisQuantity>")
    expect(parseInvoice(encode(missing))).toMatchObject({
      dueDate: "",
      lines: [{ priceUnit: "C62" }],
      totals: { vatAmount: "12.01" },
    })
  })

  it("distinguishes other XML documents, malformed XML, and invoices missing an identifier", () => {
    expect(
      parseInvoice(encode("<Invoice><ID>42</ID></Invoice>"))
    ).toBeUndefined()
    expect(parseInvoice(encode("<other/>"))).toBeUndefined()
    expect(() => parseInvoice(encode("<Invoice>"))).toThrow(SyntaxError)
    expect(() =>
      parseInvoice(
        encode(exampleXml.replace("<cbc:ID>RE-2026-0042</cbc:ID>", ""))
      )
    ).toThrow(SyntaxError)
  })

  it("decodes UTF-8, declared legacy encoding and both UTF-16 byte orders", () => {
    expect(decodeXml(encode("\uFEFF<ä/>"))).toBe("<ä/>")
    expect(
      decodeXml(new Uint8Array([0xff, 0xfe, 60, 0, 97, 0, 47, 0, 62, 0]))
    ).toBe("<a/>")
    expect(
      decodeXml(new Uint8Array([0xfe, 0xff, 0, 60, 0, 97, 0, 47, 0, 62]))
    ).toBe("<a/>")
    expect(decodeXml(new Uint8Array([60, 0, 97, 0, 47, 0, 62, 0]))).toBe("<a/>")
    expect(decodeXml(new Uint8Array([0, 60, 0, 97, 0, 47, 0, 62]))).toBe("<a/>")
    expect(
      decodeXml(
        new Uint8Array([
          ...encode('<?xml version="1.0" encoding="ISO-8859-1"?><a>'),
          0xe4,
          ...encode("</a>"),
        ])
      )
    ).toContain("<a>ä</a>")
    expect(() => decodeXml(new Uint8Array([0xff]))).toThrow(TypeError)
  })
})
