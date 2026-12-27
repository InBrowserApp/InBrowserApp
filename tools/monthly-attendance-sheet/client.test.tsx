import { afterEach, it, expect, vi } from "vitest"
import { render, screen, cleanup, fireEvent } from "@testing-library/react"
import Sheet from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function setup() {
  render(<Sheet lang="en" messages={m} />)
  return {
    fill: (label: string, value: string) =>
      fireEvent.change(screen.getByLabelText(label), { target: { value } }),
    select: (label: string, value: string) =>
      fireEvent.change(screen.getByRole("combobox", { name: label }), {
        target: { value },
      }),
    click: (name: string) =>
      fireEvent.click(screen.getByRole("button", { name })),
    pages: () =>
      document.querySelectorAll(".attendance-print .attendance-page"),
  }
}
it("previews one sheet, prints all dates and names and keeps the selected page while editing", () => {
  const { fill, select, click, pages } = setup()
  const print = vi.fn()
  vi.stubGlobal("print", print)
  expect(pages()[0]?.querySelectorAll("tbody tr")).toHaveLength(15)
  fill(m.title, "Dance")
  fill(m.year, "2024")
  select(m.month, "1")
  select(m.paper, "letter")
  for (const day of ["Monday", "Wednesday", "Friday"]) click(day)
  fill(m.names, "Sam\n".repeat(15) + "Jo")
  expect(pages()).toHaveLength(2)
  expect(pages()[0]?.parentElement?.dataset.paper).toBe("letter")
  for (const page of pages()) {
    expect(page.querySelectorAll("thead th")).toHaveLength(12)
    expect(page.textContent).toContain("Dance")
    expect(
      page.querySelector('th[aria-label="Thursday 1, February 2024"]')
        ?.textContent
    ).toBe("Thu1")
    expect(
      page.querySelector('th[aria-label="Tuesday 6, February 2024"]')
        ?.textContent
    ).toBe("Tue6")
  }
  click(m.next)
  expect(screen.getByRole("region").textContent).toContain("Jo")
  fill(m.names, "Sam\n".repeat(15) + "Joanne")
  expect(screen.getByRole("region").textContent).toContain("Joanne")
  click(m.zoomIn)
  click(m.zoomOut)
  click(m.previous)
  click(m.print)
  expect(print).toHaveBeenCalledOnce()
  click(m.next)
  fill(m.names, "First")
  expect(screen.queryByRole("status")).toBeNull()
  expect(screen.getByRole("region").textContent).toContain("First")
})
it("blocks invalid printing without discarding edits", () => {
  const { click, fill, pages } = setup()
  fill(m.title, "A".repeat(49))
  fill(m.year, "0")
  fill(m.names, "Jo\n" + "a".repeat(33))
  expect(screen.getByText(m.longName.replace("{line}", "2"))).toBeTruthy()
  fill(m.names, "A\n".repeat(151))
  for (const day of ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"])
    click(day)
  expect(screen.getAllByRole("alert")).toHaveLength(4)
  expect(pages()).toHaveLength(0)
  click("Sunday")
  fill(m.year, "２０２４")
  fill(m.title, "Sunday club")
  fill(m.names, "Jo")
  expect(pages()).toHaveLength(1)
})
