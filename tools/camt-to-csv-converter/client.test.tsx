import { parseStatement, readCamt, csv } from "./core/camt"
import { cleanup, fireEvent, render, screen, act } from "@testing-library/react"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { afterEach, test, expect, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import { example } from "./example"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})
function setup() {
  const { container } = render(<Client lang="en" messages={m} />)
  const input = container.querySelector("input")!
  return (file: File) => fireEvent.change(input, { target: { files: [file] } })
}
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}
test("opens, downloads and clears the sample", async () => {
  setup()
  click(m.example)
  await screen.findByText("Corner Market")
  click(m.download)
  expect(vi.mocked(downloadBlob).mock.calls[0]![1]).toBe("sample.csv")
  click(m.clear)
  expect(screen.queryByText("Corner Market")).toBeNull()
})
test("rejects malformed files and shows only a bounded preview after recovery", async () => {
  const upload = setup()
  upload(new File([new Uint8Array([255])], "bad.xml"))
  await screen.findByText(m.invalid)
  const many = example.replace(/<Ntry>[^]*?<\/Ntry>/, (entry) =>
    entry.repeat(13)
  )
  upload(new File([many], "many.xml"))
  await screen.findByText(m.preview.replace("{count}", "12"))
  expect(screen.getAllByText("Maple Studio")).toHaveLength(12)
  upload(new File([example.replace(/<Ntry>[^]*?<\/Ntry>/g, "")], "empty.xml"))
  await screen.findByText(m.empty)
  expect(screen.queryByText("Maple Studio")).toBeNull()
})
test("a stale file read cannot replace a newer statement", async () => {
  const upload = setup()
  const file = new File([], "stale.xml")
  let fail!: (reason: Error) => void
  file.arrayBuffer = () =>
    new Promise<ArrayBuffer>((_, reject) => {
      fail = reject
    })
  upload(file)
  screen.getByText(m.reading)
  click(m.example)
  await screen.findByText("Maple Studio")
  await act(async () => fail(new Error("unavailable")))
  screen.getByText("Maple Studio")
})
test("exports a batch once, with original amounts and formula-safe details", async () => {
  const input = example
    .replace("48.75", "123456789012345.120")
    .replace("Supplies", "=1+1")
    .replace(
      "</TxDtls></NtryDtls>\n</Ntry>\n</Stmt>",
      `</TxDtls><TxDtls>
 <Amt Ccy="USD">99.00</Amt>
 <RltdPties><Cdtr><Nm>Other</Nm></Cdtr></RltdPties>
 <RmtInf><Strd><CdtrRefInf><Ref>RF100</Ref></CdtrRefInf></Strd></RmtInf>
 </TxDtls></NtryDtls>
</Ntry>
</Stmt>`
    )
  const rows = parseStatement(input)
  if (typeof rows === "string") throw new Error(rows)
  expect(rows).toHaveLength(2)
  expect(rows[1]).toMatchObject({
    date: "2026-04-03",
    valueDate: "2026-04-02",
    party: "Corner Market · Other",
    amount: "-123456789012345.120",
    currency: "EUR",
    memo: "=1+1 · RF100",
    reference: "REF-102",
    status: "BOOK",
  })
  const body = await csv(rows, m).text()
  expect(body).toContain("'=1+1")
  expect(body).toContain(",-123456789012345.120,")
})
test("prefixed statements keep accounts separate and handle older party structures", () => {
  const stmt = example.match(/<Stmt>[^]*?<\/Stmt>/)![0]
  const xml = example
    .replace(
      stmt,
      stmt +
        stmt
          .replace("<Othr><Id>DEMO-01</Id></Othr>", "<IBAN>EXAMPLE</IBAN>")
          .replaceAll(/<\/?Pty>/g, "")
    )
    .replace("001.08", "001.02")
    .replace("xmlns=", "xmlns:b=")
    .replace(/<(\/?)([A-Z])/g, "<$1b:$2")
  const rows = parseStatement(xml)
  if (typeof rows === "string") throw new Error(rows)
  expect(rows.map((r) => r.account)).toEqual([
    "DEMO-01",
    "DEMO-01",
    "EXAMPLE",
    "EXAMPLE",
  ])
  expect(rows[2]?.party).toBe("Maple Studio")
})
test("fails closed on unsupported messages and incomplete entries", () => {
  for (const input of [
    "<!DOCTYPE Document>" + example,
    example.replace("053", "054"),
    example.replaceAll("BkToCstmrStmt", "Foo"),
    example.replaceAll("Stmt>", "Other>"),
    example.replace("DBIT", "XXXX"),
    example.replace("48.75", "-48.75"),
    example.replace('Ccy="EUR"', ""),
    example.replace("DEMO-01", ""),
    example.replace("<Ntry>", '<Ntry><Amt Ccy="USD">9</Amt>'),
  ])
    expect(parseStatement(input)).toBe("invalid")
})
test("bounds input size and repeated account data", async () => {
  expect(
    await readCamt(new File([new Uint8Array(8 * 1024 * 1024 + 1)], "large.xml"))
  ).toBe("limit")
  const xml = example
    .replace("DEMO-01", "A".repeat(9000))
    .replace(
      /<Ntry>[^]*?<\/Ntry>/,
      '<Ntry><Amt Ccy="USD">1</Amt><CdtDbtInd>CRDT</CdtDbtInd></Ntry>'.repeat(
        1000
      )
    )
  expect(parseStatement(xml)).toBe("limit")
})
test("requires a CAMT namespace and a statement even when a document is well formed", () => {
  expect(parseStatement("<Document/>")).toBe("invalid")
  expect(parseStatement(example.replace(/<Stmt>[^]*?<\/Stmt>/, ""))).toBe(
    "invalid"
  )
})
test("falls back to remittance details or a dash for missing optional fields", async () => {
  const upload = setup()
  upload(
    new File(
      [
        example
          .replaceAll(/<RltdPties>.*?<\/RltdPties>/g, "")
          .replaceAll(/<BookgDt>.*?<\/BookgDt>/g, "")
          .replace("Supplies", ""),
      ],
      ".xml"
    )
  )
  await screen.findByText("Invoice 104")
  expect(screen.getAllByText("—")).toHaveLength(3)
  click(m.download)
  expect(vi.mocked(downloadBlob).mock.calls[0]![1]).toBe("transactions.csv")
})
test("uses each payment direction for names but exports the net entry amount once", () => {
  const batch = example.replace(
    "</TxDtls>",
    `</TxDtls><TxDtls>
 <CdtDbtInd>DBIT</CdtDbtInd>
 <RltdPties><Dbtr><Nm>My Company</Nm></Dbtr><Cdtr><Nm>Supplier</Nm></Cdtr></RltdPties>
 </TxDtls>`
  )
  const rows = parseStatement(batch)
  if (typeof rows === "string") throw new Error(rows)
  expect(rows).toHaveLength(2)
  expect(rows[0]).toMatchObject({
    party: "Maple Studio · Supplier",
    amount: "1250.00",
  })
  expect(parseStatement(batch.replace("DBIT", "BAD"))).toBe("invalid")
})
test("guards formula prefixes after alternate separators without changing debits", async () => {
  const rows = parseStatement(
    example.replace("Supplies", "\u200b=1; +2;@a\t-3")
  )
  if (typeof rows === "string") throw new Error(rows)
  const content = await csv(rows, m).text()
  expect(content).toContain("'\u200b=1;' +2;'@a\t'-3")
  expect(content).toContain(",-48.75,")
})
