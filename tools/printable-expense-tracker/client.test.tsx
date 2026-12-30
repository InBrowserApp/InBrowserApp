import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { renderToString } from "react-dom/server"
import { afterEach, expect, it, vi } from "vitest"
import ExpenseTracker from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
it("keeps the preview and the one-page print form in sync", () => {
  const print = vi.fn()
  vi.stubGlobal("print", print)
  const view = render(<ExpenseTracker messages={m} />)
  const preview = view.container
  const output = document.querySelector(".expense-tracker-print")!
  expect(output.getAttribute("data-size")).toBe("A4")
  fireEvent.change(screen.getByLabelText(m.paper), {
    target: { value: "Letter" },
  })
  expect(output.getAttribute("data-size")).toBe("Letter")
  for (const sheet of [preview, output]) {
    expect(sheet.textContent).toContain(m.currency)
    expect(sheet.textContent).toContain(m.period)
    expect(sheet.querySelectorAll("tbody tr")).toHaveLength(20)
    expect(sheet.querySelectorAll("tbody td")).toHaveLength(100)
    expect(sheet.querySelector("tbody")?.textContent).toBe("")
    expect(
      Array.from(sheet.querySelectorAll("thead th"), (th) => th.textContent)
    ).toEqual([m.date, m.item, m.category, m.method, m.amount])
    const total = sheet.querySelector("tfoot th")
    expect(total?.textContent).toBe(m.total)
    expect(total?.getAttribute("colspan")).toBe("4")
    expect(sheet.querySelector("tfoot td")?.textContent).toBe("")
  }
  fireEvent.click(screen.getByRole("button", { name: m.print }))
  expect(print).toHaveBeenCalledOnce()
  view.unmount()
  expect(document.querySelector(".expense-tracker-print")).toBeNull()
})

it("keeps the blank preview available before hydration and print controls off the page", () => {
  const tracker = <ExpenseTracker messages={m} />
  const html = renderToString(tracker)
  expect(html).toContain("<table")
  expect(html).not.toContain("expense-tracker-print")
  const { container } = render(tracker)
  const region = container.querySelector<HTMLElement>('[role="region"]')!
  expect(region.tabIndex).toBe(0)
  expect(region.getAttribute("aria-label")).toBe(m.title)
  expect(
    document.querySelector(".expense-tracker-print :is(button, select)")
  ).toBeNull()
})
