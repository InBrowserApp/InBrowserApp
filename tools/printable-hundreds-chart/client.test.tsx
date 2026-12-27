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
function change(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
}
function click(label: string) {
  fireEvent.click(screen.getByText(label))
}
function grid() {
  return Array.from(
    document.querySelectorAll<HTMLButtonElement>(".hundreds-grid button")
  )
}
function sheets() {
  return Array.from(
    document.querySelectorAll<HTMLTableElement>(".hundreds-sheet")
  )
}

test("renders a complete chart before hydration and moves by ones and tens at a single tab stop", () => {
  const html = renderToString(view)
  expect(html).not.toContain("hundreds-pages")
  expect(html).toContain("Hide 100")
  render(view)
  const cells = grid()
  expect(cells.map((c) => Number(c.textContent))).toEqual(
    Array.from({ length: 100 }, (_, i) => i + 1)
  )
  cells[36]!.focus()
  function move(key: string, n: number) {
    fireEvent.keyDown(document.activeElement!, { key })
    expect(document.activeElement).toBe(cells[n - 1])
  }
  move("ArrowUp", 27)
  move("ArrowDown", 37)
  move("ArrowRight", 38)
  move("End", 40)
  move("ArrowRight", 40)
  move("Home", 31)
  move("ArrowLeft", 31)
  expect(cells.filter((c) => c.tabIndex === 0)).toEqual([cells[30]])
})

test("zero is a multiple and blank squares have an accessible location without giving the answer", () => {
  render(view)
  change(m.range, "99")
  change(m.multiples, "5")
  const cells = grid()
  expect(cells[0]!.textContent).toBe("0")
  expect(cells.at(-1)!.textContent).toBe("99")
  expect(
    document.querySelectorAll('.hundreds-grid td[data-multiple="true"]')
  ).toHaveLength(20)
  expect(cells[0]!.parentElement?.dataset.multiple).toBe("true")
  expect(
    document.getElementById(cells[35]!.getAttribute("aria-describedby")!)
      ?.textContent
  ).toBe("Multiple of 5")
  fireEvent.click(cells[35]!)
  expect(cells[35]!.hasAttribute("aria-describedby")).toBe(false)
  fireEvent.click(cells[35]!)
  fireEvent.click(cells[36]!)
  expect(cells[36]!.textContent).toBe("")
  expect(cells[36]!.getAttribute("aria-label")).toBe(
    "Reveal number in row 4, column 7"
  )
  expect(sheets()[0]!.rows[3]!.cells[6]!.textContent).toBe("")
  fireEvent.click(cells[36]!)
  expect(cells[36]!.textContent).toBe("36")
  expect(screen.getByRole<HTMLInputElement>("checkbox").disabled).toBe(true)
})

test("prints exactly the edited blanks with their matching answers and removes the key on restore", () => {
  vi.stubGlobal("print", vi.fn())
  render(view)
  click(m.blank)
  change(m.range, "99")
  expect(grid()[0]!.textContent).toBe("")
  change(m.range, "120")
  change(m.paper, "Letter")
  expect(grid().filter((c) => !c.textContent)).toHaveLength(120)
  fireEvent.click(grid()[119]!)
  fireEvent.click(screen.getByRole("checkbox"))
  expect(sheets()[1]!.querySelectorAll("strong")).toHaveLength(119)
  expect(sheets()[0]!.rows[11]!.cells[9]!.textContent).toBe("120")
  click(m.random)
  const blanks = grid().flatMap((c, i) => (c.textContent ? [] : [i + 1]))
  expect(blanks).toHaveLength(20)
  const [sheet, key] = sheets()
  expect(sheet!.parentElement?.dataset.size).toBe("Letter")
  expect(
    Array.from(sheet!.querySelectorAll("td"), (c) => c.textContent)
  ).toEqual(grid().map((c) => c.textContent))
  expect(
    Array.from(key!.querySelectorAll("strong"), (c) => Number(c.textContent))
  ).toEqual(blanks)
  click(m.print)
  expect(window.print).toHaveBeenCalledOnce()
  click(m.show)
  expect(sheets()).toHaveLength(1)
  expect(
    Array.from(sheets()[0]!.querySelectorAll("td")).every((c) => c.textContent)
  ).toBe(true)
})
