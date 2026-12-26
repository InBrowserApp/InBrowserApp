import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { it, afterEach, expect, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Calculator from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)
it("loads an example, handles a partial row, removes it and exports", () => {
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const result = screen.getByRole("status")
  click(m.example)
  expect(result.textContent).toContain("21.45")
  click(m.add)
  expect(result.textContent).toContain(m.empty)
  const row = within(screen.getByRole("group", { name: "Trip 3" }))
  const fill = (label: string, value: string) =>
    fireEvent.change(row.getByLabelText(label), { target: { value } })
  fill("Distance (mi)", "-1")
  expect(row.getByText(m.distanceError)).toBeTruthy()
  fill("Distance (mi)", "10")
  fill(m.note, "Meeting")
  fill("Date · Optional", "2026-05-10")
  fireEvent.click(row.getByRole("checkbox"))
  expect(result.textContent).toContain("34.45")
  click("Remove trip 2")
  expect(result.textContent).toContain("29.25")
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "km" } })
  expect(result.textContent).toContain("45 km")
  click(m.download)
  expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "mileage-log.csv")
  click(m.clear)
  expect(result.textContent).toContain(m.empty)
  fireEvent.change(screen.getByLabelText("Rate per km"), {
    target: { value: "0" },
  })
  expect(screen.getByText(m.rateError)).toBeTruthy()
})
it("defaults to kilometers and loads a decimal-comma example in German", () => {
  render(<Calculator lang="de" messages={m} />)
  expect(screen.getByLabelText("Rate per km")).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  expect(screen.getByRole("status").textContent).toContain("21,45")
  expect(screen.getByRole("status").textContent).toContain("33 km")
})

it("keeps the surviving trip's native date input and replaces it on clear", () => {
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  click(m.example)
  const second = screen.getAllByLabelText("Date · Optional")[1]
  click("Remove trip 1")
  expect(screen.getByLabelText("Date · Optional")).toBe(second)
  click(m.clear)
  expect(screen.getByLabelText("Date · Optional")).not.toBe(second)
})
