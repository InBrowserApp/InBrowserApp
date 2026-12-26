import {
  cleanup,
  render,
  screen,
  fireEvent,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { readCsvRows } from "@workspace/record-csv"
import Client from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
  vi.unstubAllGlobals()
})
const button = (name: string) =>
  screen.getByRole<HTMLButtonElement>("button", { name })
const input = () => screen.getByLabelText<HTMLTextAreaElement>(m.tasks)
const edit = (value: string) => fireEvent.change(input(), { target: { value } })
test("browses tied paths, resets on edit and recovers from a missing predecessor", () => {
  render(<Client messages={m} lang="en" />)
  expect(screen.getByRole("list").textContent).toBe("Plan→Design→Build→Launch")
  edit(m.sample.replace("Review;1", "Review;2"))
  expect(button(m.previous).disabled).toBe(true)
  fireEvent.click(button(m.next))
  expect(button(m.next).disabled).toBe(true)
  expect(screen.getByRole("list").textContent).toBe(
    "Plan→Writing→Review→Build→Launch"
  )
  fireEvent.click(button(m.previous))
  expect(screen.getByText("Path 1 of 2")).toBeTruthy()
  fireEvent.click(button(m.next))
  edit("A;1\nB;2;A")
  expect(screen.getByRole("list").textContent).toBe("A→B")
  expect(screen.queryByRole("button", { name: m.next })).toBeNull()
  edit("Check;1;A$&")
  expect(screen.getByRole("alert").textContent).toContain("A$&")
  expect(input().getAttribute("aria-invalid")).toBe("true")
  expect(screen.queryByRole("table")).toBeNull()
  fireEvent.click(button(m.clear))
  expect(screen.getByRole("status").textContent).toBe(m.empty)
  expect(document.activeElement).toBe(input())
  fireEvent.click(button(m.example))
  expect(input().value).toBe(m.sample)
  expect(screen.getByRole("table")).toBeTruthy()
})
test("copies localized TSV and downloads a decimal-point CSV including predecessors and float", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client messages={m} lang="de" />)
  edit("A;1,5\nB;1\nC;0;A,B")
  fireEvent.click(button(m.copy))
  await waitFor(() => expect(writeText).toHaveBeenCalledOnce())
  expect(writeText.mock.calls[0]![0]).toContain(
    "B\t\t1\t0\t1\t0,5\t1,5\t0,5\t0,5\tNo"
  )
  vi.mocked(downloadBlob).mockImplementationOnce(() => {
    throw Error("failed")
  })
  fireEvent.click(button(m.download))
  expect(screen.getByRole("alert").textContent).toBe(m.failed)
  fireEvent.click(button(m.download))
  expect(screen.queryByRole("alert")).toBeNull()
  const [blob, file] = vi.mocked(downloadBlob).mock.calls[1]!
  expect(file).toBe("critical-path.csv")
  const rows = readCsvRows(await blob.text())
  expect(rows[2]).toEqual([
    "B",
    "",
    "1",
    "0",
    "1",
    "0.5",
    "1.5",
    "0.5",
    "0.5",
    "No",
  ])
  expect(rows[3]).toEqual([
    "C",
    "A, B",
    "0",
    "1.5",
    "1.5",
    "1.5",
    "1.5",
    "0",
    "0",
    "Yes",
  ])
})
