import { fireEvent, render, screen } from "@testing-library/react"
import { expect, test } from "vitest"
import SqlInsertToCsvConverter from "./client"
import m from "./messages/en.json"
import { maxBytes } from "./core/limits"

test("checks the UTF-8 size after replacing selected text and recovers on edit", () => {
  const view = render(<SqlInsertToCsvConverter lang="en" messages={m} />)
  const field = screen.getByRole<HTMLTextAreaElement>("textbox", {
    name: m.source,
  })
  const edit = (value: string) => fireEvent.change(field, { target: { value } })
  const paste = (value: string) =>
    fireEvent.paste(field, { clipboardData: { getData: () => value } })
  edit("INSERT INTO t VALUES (1)")
  field.select()
  expect(paste("a".repeat(maxBytes))).toBe(true)
  expect(paste("茶".repeat(Math.ceil(maxBytes / 3)))).toBe(false)
  expect(field.value).toBe("INSERT INTO t VALUES (1)")
  screen.getByText(m.limit)
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: m.download }).disabled
  ).toBe(true)
  edit("INSERT INTO t VALUES (1)        ;")
  expect(screen.queryByText(m.limit)).toBeNull()
  expect(screen.getByRole("status").textContent).toBe(m.busy)
  view.unmount()
})
