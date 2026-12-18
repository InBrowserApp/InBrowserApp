import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Client from "./client"
import m from "./messages/en.json"

afterEach(cleanup)
function enter(value: string) {
  fireEvent.change(screen.getByRole("textbox"), { target: { value } })
}

test("keeps line numbers and distinguishes missing, incorrect and valid digits", () => {
  render(<Client messages={m} />)
  screen.getByText(m.added)
  enter(" 4006381333931 \n\n4006381333932\nabc\n12")
  screen.getByText(m.valid)
  screen.getByText("3")
  screen.getByText("Incorrect digit. Expected 1.")
  screen.getByText(m.digits)
  screen.getByText("Enter 12 or 13 digits.")
  expect(screen.getByText(m.copy).closest("button")!.disabled).toBe(true)
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.queryByRole("list")).toBeNull()
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "8" } })
  fireEvent.click(screen.getByText(m.example))
  expect((screen.getByRole("textbox") as HTMLTextAreaElement).value).toBe(
    "0234567"
  )
  expect(screen.getByRole("listitem").textContent).toContain("02345673")
})

test("rejects oversized input instead of copying a partial batch", () => {
  render(<Client messages={m} />)
  for (const input of ["0".repeat(20001), "400638133393\n".repeat(501)]) {
    enter(input)
    screen.getByText(m.limit)
    expect(screen.queryByText(m.copy)).toBeNull()
  }
  enter("400638133393\n".repeat(500))
  expect(screen.getAllByRole("listitem")).toHaveLength(500)
})

test("switches sample codes with the format and leaves pasted codes alone", () => {
  render(<Client messages={m} />)
  const select = screen.getByRole("combobox")
  const field = screen.getByRole("textbox") as HTMLTextAreaElement
  fireEvent.change(select, { target: { value: "8" } })
  expect(field.value).toBe("0234567")
  enter("416000336108")
  fireEvent.change(select, { target: { value: "12" } })
  expect(field.value).toBe("416000336108")
  screen.getByText(m.valid)
})
