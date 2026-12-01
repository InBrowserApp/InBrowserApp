import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, expect, test } from "vitest"

import Client from "./client"
import messages from "./messages/en.json"

afterEach(cleanup)

const card = (number: number) =>
  within(
    screen.getByRole("region", {
      name: messages.offer.replace("{number}", String(number)),
    })
  )

function changeField(
  number: number,
  name: string,
  value: string,
  role = "textbox"
) {
  fireEvent.change(card(number).getByRole(role, { name }), {
    target: { value },
  })
}

function chooseCategory(name: string) {
  fireEvent.click(screen.getByRole("radio", { name }))
}

test("changes the comparison unit while ranking mixed package sizes", () => {
  render(<Client lang="en" messages={messages} />)
  expect(card(1).getByRole("status").textContent).toContain("0.90")
  expect(card(2).getByRole("status").textContent).toContain("0.72")
  expect(card(2).getByText(messages.lowest)).toBeTruthy()

  changeField(1, messages.quantityUnit, "kg", "combobox")
  changeField(1, messages.sizePerPack, "0.4")
  fireEvent.change(screen.getByRole("combobox", { name: messages.pricePer }), {
    target: { value: "kg" },
  })
  expect(card(1).getByRole("status").textContent).toContain("9.00")
  expect(card(2).getByRole("status").textContent).toContain("7.20")
})

test("keeps inputs by category and detects exact multipack ties", () => {
  render(<Client lang="en" messages={messages} />)
  changeField(1, messages.totalPrice, "1.40")
  chooseCategory(messages.volume)
  changeField(1, messages.totalPrice, "4.80")
  changeField(1, messages.packs, "2")
  changeField(2, messages.totalPrice, "4.80")
  expect(screen.getAllByText(messages.tied)).toHaveLength(2)
  expect(card(2).getByRole("status").textContent).toContain("0.48")

  chooseCategory(messages.weight)
  expect(
    card(1).getByRole("textbox", { name: messages.totalPrice })
  ).toHaveProperty("value", "1.40")
  chooseCategory(messages.volume)
  expect(card(1).getByRole("textbox", { name: messages.packs })).toHaveProperty(
    "value",
    "2"
  )
})

test("allows free offers and recovers from invalid or incomplete fields", () => {
  render(<Client lang="en" messages={messages} />)
  changeField(1, messages.totalPrice, "-1")
  expect(card(1).getByText(messages.priceError)).toBeTruthy()
  expect(screen.queryByText(messages.lowest)).toBeNull()
  changeField(1, messages.totalPrice, "0")
  expect(card(1).getByText(messages.lowest)).toBeTruthy()
  changeField(1, messages.sizePerPack, "0")
  expect(card(1).getByText(messages.sizeError)).toBeTruthy()
  changeField(1, messages.sizePerPack, "")
  expect(card(1).getByText(messages.emptyResult)).toBeTruthy()
  expect(card(1).queryByText(messages.sizeError)).toBeNull()

  chooseCategory(messages.count)
  expect(screen.queryByRole("combobox")).toBeNull()
  changeField(1, messages.itemsPerPack, "1.5")
  expect(card(1).getByText(messages.itemsError)).toBeTruthy()
  changeField(1, messages.itemsPerPack, "6")
  changeField(1, messages.packs, "1.5")
  expect(card(1).getByText(messages.packsError)).toBeTruthy()
})

test("adds and removes offers with useful focus and a maximum of four", () => {
  render(<Client lang="en" messages={messages} />)
  const add = screen.getByRole("button", { name: messages.addOffer })
  fireEvent.click(add)
  expect(document.activeElement).toBe(
    card(3).getByRole("textbox", { name: messages.totalPrice })
  )
  fireEvent.click(add)
  expect(add.getAttribute("aria-disabled")).toBe("true")
  fireEvent.click(add)
  expect(screen.getAllByRole("region")).toHaveLength(4)
  fireEvent.click(card(3).getByRole("button", { name: "Remove offer 3" }))
  expect(document.activeElement).toBe(add)
  expect(screen.getAllByRole("region")).toHaveLength(3)
  expect(add.getAttribute("aria-disabled")).toBe("false")
})

test("formats local decimals, small values, and extreme finite amounts", () => {
  render(<Client lang="de" messages={messages} />)
  changeField(1, messages.totalPrice, "4,20")
  expect(card(1).getByRole("status").textContent).toContain("1,05")
  changeField(1, messages.totalPrice, "1e-12")
  expect(card(1).getByRole("status").textContent).toContain("E")
  changeField(1, messages.totalPrice, "1e308")
  changeField(1, messages.sizePerPack, "1e-300")
  expect(card(1).getByRole("status").textContent).not.toContain("∞")
})
