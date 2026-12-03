import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { readCsvRows } from "@workspace/record-csv"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import SeatingChart from "./client"
import { STORAGE_KEY } from "./model"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(() => {
  cleanup()
  localStorage.clear()
  vi.restoreAllMocks()
  vi.clearAllMocks()
})

function button(name: string | RegExp) {
  return screen.getByRole("button", { name })
}

function dialog() {
  return within(screen.getByRole("dialog"))
}

function openImport() {
  fireEvent.click(button(m.importGuests))
  return dialog()
}

function drag(source: HTMLElement, target: HTMLElement) {
  const dataTransfer = new DataTransfer()
  fireEvent.dragStart(source, { dataTransfer })
  fireEvent.dragOver(target, { dataTransfer })
  fireEvent.dragLeave(target, { dataTransfer })
  fireEvent.dragOver(target, { dataTransfer })
  fireEvent.drop(target, { dataTransfer })
  fireEvent.dragEnd(source, { dataTransfer })
}

test("revises a chart, checks it for seating issues, and exports for the welcome desk", async () => {
  const app = render(<SeatingChart language="en" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.eventName), {
    target: { value: "Winter Dinner" },
  })
  const importForm = openImport()
  fireEvent.change(importForm.getByLabelText(m.pasteNames), {
    target: { value: "Name\nMaya Wilson\nAvery Kim" },
  })
  fireEvent.click(importForm.getByRole("button", { name: m.importGuests }))
  expect(
    screen.getByRole("button", { name: "Unassigned guests (2)" })
  ).toBeTruthy()

  fireEvent.click(button(m.addTable))
  fireEvent.click(button(m.addTable))
  fireEvent.click(button(/^Table 1\./))
  fireEvent.change(dialog().getByLabelText(m.tableName), {
    target: { value: "Window" },
  })
  fireEvent.change(dialog().getByLabelText(m.capacity), {
    target: { value: "1" },
  })
  fireEvent.change(dialog().getByLabelText(m.shape), {
    target: { value: "rectangle" },
  })
  fireEvent.click(dialog().getByRole("button", { name: m.save }))
  drag(button("Choose a table for Maya Wilson"), button(/^Window\./))
  drag(button("Choose a table for Avery Kim"), button(/^Window\./))
  expect(screen.getByText("Tables over capacity (1)")).toBeTruthy()
  expect(screen.getByText("1 over capacity")).toBeTruthy()

  fireEvent.click(button("Choose a table for Maya Wilson"))
  const assignment = dialog().getByLabelText<HTMLSelectElement>(m.table)
  const table2 = within(assignment).getByRole<HTMLOptionElement>("option", {
    name: "Table 2",
  })
  fireEvent.change(assignment, { target: { value: table2.value } })
  fireEvent.click(dialog().getByRole("button", { name: m.save }))
  expect(screen.getByText(m.ready)).toBeTruthy()
  drag(button(/^Table 2\./), button(/^Window\./))
  const room = within(screen.getByRole("region", { name: m.roomLayout }))
  expect(room.getAllByRole("button")[1]?.getAttribute("aria-label")).toMatch(
    /^Table 2\./
  )

  fireEvent.pointerDown(button(m.exports), {
    button: 0,
    ctrlKey: false,
    pointerType: "mouse",
  })
  fireEvent.click(screen.getByRole("menuitem", { name: m.exportCsv }))
  const [blob, filename] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(filename).toBe("check-in-list.csv")
  expect(readCsvRows(await blob.text())).toEqual([
    [m.guestName, m.table, m.checkedIn],
    ["Avery Kim", "Window", ""],
    ["Maya Wilson", "Table 2", ""],
  ])

  app.unmount()
  render(<SeatingChart language="en" messages={m} />)
  expect(screen.getByDisplayValue("Winter Dinner")).toBeTruthy()
  expect(screen.getByText(m.ready)).toBeTruthy()
  fireEvent.click(button(/^Window\./))
  fireEvent.click(dialog().getByRole("button", { name: m.removeTable }))
  fireEvent.change(screen.getByRole("searchbox"), {
    target: { value: "no match" },
  })
  expect(screen.getByText(m.noMatches)).toBeTruthy()
  fireEvent.click(button("Unassigned guests (1)"))
  expect(button("Choose a table for Avery Kim")).toBeTruthy()
  expect(
    screen.queryByRole("button", { name: "Choose a table for Maya Wilson" })
  ).toBeNull()
})

test("keeps the editable example separate from the saved guest list", () => {
  render(<SeatingChart language="en" messages={m} />)
  fireEvent.click(button(m.example))
  expect(screen.getByText("Tables over capacity (1)")).toBeTruthy()
  fireEvent.click(button("Table 1"))
  fireEvent.click(dialog().getByRole("button", { name: m.moveLater }))
  fireEvent.click(dialog().getByRole("button", { name: m.moveEarlier }))
  fireEvent.click(dialog().getByRole("button", { name: m.cancel }))
  fireEvent.click(button(m.exitExample))
  expect(screen.queryByText("Avery Kim")).toBeNull()
  expect(screen.getByText(m.emptyLayout)).toBeTruthy()
  const name = screen.getByRole("textbox", { name: m.guestName })
  fireEvent.change(name, { target: { value: "Real Guest" } })
  fireEvent.click(button(m.addGuest))
  expect(localStorage.getItem(STORAGE_KEY)).toContain("Real Guest")
  expect(localStorage.getItem(STORAGE_KEY)).not.toContain("Avery Kim")
  expect(screen.queryByRole("button", { name: m.example })).toBeNull()

  fireEvent.click(button("Choose a table for Real Guest"))
  fireEvent.change(dialog().getByLabelText(m.guestName), {
    target: { value: "Renamed Guest" },
  })
  fireEvent.click(dialog().getByRole("button", { name: m.save }))
  fireEvent.click(button("Choose a table for Renamed Guest"))
  fireEvent.click(dialog().getByRole("button", { name: m.removeGuest }))
  expect(screen.getByText(m.noGuests)).toBeTruthy()
})

test("recovers from an empty or malformed import and ignores a CSV after cancellation", async () => {
  render(<SeatingChart language="en" messages={m} />)
  const form = openImport()
  fireEvent.change(form.getByLabelText(m.pasteNames), {
    target: { value: "Name\tNotes\n\tOther" },
  })
  fireEvent.click(form.getByRole("button", { name: m.importGuests }))
  expect(form.getByRole("alert").textContent).toBe(m.importError)

  const upload = form.getByLabelText(m.uploadCsv)
  const invalid = new File(['Name,Notes\n"Unclosed,Example'], "invalid.csv")
  fireEvent.change(upload, { target: { files: [invalid] } })
  fireEvent.click(form.getByRole("button", { name: m.importGuests }))
  expect((await form.findByRole("alert")).textContent).toBe(m.fileError)

  const pending = new File([], "pending.csv")
  let resolve!: (value: string) => void
  vi.spyOn(pending, "text").mockReturnValue(
    new Promise((done) => {
      resolve = done
    })
  )
  fireEvent.change(upload, { target: { files: [pending] } })
  fireEvent.click(form.getByRole("button", { name: m.importGuests }))
  fireEvent.click(form.getAllByRole("button", { name: m.cancel })[0]!)
  await act(async () => resolve("Name\nAccidental Guest"))
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
  expect(screen.queryByText("Accidental Guest")).toBeNull()

  const retry = openImport()
  fireEvent.change(retry.getByLabelText(m.uploadCsv), {
    target: { files: [new File(['Name\n"Lee, Ashley"'], "guests.csv")] },
  })
  fireEvent.click(retry.getByRole("button", { name: m.importGuests }))
  expect(
    await screen.findByRole("button", {
      name: "Choose a table for Lee, Ashley",
    })
  ).toBeTruthy()
})
