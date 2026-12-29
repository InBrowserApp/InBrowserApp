import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import TenFrames from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function change(name: string, value: string) {
  fireEvent.change(screen.getByRole("combobox", { name }), {
    target: { value },
  })
}
function button(name: string) {
  return screen.getByRole<HTMLButtonElement>("button", { name })
}
function pages() {
  return [...document.querySelectorAll(".ten-frame-print svg")]
}
const view = <TenFrames lang="en" messages={m} />

it("distinguishes blank templates from zero and prints the chosen paper", () => {
  const print = vi.fn()
  vi.stubGlobal("print", print)
  const { container } = render(view)
  expect(pages()).toHaveLength(1)
  within(container).getByRole("img", { name: m.blankSinglePage })
  expect(pages()[0]!.querySelectorAll("path")).toHaveLength(3)
  expect(pages()[0]!.querySelector("text,circle")).toBeNull()
  change(m.content, "one")
  change(m.number, "0")
  expect(pages()[0]!.textContent).toBe("0")
  expect(pages()[0]!.querySelector("circle")).toBeNull()
  change(m.paper, "letter")
  expect(pages()[0]!.getAttribute("viewBox")).toBe("0 0 215.9 279.4")
  fireEvent.click(button(m.print))
  expect(print).toHaveBeenCalledOnce()
})

it("fills both rows in order before starting the next frame", () => {
  const { container } = render(view)
  change(m.layout, "double")
  expect(pages()[0]!.querySelectorAll("path")).toHaveLength(4)
  within(container).getByRole("img", { name: m.blankDoublePage })
  change(m.content, "one")
  change(m.number, "17")
  const paths = pages()[0]!.querySelectorAll("path")
  expect(
    [...paths].map((p) => p.parentElement!.querySelectorAll("circle").length)
  ).toEqual([10, 7])
  expect(
    [...paths[1]!.parentElement!.querySelectorAll("circle")].map((c) => [
      c.getAttribute("cx"),
      c.getAttribute("cy"),
    ])
  ).toEqual([
    ["10", "10"],
    ["30", "10"],
    ["50", "10"],
    ["70", "10"],
    ["90", "10"],
    ["10", "30"],
    ["30", "30"],
  ])
  fireEvent.click(screen.getByText(m.labels))
  expect(pages()[0]!.querySelector("text")).toBeNull()
  change(m.layout, "single")
  expect(pages()[0]!.querySelectorAll("circle")).toHaveLength(10)
  screen.getByDisplayValue("10")
  change(m.layout, "double")
  screen.getByDisplayValue("17")
  expect(pages()[0]!.querySelectorAll("circle")).toHaveLength(17)
})

it("keeps all 21 cards in print while paging through the preview", () => {
  const { container } = render(view)
  change(m.content, "set")
  expect(pages().map((p) => p.querySelectorAll("rect").length)).toEqual([11])
  change(m.layout, "double")
  expect(pages().map((p) => p.querySelectorAll("rect").length)).toEqual([
    8, 8, 5,
  ])
  pages()
    .flatMap((p) => [...p.querySelectorAll("rect")])
    .forEach((rect, n) => {
      const card = rect.parentElement!
      expect(card.querySelector("text")!.textContent).toBe(String(n))
      expect(card.querySelectorAll("circle")).toHaveLength(n)
    })
  expect(button(m.previous).disabled).toBe(true)
  button(m.next).focus()
  fireEvent.click(button(m.next))
  expect(document.activeElement).toBe(button(m.next))
  fireEvent.click(button(m.next))
  expect(document.activeElement).toBe(button(m.previous))
  expect(button(m.next).disabled).toBe(true)
  screen.getByText("Page 3 of 3")
  expect(pages()).toHaveLength(3)
  fireEvent.click(screen.getByRole("checkbox", { name: m.labels }))
  const preview = within(container).getByRole("img")
  const last = pages()[2]!
  expect(last.closest('[aria-hidden="true"]')).toBeNull()
  expect(last.getAttribute("aria-label")).toContain("Number of dots: 20")
  expect(preview.querySelector("text")).toBeNull()
  expect(preview.querySelectorAll("circle")).toHaveLength(
    16 + 17 + 18 + 19 + 20
  )
  for (const page of pages()) expect(page.querySelector("text")).toBeNull()
  fireEvent.click(button(m.previous))
  fireEvent.click(button(m.previous))
  expect(document.activeElement).toBe(button(m.next))
  fireEvent.click(button(m.next))
  change(m.content, "blank")
  change(m.content, "set")
  screen.getByText("Page 1 of 3")
})

it("keeps the numeric range in ascending order in RTL frame options", () => {
  render(<TenFrames lang="he" messages={m} />)
  const options = screen.getByRole<HTMLSelectElement>("combobox", {
    name: m.layout,
  }).options
  expect(options[0]?.textContent).toContain("\u20660–10\u2069")
  expect(options[1]?.textContent).toContain("\u20660–20\u2069")
})
