import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import { messagesFor } from "./copy"
import { sampleRows } from "./core/data"
import type { Sheet } from "./core/data"
import messages from "./messages/en.json"
import Workspace from "./workspace"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

const change = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
const pick = (filename: string, text = "") =>
  fireEvent.change(screen.getByLabelText(messages.chooseFile), {
    target: { files: [new File([text], filename)] },
  })
const download = () =>
  fireEvent.click(screen.getByRole("button", { name: messages.download }))

it("previews a bank CSV, allows sign correction and exports the same localized review in OFX", async () => {
  render(<Client lang="en" messages={messages} />)
  pick(
    "current.csv",
    "Date,Description,Amount\n2026-04-01,Sale,-50\n2026-04-02,Café,3.50\n2026-04-03,Failed,wrong"
  )
  await screen.findByText("Café")
  const rows = within(screen.getByRole("table"))
  expect(rows.getByText("−50.00")).toBeTruthy()
  expect(rows.getByText("+3.50")).toBeTruthy()
  fireEvent.click(screen.getByLabelText(messages.flip))
  expect(rows.getByText("+50.00")).toBeTruthy()
  expect(rows.getByText("−3.50")).toBeTruthy()
  expect(screen.getByText("Rows that will be skipped (1)")).toBeTruthy()
  change(messages.currency, "gbp")
  change(messages.accountType, "card")
  change(messages.accountId, "1234")
  change(messages.balance, "46.50")
  download()
  const [blob, filename] = vi.mocked(downloadBlob).mock.calls[0]!
  const ofx = await blob.text()
  expect(filename).toBe("current.ofx")
  expect(ofx).toContain("<CURDEF>GBP</CURDEF>")
  expect(ofx).toContain("<CCACCTFROM><ACCTID>1234</ACCTID>")
  expect(ofx).toContain("<BALAMT>46.50</BALAMT>")
  expect(ofx).toContain("<TRNAMT>-3.50</TRNAMT>")
  expect(ofx).not.toContain("Failed")
})

it("keeps an edited mapping and account details after a failed replacement and resets for a new source", async () => {
  const read = vi
    .fn<(file: File) => Promise<Sheet[]>>()
    .mockRejectedValueOnce(new Error("Unreadable"))
    .mockResolvedValueOnce([{ name: "Transactions", rows: sampleRows }])
  render(<Workspace variant="csv" read={read} lang="en" messages={messages} />)
  fireEvent.click(screen.getByRole("button", { name: messages.sample }))
  change(messages.currency, "USD")
  fireEvent.click(screen.getByLabelText(messages.flip))
  change(messages.accountId, "1234")
  pick("broken.csv")
  await screen.findByRole("alert")
  expect(
    screen.getByLabelText<HTMLInputElement>(messages.accountId).value
  ).toBe("1234")
  expect(screen.getByLabelText<HTMLInputElement>(messages.flip).checked).toBe(
    true
  )
  pick("new.csv")
  await screen.findByText("new.csv")
  expect(
    screen.getByLabelText<HTMLInputElement>(messages.accountId).value
  ).toBe("")
  expect(screen.getByLabelText<HTMLInputElement>(messages.flip).checked).toBe(
    false
  )
})

it("selects the transaction sheet, remaps a header, and changes the amount layout", async () => {
  render(
    <Workspace
      variant="excel"
      read={async () => [
        { name: "Cover", rows: [["Statement"]] },
        {
          name: "April",
          rows: [
            ["April summary"],
            ["Date", "Note", "Out", "In"],
            ["04/03/2026", "Payment", "12,50", ""],
          ],
        },
      ]}
      lang="en"
      messages={messages}
    />
  )
  const file = new File(["mock"], "workbook.xlsx")
  const drop = screen.getByText(messages.dropExcel).parentElement!
    .parentElement!
  fireEvent.dragOver(drop)
  fireEvent.dragLeave(drop)
  fireEvent.drop(drop, { dataTransfer: { files: [file] } })
  await screen.findByText("workbook.xlsx")
  expect(screen.getByLabelText<HTMLSelectElement>(messages.sheet).value).toBe(
    "1"
  )
  expect(
    screen.getByLabelText<HTMLInputElement>(messages.headerRow).value
  ).toBe("2")
  change(messages.sheet, "0")
  expect(screen.getByText(messages.emptySheet)).toBeTruthy()
  change(messages.sheet, "1")
  expect(screen.getByText(messages.mappingNeeded)).toBeTruthy()
  change(messages.amountLayout, "split")
  change(messages.out, "2")
  change(messages.description, "1")
  change(messages.dateOrder, "day")
  change(messages.decimal, "comma")
  expect(screen.getByText("Payment")).toBeTruthy()
  expect(within(screen.getByRole("table")).getByText("−12.50")).toBeTruthy()
  change(messages.out, "-1")
  change(messages.in, "3")
  expect(screen.getByText(messages.noTransactions)).toBeTruthy()
  const header = screen.getByLabelText<HTMLInputElement>(messages.headerRow)
  fireEvent.change(header, { target: { value: "" } })
  fireEvent.blur(header)
  expect(header.value).toBe("2")
  change(messages.headerRow, "3")
  expect(screen.getByText(messages.emptySheet)).toBeTruthy()
})

it("keeps current results when an earlier file request finishes late", async () => {
  let complete!: (sheets: Sheet[]) => void
  const read = vi
    .fn<(file: File) => Promise<Sheet[]>>()
    .mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          complete = resolve
        })
    )
    .mockResolvedValueOnce([])
  render(
    <Workspace variant="excel" read={read} lang="en" messages={messages} />
  )
  pick("slow.xlsx")
  expect(screen.getByText(messages.reading)).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: messages.sample }))
  await act(async () => complete([{ name: "Late", rows: sampleRows }]))
  expect(screen.queryByText("slow.xlsx")).toBeNull()
  expect(screen.getByText("sample-statement.xlsx")).toBeTruthy()
  pick("empty.xlsx")
  await screen.findByRole("alert")
  expect(screen.getByText("sample-statement.xlsx")).toBeTruthy()
})

it("shows the preview limit and validates account fields before downloading", async () => {
  const entries = Array.from({ length: 13 }, () => [
    "2026-04-01",
    "Transaction",
    "2.50",
  ])
  render(
    <Workspace
      variant="csv"
      read={async () => [{ name: "", rows: [sampleRows[0]!, ...entries] }]}
      lang="en"
      messages={messages}
    />
  )
  pick("long.csv")
  await screen.findByText(messages.previewLimit.replace("{count}", "12"))
  change(messages.balance, "unknown")
  expect(screen.getByText(messages.invalidBalance)).toBeTruthy()
  change(messages.currency, "")
  expect(screen.getByText(messages.invalidCurrency)).toBeTruthy()
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: messages.download })
      .disabled
  ).toBe(true)
  change(messages.currency, "USD")
  change(messages.balance, "")
  change(messages.bankId, "123456789")
  download()
  await waitFor(() => expect(downloadBlob).toHaveBeenCalledOnce())
  const output = await vi.mocked(downloadBlob).mock.calls[0]![0].text()
  expect(output.match(/<STMTTRN>/g)).toHaveLength(13)
})

it("resolves the localized tool content", async () => {
  expect((await messagesFor("es")).download).not.toBe(messages.download)
  expect((await messagesFor("unknown")).download).toBe(messages.download)
})
