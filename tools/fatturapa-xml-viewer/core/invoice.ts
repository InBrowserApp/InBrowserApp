export type Party = {
  name: string
  address: string[]
  vatId: string
  taxCode: string
}

function children(node: Element | undefined, name: string) {
  return Array.from(node?.children ?? []).filter(
    (child) => child.localName === name
  )
}

function at(node: Element | undefined, ...path: string[]) {
  return path.reduce<Element | undefined>(
    (parent, name) => children(parent, name)[0],
    node
  )
}

function text(node: Element | undefined, ...path: string[]) {
  return at(node, ...path)?.textContent?.trim() ?? ""
}

function readParty(party: Element | undefined): Party {
  const identity = at(party, "DatiAnagrafici")
  const name = at(identity, "Anagrafica")
  const vat = at(identity, "IdFiscaleIVA")
  const address = at(party, "Sede")
  return {
    name:
      text(name, "Denominazione") ||
      [text(name, "Nome"), text(name, "Cognome")].filter(Boolean).join(" "),
    vatId: text(vat, "IdPaese") + text(vat, "IdCodice"),
    taxCode: text(identity, "CodiceFiscale"),
    address: [
      [text(address, "Indirizzo"), text(address, "NumeroCivico")]
        .filter(Boolean)
        .join(" "),
      [
        text(address, "CAP"),
        text(address, "Comune"),
        text(address, "Provincia"),
      ]
        .filter(Boolean)
        .join(" "),
      text(address, "Nazione"),
    ].filter(Boolean),
  }
}

function readDocument(body: Element) {
  const general = at(body, "DatiGenerali", "DatiGeneraliDocumento")
  const items = at(body, "DatiBeniServizi")
  const number = text(general, "Numero")
  const date = text(general, "Data")
  if (!number || !date)
    throw new SyntaxError("Missing FatturaPA invoice number or date")
  return {
    number,
    date,
    type: text(general, "TipoDocumento"),
    currency: text(general, "Divisa"),
    total: text(general, "ImportoTotaleDocumento"),
    notes: children(general, "Causale")
      .map((note) => text(note))
      .filter(Boolean),
    lines: children(items, "DettaglioLinee").map((line) => ({
      number: text(line, "NumeroLinea"),
      description: text(line, "Descrizione"),
      quantity: text(line, "Quantita"),
      unit: text(line, "UnitaMisura"),
      unitPrice: text(line, "PrezzoUnitario"),
      vatRate: text(line, "AliquotaIVA"),
      taxCategory: text(line, "Natura"),
      amount: text(line, "PrezzoTotale"),
    })),
    vat: children(items, "DatiRiepilogo").map((entry) => ({
      rate: text(entry, "AliquotaIVA"),
      category: text(entry, "Natura"),
      timing: text(entry, "EsigibilitaIVA"),
      taxable: text(entry, "ImponibileImporto"),
      tax: text(entry, "Imposta"),
    })),
    payments: children(body, "DatiPagamento")
      .flatMap((block) => children(block, "DettaglioPagamento"))
      .map((payment) => ({
        due: text(payment, "DataScadenzaPagamento"),
        method: text(payment, "ModalitaPagamento"),
        payee: text(payment, "Beneficiario"),
        amount: text(payment, "ImportoPagamento"),
        iban: text(payment, "IBAN"),
      })),
  }
}

export type Invoice = ReturnType<typeof readDocument>

export function parseFatturaPa(xml: string) {
  const document = new DOMParser().parseFromString(xml, "application/xml")
  if (
    document.getElementsByTagNameNS("*", "parsererror").length ||
    document.doctype
  )
    throw new SyntaxError("Invalid FatturaPA XML")
  const root = document.documentElement
  if (root.localName !== "FatturaElettronica") return undefined
  const header = at(root, "FatturaElettronicaHeader")
  const format =
    root.getAttribute("versione") ||
    text(header, "DatiTrasmissione", "FormatoTrasmissione")
  if (format !== "FPR12" && format !== "FPA12") return undefined
  const documents = children(root, "FatturaElettronicaBody").map(readDocument)
  if (!header || documents.length === 0)
    throw new SyntaxError("Missing FatturaPA header or body")

  return {
    supplier: readParty(at(header, "CedentePrestatore")),
    customer: readParty(at(header, "CessionarioCommittente")),
    documents,
  }
}

export type InvoiceFile = NonNullable<ReturnType<typeof parseFatturaPa>>
