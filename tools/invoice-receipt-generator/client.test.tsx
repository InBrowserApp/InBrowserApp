import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"

import Client from "./client"
import messages from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

const item = (number: number) =>
  within(
    screen.getByRole("group", {
      name: messages.item.replace("{number}", String(number)),
    })
  )

function change(field: HTMLElement, value: string) {
  fireEvent.change(field, { target: { value } })
}

const printButton = () =>
  screen.getByRole<HTMLButtonElement>("button", { name: messages.print })

function documentDetails(
  dateLabel = messages.issueDate,
  customer = "Customer"
) {
  change(screen.getByLabelText(messages.number), "INV-2026-001")
  change(screen.getByLabelText(dateLabel), "2026-11-30")
  change(screen.getByLabelText(messages.seller), "Seller\nMain Street")
  if (customer) change(screen.getByLabelText(messages.customer), customer)
}

test("prints a ready invoice with only calculated document content in the print portal", () => {
  const print = vi.fn()
  vi.stubGlobal("print", print)
  render(<Client lang="en" messages={messages} />)
  expect(printButton().disabled).toBe(true)
  documentDetails()
  change(screen.getByLabelText(messages.dueDate), "2026-12-20")
  change(item(1).getByLabelText(messages.description), "Design work")
  change(item(1).getByLabelText(messages.quantity), "2")
  change(item(1).getByLabelText(messages.unitPrice), "50")
  fireEvent.click(screen.getByRole("button", { name: messages.addItem }))
  expect(document.activeElement).toBe(
    item(2).getByLabelText(messages.description)
  )
  change(item(2).getByLabelText(messages.description), "Setup")
  change(item(2).getByLabelText(messages.unitPrice), "25")
  change(screen.getByLabelText(messages.taxRate), "10")
  change(screen.getByLabelText(messages.notes), "Thank you")
  expect(printButton().disabled).toBe(false)
  const paper = document.querySelector(".invoice-print")
  expect(paper?.textContent).toContain("137.50")
  expect(paper?.textContent).toContain(messages.amountDue)
  expect(paper?.textContent).toContain("Dec 20, 2026")
  expect(paper?.textContent).toContain("Thank you")
  expect(paper?.querySelector("input")).toBeNull()
  fireEvent.click(printButton())
  expect(print).toHaveBeenCalledOnce()
})

test("keeps line items when changing to a receipt with a different date and optional customer", () => {
  render(<Client lang="en" messages={messages} />)
  documentDetails(messages.issueDate, "")
  change(item(1).getByLabelText(messages.description), "Consultation")
  change(item(1).getByLabelText(messages.unitPrice), "20")
  expect(printButton().disabled).toBe(true)
  fireEvent.click(screen.getByRole("radio", { name: messages.receipt }))
  expect(printButton().disabled).toBe(true)
  change(screen.getByLabelText(messages.paymentDate), "2026-12-01")
  change(screen.getByLabelText(messages.paymentMethod), "Bank transfer")
  expect(printButton().disabled).toBe(false)
  expect(item(1).getByLabelText(messages.description)).toHaveProperty(
    "value",
    "Consultation"
  )
  const paper = document.querySelector(".invoice-print")
  expect(paper?.textContent).toContain(messages.amountPaid)
  expect(paper?.textContent).toContain("Dec 1, 2026")
  expect(paper?.textContent).toContain("Bank transfer")
  expect(paper?.textContent).not.toContain(messages.customer)
})

test("handles incomplete lines, editable currency, and invalid numeric values", () => {
  render(<Client lang="en" messages={messages} />)
  documentDetails()
  change(item(1).getByLabelText(messages.description), "Service")
  change(item(1).getByLabelText(messages.quantity), "0")
  change(item(1).getByLabelText(messages.unitPrice), "-1")
  expect(item(1).getByText(messages.quantityError)).toBeTruthy()
  expect(item(1).getByText(messages.priceError)).toBeTruthy()
  expect(printButton().disabled).toBe(true)
  change(item(1).getByLabelText(messages.quantity), "1")
  change(item(1).getByLabelText(messages.unitPrice), "1.5")
  change(screen.getByLabelText(messages.currency), "JP")
  expect(screen.getByText(messages.currencyError)).toBeTruthy()
  expect(printButton().disabled).toBe(true)
  change(screen.getByLabelText(messages.currency), "")
  expect(screen.getByText(messages.currencyError)).toBeTruthy()
  change(screen.getByLabelText(messages.currency), "jpy")
  change(screen.getByLabelText(messages.taxRate), "-1")
  expect(screen.getByText(messages.taxError)).toBeTruthy()
  change(screen.getByLabelText(messages.taxRate), "")
  expect(printButton().disabled).toBe(false)
  const paper = document.querySelector(".invoice-print")
  expect(paper?.textContent).toContain("JPY")
  expect(
    paper?.querySelector(".invoice-totals > div:last-child dd")?.textContent
  ).toBe("2")
  const add = screen.getByRole("button", { name: messages.addItem })
  fireEvent.click(add)
  change(item(2).getByLabelText(messages.description), "Incomplete")
  expect(printButton().disabled).toBe(true)
  expect(screen.getByText(messages.incompleteItems)).toBeTruthy()
  fireEvent.click(item(2).getByRole("button", { name: "Remove item 2" }))
  expect(document.activeElement).toBe(add)
  expect(printButton().disabled).toBe(false)
})

test("keeps precise line factors visible and blocks an invalid supplied due date", () => {
  render(<Client lang="en" messages={messages} />)
  documentDetails()
  change(item(1).getByLabelText(messages.description), "Units")
  change(item(1).getByLabelText(messages.quantity), "10000000000")
  change(item(1).getByLabelText(messages.unitPrice), "0.0000000002")
  const cells = document.querySelectorAll(".invoice-print tbody td")
  expect(cells[2]?.textContent).toBe("0.0000000002")
  expect(cells[3]?.textContent).toBe("2.00")
  const dueDate = screen.getByLabelText<HTMLInputElement>(messages.dueDate)
  const validity = vi.spyOn(dueDate, "validity", "get").mockReturnValue({
    ...dueDate.validity,
    badInput: true,
  })
  fireEvent.input(dueDate)
  expect(printButton().disabled).toBe(true)
  expect(screen.getByText(messages.invalidDate)).toBeTruthy()
  validity.mockRestore()
  fireEvent.input(dueDate)
  expect(printButton().disabled).toBe(false)
  expect(screen.queryByText(messages.invalidDate)).toBeNull()
})
