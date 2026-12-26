import { afterEach, it, expect, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import SignIn from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function setup() {
  render(<SignIn messages={m} />)
  return {
    button: screen.getByRole("button", { name: m.print }),
    fill: (label: string, value: string) =>
      fireEvent.change(screen.getByLabelText(label), { target: { value } }),
    rows: (value: string) =>
      fireEvent.change(screen.getByRole("spinbutton"), { target: { value } }),
    pages: () => document.querySelectorAll(".signin-print .signin-page"),
  }
}
it("previews one page but prints all numbered rows with repeated custom headings", () => {
  const { rows, fill, pages, button } = setup()
  const print = vi.fn()
  vi.stubGlobal("print", print)
  expect(pages()).toHaveLength(1)
  fill(m.title, "Workshop")
  fill("Column 2", "Team")
  rows("45")
  expect(pages()).toHaveLength(3)
  expect(
    Array.from(pages(), (p) => p.querySelectorAll("tbody tr").length)
  ).toEqual([20, 20, 5])
  for (const p of pages()) {
    expect(p.textContent).toContain("Workshop")
    expect(p.textContent).toContain("Team")
  }
  const next = screen.getByRole("button", { name: m.next })
  fireEvent.click(next)
  fireEvent.click(next)
  expect(
    screen
      .getByRole("region")
      .querySelector("tbody")
      ?.textContent?.endsWith("45")
  ).toBeTruthy()
  fireEvent.click(button)
  expect(print).toHaveBeenCalledOnce()
  fireEvent.click(screen.getByRole("button", { name: m.previous }))
  expect(screen.getByRole("status").textContent).toBe("2 / 3")
  rows("1")
  expect(screen.queryByRole("status")).toBeNull()
  expect(pages()[0]?.querySelector("tbody")?.textContent).toBe("1")
})
it("switches formats and templates without losing the user title", () => {
  const { fill, pages } = setup()
  fill(m.title, "Open house")
  fill("Column 2", "Team")
  fill(m.template, "visitor")
  fill(m.paper, "letter")
  expect(pages()[0]?.parentElement?.dataset.paper).toBe("letter")
  expect(pages()[0]?.textContent).toContain("Open house")
  expect(pages()[0]?.textContent).toContain(m.departure)
  fill(m.template, "event")
  fill("Column 3", "")
  expect(pages()[0]?.textContent).toContain(m.email)
  expect(pages()[0]?.textContent).not.toContain(m.phone)
  fill(m.template, "meeting")
  expect(pages()[0]?.textContent).toContain("Team")
  fireEvent.click(screen.getByRole("button", { name: m.zoomIn }))
  fireEvent.click(screen.getByRole("button", { name: m.zoomOut }))
})
it("keeps invalid inputs editable while removing obsolete print pages", () => {
  const { rows, fill, pages, button } = setup()
  for (const v of ["", "1.5", "0", "201"]) {
    rows(v)
    expect(screen.getByRole("alert").textContent).toBe(m.invalid)
    expect(button.hasAttribute("disabled")).toBe(true)
    expect(pages()).toHaveLength(0)
  }
  rows("200")
  expect(pages()).toHaveLength(10)
  fill(m.title, "W".repeat(61))
  expect(screen.getByRole("alert").textContent).toBe(m.longTitle)
  fill(m.title, "W".repeat(60))
  fill("Column 1", "a".repeat(25))
  expect(screen.getByRole("alert").textContent).toBe(m.longColumn)
  fill("Column 1", "a".repeat(24))
  expect(button.hasAttribute("disabled")).toBe(false)
})
