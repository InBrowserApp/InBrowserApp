import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { documentMessages } from "@tool/invoice-receipt-generator/messages"
import Client from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const common = await documentMessages("en")
const printButton = () =>
  screen.getByRole<HTMLButtonElement>("button", { name: common.print })
const change = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
const paper = () => document.querySelector(".invoice-print")
function order(lang = "en") {
  render(<Client lang={lang} common={common} messages={m} />)
  expect(screen.queryByRole("radio")).toBeNull()
  expect(printButton().disabled).toBe(true)
  change(m.number, "PO-123")
  change(m.issueDate, "2026-06-01")
  change(m.seller, "North Distribution")
  change(m.customer, "Park Studio")
  change(common.description, "Shipping cartons")
  change(common.quantity, "12")
  change(common.unitPrice, "8.50")
}

test("prints only the buyer’s order, including delivery instructions and rounded totals", () => {
  const print = vi.fn()
  vi.stubGlobal("print", print)
  order()
  expect(paper()?.textContent).not.toContain(m.shipTo)
  change(m.shipTo, "Studio B\nLoading dock 4")
  change(m.dueDate, "2026-06-05")
  change(m.notes, "Net 30")
  fireEvent.click(screen.getByRole("button", { name: common.addItem }))
  const second = within(screen.getByRole("group", { name: "Item 2" }))
  fireEvent.change(second.getByLabelText(common.description), {
    target: { value: "Tape rolls" },
  })
  expect(paper()).toBeNull()
  fireEvent.change(second.getByLabelText(common.quantity), {
    target: { value: "3" },
  })
  fireEvent.change(second.getByLabelText(common.unitPrice), {
    target: { value: "6" },
  })
  change(common.taxRate, "5")
  for (const value of [
    m.title,
    m.amountDue,
    "PO-123",
    "North Distribution",
    "Park Studio",
    "Jun 5, 2026",
    "Studio B\nLoading dock 4",
    "Net 30",
    "Tax (5%)",
    "126.00",
  ])
    expect(paper()?.textContent).toContain(value)
  expect(paper()?.textContent).not.toContain(common.invoice)
  fireEvent.click(printButton())
  expect(print).toHaveBeenCalledOnce()
})
test("rejects a delivery before the order date, allows same-day delivery and updates when the order date changes", () => {
  order()
  change(m.dueDate, "2026-05-31")
  expect(screen.getByText(m.deliveryError)).toBeTruthy()
  expect(paper()).toBeNull()
  change(m.issueDate, "2026-05-31")
  expect(printButton().disabled).toBe(false)
  change(common.currency, "JPY")
  change(common.unitPrice, "12.125")
  expect(paper()?.textContent).toContain("146")
  change(m.customer, " ")
  expect(paper()).toBeNull()
})
test("retains the quoted unit price when display formatting would lose precision", () => {
  order()
  change(common.unitPrice, "0.123456789012345678901")
  expect(paper()?.textContent).toContain("0.123456789012345678901")
})

test("blocks unknown currency codes before formatting and recovers with a recognized currency", () => {
  order()
  change(common.currency, "JYP")
  expect(screen.getByText(m.currencyError)).toBeTruthy()
  expect(paper()).toBeNull()
  change(common.currency, "jpy")
  expect(paper()?.textContent).toContain("JPY")
  expect(printButton().disabled).toBe(false)
})
test("an unfinished order date blocks printing until the browser accepts it", () => {
  order()
  const date = screen.getByLabelText<HTMLInputElement>(m.issueDate)
  const validity = vi
    .spyOn(date, "validity", "get")
    .mockReturnValue({ ...date.validity, badInput: true })
  fireEvent.input(date)
  expect(screen.getByText(common.invalidDate)).toBeTruthy()
  expect(paper()).toBeNull()
  validity.mockRestore()
  fireEvent.input(date)
  expect(printButton().disabled).toBe(false)
})

test("places the percent sign before a Turkish tax rate without rounding the input", () => {
  order("tr")
  change(common.unitPrice, "8,50")
  change(common.taxRate, "5,125")
  expect(paper()?.textContent).toContain("(%5,125)")
})
