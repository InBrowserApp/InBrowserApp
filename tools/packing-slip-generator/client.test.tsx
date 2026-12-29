import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function open(lang = "en") {
  render(<Client lang={lang} messages={m} />)
  const button = (name: string) => screen.getByRole("button", { name })
  const print = button(m.print) as HTMLButtonElement
  expect(print.disabled).toBe(true)
  fireEvent.click(button(m.example))
  expect((button(m.example) as HTMLButtonElement).disabled).toBe(true)
  expect(print.disabled).toBe(false)
  expect(document.activeElement).toBe(screen.getByLabelText(m.order))
  return { button, print }
}
test("prints only this parcel and clears private details", () => {
  vi.stubGlobal("print", vi.fn())
  const { button, print } = open()
  const slip = document.querySelector(".slip-print")!
  const lastGroup = slip.querySelector("tbody:last-child")!
  expect(lastGroup.querySelectorAll("tr").length).toBe(2)
  expect(lastGroup.textContent).toContain(m.sampleOther)
  expect(lastGroup.textContent).toContain("Total units 3")
  expect(slip.textContent).toContain(m.sampleNote)
  expect(slip.textContent).not.toMatch(/price|tax|payment/i)
  fireEvent.click(print)
  expect(window.print).toHaveBeenCalledOnce()
  fireEvent.click(button(m.clear))
  expect((button(m.clear) as HTMLButtonElement).disabled).toBe(true)
  expect((button(m.example) as HTMLButtonElement).disabled).toBe(false)
  expect(document.querySelector(".slip-print")?.textContent).toBe(m.hint)
  expect(document.activeElement).toBe(screen.getByLabelText(m.order))
})
test("requires complete lines and supports localized whole units", () => {
  const { print, button } = open("ar")
  const qty = screen.getAllByLabelText(m.quantity)[0]!
  for (const value of ["", "0", "1.1", "1.0000000000000000001", "-2", "1e2"]) {
    fireEvent.change(qty, { target: { value } })
    expect(print.disabled).toBe(true)
    expect(screen.getByText(m.invalid)).toBeDefined()
    expect(document.querySelector(".slip-print")?.textContent).toBe(m.hint)
  }
  fireEvent.change(qty, { target: { value: "٣" } })
  expect(print.disabled).toBe(false)
  fireEvent.click(button(m.add))
  expect(print.disabled).toBe(true)
  fireEvent.click(screen.getAllByRole("button", { name: /Remove item/ })[2]!)
  expect(print.disabled).toBe(false)
})

test("keeps the order while editing a shipment and omits an empty SKU column", () => {
  const { print } = open()
  const order = screen.getByLabelText(m.order)
  fireEvent.change(order, { target: { value: "   " } })
  expect(print.disabled).toBe(true)
  fireEvent.change(order, { target: { value: "G-120" } })
  for (const sku of screen.getAllByLabelText(/SKU/)) {
    fireEvent.change(sku, { target: { value: "" } })
  }
  const slip = document.querySelector(".slip-print")!
  expect(slip.textContent).toContain("G-120")
  expect(slip.querySelectorAll("th")).toHaveLength(2)
  expect(slip.textContent).not.toContain("SKU")
})

test("updates the printable slip when packing the next box of an order", () => {
  const { print, button } = open()
  const edit = (field: HTMLElement, value: string) =>
    fireEvent.change(field, { target: { value } })
  fireEvent.click(button(m.remove + " 1"))
  edit(screen.getByLabelText(m.quantity), "2")
  edit(screen.getByLabelText(/^Package reference/), "Box 2 of 2")
  edit(screen.getByLabelText(/^Notes/), "")
  const slip = document.querySelector(".slip-print")!
  expect(slip.textContent).toContain("Box 2 of 2")
  expect(slip.textContent).toContain("Total units 2")
  expect(slip.textContent).toContain(m.sampleOther)
  expect(slip.textContent).not.toContain(m.sampleItem)
  expect(slip.textContent).not.toContain(m.sampleNote)
  expect(slip.textContent).toContain("PN-02")
  expect(slip.textContent).not.toContain("NB-01")
  edit(screen.getByLabelText(m.to), "  ")
  expect(print.disabled).toBe(true)
  expect(document.querySelector(".slip-print")?.textContent).toBe(m.hint)
})

test("keeps keyboard focus near the removed item on a long slip", () => {
  const { button } = open()
  fireEvent.click(button(m.add))
  const items = screen.getAllByRole("textbox", { name: /^Item \d+$/ })
  expect(
    screen.getByRole("group", { name: "Item 2" }).contains(items[1]!)
  ).toBe(true)
  fireEvent.click(button("Remove item 2"))
  expect(document.activeElement).toBe(items[2])
  fireEvent.click(button("Remove item 2"))
  expect(document.activeElement).toBe(items[0])
})

test("creates a minimal slip without loading sample or optional details", () => {
  render(<Client lang="en" messages={m} />)
  const edit = (name: string, value: string) =>
    fireEvent.change(screen.getByRole("textbox", { name }), {
      target: { value },
    })
  edit(m.order, "Ref-42")
  edit(m.from, "Paper Studio")
  edit(m.to, "Alex Lee\nSeattle")
  edit(m.item + " 1", "Blue notebook")
  const slip = document.querySelector(".slip-print")!
  expect(slip.textContent).toContain("Alex Lee\nSeattle")
  expect(slip.textContent).toContain("Total units 1")
  for (const label of [m.sku, m.parcel, m.notes])
    expect(slip.textContent).not.toContain(label)
})

test("totals whole units exactly and keeps a blank row out of print", () => {
  const { print, button } = open()
  fireEvent.change(screen.getAllByLabelText(m.quantity)[0]!, {
    target: { value: "9007199254740992" },
  })
  expect(document.querySelector(".slip-print")?.textContent).toContain(
    "Total units 9007199254740993"
  )
  fireEvent.click(button(m.add))
  expect(document.querySelector(".slip-print table")).toBeNull()
  fireEvent.change(screen.getByLabelText("Item 3", { selector: "input" }), {
    target: { value: "Extra mug" },
  })
  expect(print.disabled).toBe(false)
})

test("ignores invisible-only fields without altering names that use joiners", () => {
  const { print } = open()
  const invisible = " \u200b\u200f\u2066\u2069 "
  const edit = (el: HTMLElement, value: string) =>
    fireEvent.change(el, { target: { value } })
  for (const el of [
    screen.getByLabelText(m.order),
    screen.getByLabelText(m.from),
    screen.getByLabelText(m.to),
    screen.getByRole("textbox", { name: "Item 1" }),
  ]) {
    edit(el, invisible)
    expect(print.disabled).toBe(true)
    expect(document.querySelector(".slip-print")?.textContent).toBe(m.hint)
    edit(el, "نام\u200cخانوادگی")
  }
  const skus = screen.getAllByLabelText(/^SKU/)
  edit(skus[0]!, invisible)
  expect(
    document.querySelector(".slip-print tbody td:nth-child(2)")?.textContent
  ).toBe("—")
  edit(skus[1]!, invisible)
  expect(print.disabled).toBe(false)
  const slip = document.querySelector(".slip-print")!
  expect(slip.querySelectorAll("th")).toHaveLength(2)
  expect(slip.textContent).toContain("نام\u200cخانوادگی")
})
