import { fireEvent, render, screen } from "@testing-library/react"
import { expect, test } from "vitest"
import FixedWidthToCsvConverter from "./client"
import m from "./messages/en.json"
import { maxBytes } from "./core/limits"

test("checks the UTF-8 size after replacing selected text and recovers on edit", () => {
  const view = render(<FixedWidthToCsvConverter lang="en" messages={m} />)
  const field = screen.getByRole<HTMLTextAreaElement>("textbox", {
    name: m.source,
  })
  const edit = (value: string) => fireEvent.change(field, { target: { value } })
  const paste = (value: string) =>
    fireEvent.paste(field, { clipboardData: { getData: () => value } })
  edit("1234Ada")
  field.select()
  expect(paste("a".repeat(maxBytes))).toBe(true)
  expect(paste("茶".repeat(Math.ceil(maxBytes / 3)))).toBe(false)
  expect(field.value).toBe("1234Ada")
  screen.getByText(m.limit)
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: m.download }).disabled
  ).toBe(true)
  edit("1234Ada         North")
  expect(screen.queryByText(m.limit)).toBeNull()
  expect(screen.getByRole("status").textContent).toBe(m.busy)
  view.unmount()
})
