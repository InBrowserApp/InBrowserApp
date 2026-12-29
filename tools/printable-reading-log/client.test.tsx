import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { renderToString } from "react-dom/server"
import { afterEach, expect, it, vi } from "vitest"
import ReadingLog from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

const view = <ReadingLog lang="en" messages={m} />
const dates = (root: Element) =>
  Array.from(root.querySelectorAll("time"), (t) => t.dateTime)
it("starts on the local calendar day and prints the same seven days as the preview", () => {
  vi.useFakeTimers({ toFake: ["Date"] })
  vi.setSystemTime(new Date(2026, 11, 30, 23, 55))
  expect(renderToString(view)).not.toContain("<table")
  const { container, unmount } = render(view)
  const paper = document.querySelector(".reading-print")!
  for (const root of [container, paper]) {
    expect(dates(root)[0]).toBe("2026-12-30")
    expect(dates(root)[6]).toBe("2027-01-05")
    expect(root.querySelectorAll("tbody tr")).toHaveLength(7)
    expect(root.querySelectorAll("tbody td")).toHaveLength(35)
    expect(root.querySelector("tfoot th")?.textContent).toBe(m.total)
  }
  unmount()
  expect(document.querySelector(".reading-print")).toBeNull()
})

it("keeps the selected week when printing an undated copy", () => {
  vi.stubGlobal("print", vi.fn())
  const { container } = render(view)
  fireEvent.change(screen.getByLabelText(m.start), {
    target: { value: "2024-02-27" },
  })
  fireEvent.change(screen.getByLabelText(m.paper), {
    target: { value: "Letter" },
  })
  const paper = document.querySelector(".reading-print")!
  expect(paper.getAttribute("data-size")).toBe("Letter")
  const layout = screen.getByLabelText(m.layout)
  fireEvent.change(layout, { target: { value: "blank" } })
  expect(dates(container)).toEqual([])
  expect(dates(paper)).toEqual([])
  expect(paper.querySelectorAll("tbody tr")).toHaveLength(15)
  fireEvent.click(screen.getByRole("button"))
  expect(window.print).toHaveBeenCalledOnce()
  fireEvent.change(layout, { target: { value: "weekly" } })
  expect(dates(paper)).toEqual([
    "2024-02-27",
    "2024-02-28",
    "2024-02-29",
    "2024-03-01",
    "2024-03-02",
    "2024-03-03",
    "2024-03-04",
  ])
  expect(dates(container)).toEqual(dates(paper))
})

it("removes stale print content for an invalid week and lets the user recover", () => {
  render(view)
  const input = screen.getByLabelText(m.start)
  const print = screen.getByRole<HTMLButtonElement>("button")
  fireEvent.change(input, { target: { value: "9999-12-26" } })
  expect(print.disabled).toBe(true)
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(document.querySelector("table")).toBeNull()
  const paper = document.querySelector(".reading-print")!
  expect(paper.textContent).toBe(m.invalid)
  fireEvent.change(input, { target: { value: "" } })
  expect(print.disabled).toBe(false)
  expect(dates(paper)).toEqual([])
  expect(paper.querySelectorAll("tbody tr")).toHaveLength(7)
  fireEvent.change(input, { target: { value: "9999-12-25" } })
  expect(dates(paper)[6]).toBe("9999-12-31")
})

it.each(["keyUp", "blur"] as const)(
  "recovers from an incomplete native date on %s after clearing every segment",
  (event) => {
    render(view)
    const input = screen.getByLabelText<HTMLInputElement>(m.start)
    const print = screen.getByRole<HTMLButtonElement>("button")
    const validity = { badInput: true }
    Object.defineProperty(input, "validity", { value: validity })
    fireEvent.change(input, { target: { value: "" } })
    expect(print.disabled).toBe(true)
    fireEvent.change(screen.getByLabelText(m.layout), {
      target: { value: "blank" },
    })
    expect(print.disabled).toBe(false)
    fireEvent.change(screen.getByLabelText(m.layout), {
      target: { value: "weekly" },
    })
    expect(print.disabled).toBe(true)
    validity.badInput = false
    fireEvent[event](input)
    expect(print.disabled).toBe(false)
  }
)
