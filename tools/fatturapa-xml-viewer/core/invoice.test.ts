// @vitest-environment jsdom
import { expect, it } from "vitest"
import { exampleXml } from "../example"
import { parseFatturaPa } from "./invoice"

it("reads namespaced FPR12 details with the declared amounts and parties", () => {
  const file = parseFatturaPa(exampleXml)!
  expect(file.supplier).toEqual({
    name: "Officina Carta S.r.l.",
    vatId: "IT01234567890",
    taxCode: "",
    address: ["Via del Mercato 18", "40121 Bologna BO", "IT"],
  })
  expect(file.customer.name).toBe("Studio Arco S.r.l.")
  expect(file.documents[0]).toMatchObject({
    number: "2026/041",
    date: "2026-11-06",
    type: "TD01",
    currency: "EUR",
    total: "219.60",
    lines: [
      {
        number: "1",
        description: "Quaderni rilegati",
        vatRate: "22.00",
        amount: "120.00",
      },
      {
        number: "2",
        description: "Cartelline in cartoncino",
        vatRate: "22.00",
        amount: "60.00",
      },
    ],
    vat: [{ rate: "22.00", taxable: "180.00", tax: "39.60" }],
    payments: [{ method: "MP05", due: "2026-12-06", amount: "219.60" }],
    notes: ["Materiale per lo studio"],
  })
})

it("keeps batch members separate, reads FPA12, and never infers a total", () => {
  const [document] = exampleXml.match(
    /<FatturaElettronicaBody>[\s\S]*?<\/FatturaElettronicaBody>/g
  )!
  const credit = document!
    .replace("2026/041", "2026/042")
    .replace("TD01", "TD04")
    .replace("<ImportoTotaleDocumento>219.60</ImportoTotaleDocumento>", "")
    .replace(
      "<PrezzoTotale>120.00</PrezzoTotale>",
      "<PrezzoTotale>-120.00</PrezzoTotale>"
    )
  const xml = exampleXml
    .replace('versione="FPR12"', "")
    .replace("FPR12", "FPA12")
    .replace("</p:FatturaElettronica>", credit + "</p:FatturaElettronica>")
    .replace(
      "<Denominazione>Studio Arco S.r.l.</Denominazione>",
      "<Nome>Giulia</Nome><Cognome>Rossi</Cognome>"
    )
  const file = parseFatturaPa(xml)!
  expect(file.customer.name).toBe("Giulia Rossi")
  expect(file.documents.map(({ number, total }) => [number, total])).toEqual([
    ["2026/041", "219.60"],
    ["2026/042", ""],
  ])
  expect(file.documents[1]?.lines[0]?.amount).toBe("-120.00")
  expect(file.documents[1]?.payments[0]?.amount).toBe("219.60")
})

it("distinguishes unsupported documents from invalid or incomplete ordinary XML", () => {
  expect(
    parseFatturaPa("<FatturaElettronicaSemplificata versione='FSM10'/>")
  ).toBeUndefined()
  expect(
    parseFatturaPa("<FatturaElettronica versione='FPA11'/>")
  ).toBeUndefined()
  expect(() => parseFatturaPa("<FatturaElettronica>")).toThrow(
    "Invalid FatturaPA XML"
  )
  expect(() =>
    parseFatturaPa("<!DOCTYPE FatturaElettronica><FatturaElettronica/>")
  ).toThrow("Invalid FatturaPA XML")
  expect(() =>
    parseFatturaPa("<FatturaElettronica versione='FPA12'/>")
  ).toThrow("Missing FatturaPA header or body")
  expect(() =>
    parseFatturaPa(
      "<FatturaElettronica versione='FPR12'><FatturaElettronicaHeader/></FatturaElettronica>"
    )
  ).toThrow("Missing FatturaPA header or body")
  const missingHeader = exampleXml.replace(
    /<FatturaElettronicaHeader>[\s\S]*?<\/FatturaElettronicaHeader>/,
    ""
  )
  expect(() => parseFatturaPa(missingHeader)).toThrow(
    "Missing FatturaPA header or body"
  )
  expect(() =>
    parseFatturaPa(exampleXml.replace("<Numero>2026/041</Numero>", ""))
  ).toThrow("Missing FatturaPA invoice number or date")
  expect(() =>
    parseFatturaPa(exampleXml.replace("<Data>2026-11-06</Data>", ""))
  ).toThrow("Missing FatturaPA invoice number or date")
})

it("keeps partial optional detail sections empty", () => {
  const xml =
    '<FatturaElettronica versione="FPA12"><FatturaElettronicaHeader/><FatturaElettronicaBody>' +
    "<DatiGenerali><DatiGeneraliDocumento><Data>2026-10-01</Data><Numero>12</Numero></DatiGeneraliDocumento></DatiGenerali>" +
    "</FatturaElettronicaBody></FatturaElettronica>"
  const file = parseFatturaPa(xml)!
  expect(file.supplier).toEqual({
    name: "",
    vatId: "",
    taxCode: "",
    address: [],
  })
  expect(file.documents[0]).toMatchObject({
    lines: [],
    payments: [],
    vat: [],
    total: "",
  })
})
