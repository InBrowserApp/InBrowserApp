// @vitest-environment jsdom

import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { afterEach, expect, it, vi } from "vitest"
import Client from "./client"
import { example } from "./example"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

it("previews the sample and downloads both spreadsheet formats", async () => {
  render(<Client messages={m} lang="en" />)
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  expect(screen.getByText("Market Street Grocery")).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: m.downloadCsv }))
  fireEvent.click(screen.getByRole("button", { name: m.downloadExcel }))
  await waitFor(() => expect(downloadBlob).toHaveBeenCalledTimes(2))
  expect(vi.mocked(downloadBlob).mock.calls.map(([, name]) => name)).toEqual([
    "sample-bank-statement.csv",
    "sample-bank-statement.xlsx",
  ])
})

it("opens a QFX file, preserves it after a bad replacement, then recovers", async () => {
  const { container } = render(<Client messages={m} lang="en" />)
  const picker = container.querySelector("input[type=file]")!
  const upload = (data: string, name: string) =>
    fireEvent.change(picker, { target: { files: [new File([data], name)] } })
  upload(
    example.replace(/<DTPOSTED>20261103[^<]*/, "<DTPOSTED>"),
    "checking.qfx"
  )
  await screen.findByText("checking.qfx")
  expect(screen.getByText(m.incomplete.replace("{count}", "1"))).toBeTruthy()
  upload("non-OFX", "broken.qfx")
  await screen.findByText(m.invalid)
  expect(screen.getByText("checking.qfx")).toBeTruthy()
  upload("<OFX><CCSTMTRS></CCSTMTRS></OFX>", "empty.qfx")
  await screen.findByText(m.noTransactions)
  expect(screen.queryByRole("button", { name: m.downloadExcel })).toBeNull()
})
