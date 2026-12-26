import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it } from "vitest"
import Tool from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
it("recovers a local number by selecting a region and clears previous copy options", () => {
  render(<Tool lang="en" messages={m} />)
  const phone = screen.getByLabelText(m.phone)
  fireEvent.click(screen.getByText(m.example))
  expect(document.activeElement).toBe(phone)
  screen.getByText("+442079460958")
  fireEvent.change(phone, { target: { value: "202-555-0148 ext. 23" } })
  screen.getByText(m.missing)
  expect(screen.queryByText("+442079460958")).toBeNull()
  fireEvent.change(screen.getByLabelText(m.region), { target: { value: "US" } })
  screen.getByText("tel:+12025550148;ext=23")
  screen.getByRole("button", { name: "Copy · E.164" })
  fireEvent.click(screen.getByText(m.clear))
  screen.getByText(m.empty)
  expect(screen.queryByText(m.link)).toBeNull()
})
