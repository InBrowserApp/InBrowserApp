import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { renderToString } from "react-dom/server"
import { afterEach, expect, test, vi } from "vitest"
import Chart from "./client"
import m from "./messages/en.json"
const view = <Chart lang="en" messages={m} />
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("starts with an accessible 12 by 12 chart and a single tab stop", () => {
  expect(renderToString(view)).not.toContain("times-page")
  const { container } = render(view)
  expect(container.querySelectorAll("td button")).toHaveLength(144)
  expect(container.querySelectorAll('td button[tabindex="0"]')).toHaveLength(1)
  const cell = screen.getByRole("button", { name: "7 × 8 = 56" })
  cell.focus()
  fireEvent.click(cell)
  function move(key: string, expected: string) {
    fireEvent.keyDown(document.activeElement!, { key })
    expect(document.activeElement?.getAttribute("aria-label")).toBe(expected)
    expect(screen.getByRole("status").textContent).toBe(expected)
  }
  move("ArrowRight", "7 × 9 = 63")
  move("ArrowDown", "8 × 9 = 72")
  move("ArrowLeft", "8 × 8 = 64")
  move("ArrowUp", "7 × 8 = 56")
  move("Home", "7 × 1 = 7")
  move("ArrowLeft", "7 × 1 = 7")
  move("End", "7 × 12 = 84")
  move("ArrowRight", "7 × 12 = 84")
  move("Enter", "7 × 12 = 84")
  fireEvent.keyDown(document.activeElement!, { key: "ArrowLeft", altKey: true })
  expect(document.activeElement?.textContent).toBe("84")
})
test("keeps a valid selection when shrinking the chart and hides only print answers", () => {
  vi.stubGlobal("print", vi.fn())
  const { container } = render(view)
  const [size, paper] = screen.getAllByRole("combobox")
  fireEvent.change(size!, { target: { value: "20" } })
  fireEvent.click(
    container.querySelector("tbody tr:last-child td:last-child button")!
  )
  expect(screen.getByRole("status").textContent).toBe("20 × 20 = 400")
  fireEvent.change(size!, { target: { value: "9" } })
  expect(screen.getByRole("status").textContent).toBe("9 × 9 = 81")
  const page = document.querySelector(".times-page")!
  expect(page.querySelector("td")?.textContent).toBe("1")
  fireEvent.change(paper!, { target: { value: "Letter" } })
  fireEvent.click(screen.getByRole("checkbox"))
  expect(page.getAttribute("data-size")).toBe("Letter")
  expect(page.querySelector("caption")?.textContent).toBe(m.practice)
  expect(page.querySelectorAll("td:empty")).toHaveLength(81)
  expect(container.querySelector("td")?.textContent).toBe("1")
  fireEvent.click(screen.getByRole("button", { name: m.print }))
  expect(window.print).toHaveBeenCalledOnce()
})
