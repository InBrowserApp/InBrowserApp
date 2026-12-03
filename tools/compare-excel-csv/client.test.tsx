// @vitest-environment jsdom

import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { afterEach, expect, it, vi } from "vitest"
import { utils, write } from "xlsx"
import Client from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

function selectFile(
  input: HTMLInputElement,
  contents: string | ArrayBuffer,
  name: string
) {
  fireEvent.change(input, { target: { files: [new File([contents], name)] } })
}

it("shows the example immediately and exports all changes even after filtering", async () => {
  render(<Client messages={m} lang="en" />)
  expect(screen.getByRole("button", { name: m.compare })).toHaveProperty(
    "disabled",
    true
  )
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  screen.getByRole("cell", { name: "27.95" })
  fireEvent.change(screen.getByRole("combobox", { name: m.status }), {
    target: { value: "changed" },
  })
  expect(screen.getAllByRole("row")).toHaveLength(2)
  fireEvent.click(screen.getByRole("button", { name: m.download }))
  const [csv, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("comparison-report.csv")
  expect(await csv.text()).toContain("Added,ST-220,Product,,Monitor stand")
})

it("uses the selected worksheet, asks for renamed keys and recovers from bad files", async () => {
  const { container } = render(<Client messages={m} lang="en" />)
  const [original, updated] = Array.from(
    container.querySelectorAll<HTMLInputElement>("input[type=file]")
  )
  const book = utils.book_new()
  utils.book_append_sheet(book, utils.aoa_to_sheet([]), "Empty")
  utils.book_append_sheet(
    book,
    utils.aoa_to_sheet([
      ["SKU", "Price"],
      ["0007", "4"],
    ]),
    "Prices"
  )
  const bytes: ArrayBuffer = write(book, { type: "array", bookType: "xlsx" })
  selectFile(original!, bytes, "original.xlsx")
  await screen.findByText("original.xlsx")
  const sheet = screen.getByRole("combobox", { name: m.worksheet })
  expect(sheet).toHaveProperty("value", "1")
  fireEvent.change(sheet, { target: { value: "0" } })
  expect(screen.getByText(m.emptySheet)).toBeTruthy()
  fireEvent.change(sheet, { target: { value: "1" } })
  const compare = screen.getByRole("button", { name: m.compare })
  selectFile(updated!, "Product,Price\n0007,5\n0007,6", "duplicate.csv")
  await screen.findByText("duplicate.csv")
  expect(compare).toHaveProperty("disabled", true)
  const key = (side: string) =>
    within(screen.getByRole("group", { name: side })).getByRole("combobox", {
      name: m.keyColumn,
    })
  fireEvent.change(key(m.original), { target: { value: "0" } })
  fireEvent.change(key(m.updated), { target: { value: "0" } })
  fireEvent.click(compare)
  expect(screen.getByRole("alert").textContent).toBe(m.keyIssues)
  expect(screen.getAllByText(/Duplicate key/)).toHaveLength(2)

  selectFile(updated!, 'Product,Price\n0007,"bad', "broken.csv")
  await screen.findByText(m.invalid)
  expect(screen.getByText("duplicate.csv")).toBeTruthy()
  expect(screen.queryByRole("alert")).toBeNull()

  selectFile(updated!, "Product,Price\n0007,4", "corrected.csv")
  await screen.findByText("corrected.csv")
  fireEvent.change(key(m.updated), { target: { value: "0" } })
  fireEvent.click(compare)
  expect(screen.getByText(m.noChanges)).toBeTruthy()
})

it("paginates details and restarts the preview when filtered", async () => {
  const { container } = render(<Client messages={m} lang="en" />)
  const [original, updated] = Array.from(
    container.querySelectorAll<HTMLInputElement>("input[type=file]")
  )
  selectFile(original!, "ID,Price", "empty.csv")
  selectFile(
    updated!,
    ["ID,Price", ...Array.from({ length: 51 }, (_, id) => `P${id},1`)].join(
      "\n"
    ),
    "prices.csv"
  )
  await screen.findByText("prices.csv")
  await screen.findByText("empty.csv")
  fireEvent.click(screen.getByRole("button", { name: m.compare }))
  expect(screen.getAllByRole("row")).toHaveLength(51)
  fireEvent.click(screen.getByRole("button", { name: m.next }))
  expect(screen.getAllByRole("row")).toHaveLength(2)
  fireEvent.click(screen.getByRole("button", { name: m.previous }))
  fireEvent.change(screen.getByRole("combobox", { name: m.status }), {
    target: { value: "removed" },
  })
  expect(screen.getByText(m.noFilteredChanges)).toBeTruthy()
})
