import { test, expect } from "vitest"
import { readCsvRows } from "@workspace/record-csv"
import { parseQif, csv, readQif } from "./qif"
import m from "../messages/en.json"
import { example } from "../example"

test("keeps account boundaries, split details, original dates and signed amounts", async () => {
  const text =
    "!Option:AutoSwitch\r!Type:Cat\rNTravel\r^\r!Clear:AutoSwitch\r" +
    example.replaceAll("\n", "\r\n") +
    "\n!Account\nNCard\n^\n!Type:CCard\nD03/04'25\nU-1.234,56\nP=1+2\nM@abc\nL[Cash]\nN123\nCX\nAOne\nATwo\n^"
  const rows = parseQif(text)
  if (typeof rows === "string") throw new Error(rows)
  const result = readCsvRows(await csv(rows, m).text())
  expect(result).toHaveLength(6)
  expect(result[2]![8]).toBe("Groceries · -30.00\nHousehold · -15.00")
  expect(result[2]![2]).toBe("-45.00")
  expect(result[5]).toEqual([
    "03/04'25",
    "'=1+2",
    "-1.234,56",
    "[Cash]",
    "Card",
    "'@abc",
    "123",
    "X",
    "",
    "One\nTwo",
  ])
})
test("never exports partial, unsupported, or ambiguous statements", () => {
  for (const input of [
    "",
    "\0",
    "x",
    "!Bad",
    "!Type:unknown",
    "!Type:Cash\nD1\n^",
    example + "\nD2",
    example + "\nA",
    example + "\nS",
    "!Type:Cash\nD1\nD2\nT2\n^",
    "!Type:Cash\nD1\n!Type:Bank",
    "A\n!Type:Bank",
    "!Type:Bank\nS\n!Type:Bank",
    "!Type:Bank\nA\n!Type:Bank",
  ])
    expect(parseQif(input)).toBe("invalid")
  expect(parseQif(example + "\n!Type:Invst")).toBe("investment")
  expect(
    parseQif("!Account\nTBank\n^\n!Type:Bank\n \nD1\nT42\n^")
  ).toMatchObject([{ account: "", amount: "42" }])
})
test("bounds file size, record counts and repeated account names", async () => {
  expect(await readQif(new File([new Uint8Array(8388609)], "huge"))).toBe(
    "limit"
  )
  expect(parseQif("x".repeat(32768))).toBe("limit")
  expect(parseQif("!Type:Cash\n" + "A\n".repeat(32768))).toBe("limit")
  expect(parseQif("!Type:Bank\n" + "D1\nT2\n^\n".repeat(50001))).toBe("limit")
  expect(
    parseQif(
      "!Account\nN" +
        "x".repeat(30000) +
        "\n^\n!Type:Bank\n" +
        "D1\nT2\n^\n".repeat(300)
    )
  ).toBe("limit")
})
test("reads both UTF-16 byte orders with a BOM and rejects damaged UTF-16", async () => {
  const text = "\uFEFF!Type:Bank\nD4/2/25\nT-2\nP東京\n^"
  for (const le of [true, false]) {
    const buf = new ArrayBuffer(text.length * 2)
    for (let i = 0; i < text.length; i++)
      new DataView(buf).setUint16(2 * i, text.charCodeAt(i), le)
    expect(await readQif(new File([buf], "test"))).toMatchObject({
      legacy: false,
      rows: [{ payee: "東京" }],
    })
  }
  expect(await readQif(new File([new Uint8Array([255, 254, 1])], "bad"))).toBe(
    "invalid"
  )
})
test("makes percentage splits readable without changing the transaction total", () => {
  expect(
    parseQif("!Type:Cash\nD03/04/25\nT-125\nSFees\nEAnnual\n%20\nSRent\n%80\n^")
  ).toMatchObject([
    { amount: "-125", splits: "Fees · (Annual) · 20%\nRent · 80%" },
  ])
})

test("limits account names to the following section even when lists intervene", () => {
  const bank = "!Account\nNChecking\n^\n!Type:Bank\nD1\nT1\n^\nD2\nT2\n^\n"
  for (const middle of ["", "!Type:Cat\nNFood\n^\n"]) {
    expect(parseQif(bank + middle + "!Type:Cash\nD3\nT-1\n^")).toMatchObject([
      { account: "Checking" },
      { account: "Checking" },
      { account: "" },
    ])
  }
})

test("account directories cannot label transactions before or after AutoSwitch ends", () => {
  const directory = "!Option:AutoSwitch\n!Account\nNChecking\n^\nNCard\n^\n"
  const bank = "!Type:Bank\nD1\nT42\n^\n"
  for (const boundary of ["", "!Clear:AutoSwitch\n"]) {
    expect(parseQif(directory + boundary + bank)).toMatchObject([
      { account: "" },
    ])
  }
  expect(
    parseQif(directory + "!Clear:AutoSwitch\n!Account\nNNew\n^\n" + bank)
  ).toMatchObject([{ account: "New" }])
})
