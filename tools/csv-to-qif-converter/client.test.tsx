import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { messagesFor } from "@tool/csv-to-ofx-converter/copy"
import { tableFor } from "@tool/csv-to-ofx-converter/data"
import Tool from "./client"
import { prepare, tableError } from "./core/qif"
import q from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

async function setup() {
  const shared = await messagesFor("en")
  render(<Tool shared={shared} messages={q} lang="en" />)
  return {
    shared,
    open: (data: string) =>
      fireEvent.change(screen.getByLabelText(shared.chooseFile), {
        target: { files: [new File([data], "bank.csv")] },
      }),
  }
}
function change(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
}
const download = () =>
  screen.getByRole<HTMLButtonElement>("button", { name: q.download })

test("exports exact card transactions after preamble and blank rows, keeping field text on one line", async () => {
  const { shared: m, open } = await setup()
  open(
    'Report\r\nDate;Payee;Debit;Credit;Memo;Category\r\n03/04/2026;Café;48,25;;"a\r\n^\r\n!Type:Bank";Food:Groceries\r\n\r\n13/04/2026;Refund;;0,12345678;"b\u2028T999";'
  )
  await screen.findByText(q.first)
  change(q.memo, "4")
  change(q.category, "5")
  change(m.accountType, "CCard")
  change(q.inputDate, "day")
  const first =
    "!Type:CCard\r\nD04/03/2026\r\nT-48.25\r\nPCafé\r\nMa ^ !Type:Bank\r\nLFood:Groceries\r\n^\r\n"
  expect(document.querySelector("pre")!.textContent).toBe(first)
  fireEvent.click(download())
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("bank.qif")
  expect(await blob.text()).toBe(
    first + "D04/13/2026\r\nT0.12345678\r\nPRefund\r\nMb T999\r\n^\r\n"
  )
  change(q.outputDate, "day")
  expect(document.querySelector("pre")!.textContent).toContain("D03/04/2026")
  change(m.in, "2")
  screen.getByText(q.duplicate)
  expect(download().disabled).toBe(true)
})

test("blocks skipped, misaligned and reserved fields instead of silently losing records", async () => {
  const { shared: m, open } = await setup()
  open("Date,Payee,Amount,Tag\n2024-02-29,B,4,[Savings]\n2023-02-29,C,1,Other")
  await screen.findByText(q.invalid)
  expect(download().disabled).toBe(true)
  change(q.category, "3")
  screen.getByText(q.reserved)
  open("Date,Payee,Amount\n2026-01-01,Shop,1,234")
  await screen.findByText(q.width)
  expect(screen.queryByText(q.download)).toBeNull()
  open("When,What,Value\n2026-01-01,Shop,4")
  await screen.findByText(m.mappingNeeded)
  change(m.date, "0")
  change(m.amount, "2")
  change(m.accountType, "Cash")
  fireEvent.click(screen.getByLabelText(m.flip))
  expect(document.querySelector("pre")!.textContent).toBe(
    "!Type:Cash\r\nD01/01/2026\r\nT-4.00\r\n^\r\n"
  )
  expect(download().disabled).toBe(false)
})

test("bounds nonempty data rows and requires transactions", () => {
  const table = tableFor([["Date", "Amount"]], 0)
  const statement = {
    table,
    mapping: table.mapping,
    header: 0,
    name: "bank.csv",
    result: {
      transactions: [],
      skipped: [],
      income: 0n,
      out: 0n,
      decimalHint: "" as const,
    },
  }
  const options = {
    account: "Bank" as const,
    order: "day" as const,
    category: -1,
    memo: -1,
  }
  expect(prepare(statement, options)).toBeNull()
  table.entries = Array(50001).fill(["2026-04-01", "1"])
  expect(tableError(table)).toBe("limit")
})

test("requires both debit and credit mappings when a bank labels only one column conventionally", async () => {
  const { shared: m, open } = await setup()
  open("Date,Debit,Credit USD\n2026-01-01,10,0\n2026-01-02,0,250")
  await screen.findByText(q.both)
  expect(download().disabled).toBe(true)
  change(m.in, "2")
  fireEvent.click(download())
  expect(await vi.mocked(downloadBlob).mock.calls[0]![0].text()).toContain(
    "T250.00"
  )
  change(m.out, "-1")
  screen.getByText(q.both)
  open("Date,Amount\n2026-01-01,12$50")
  await screen.findByText(q.invalid)
  expect(download().disabled).toBe(true)
})
