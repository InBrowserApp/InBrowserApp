import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { renderToString } from "react-dom/server"
import { afterEach, expect, it, vi } from "vitest"
import Checklist from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const view = <Checklist messages={m} />
const fill = (value: string) =>
  fireEvent.change(screen.getByRole("textbox", { name: m.items }), {
    target: { value },
  })
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))

it("starts with a blank page, prints the selected paper and clears the example", () => {
  vi.stubGlobal("print", vi.fn())
  expect(renderToString(view)).not.toContain("checklist-print")
  const { container, unmount } = render(view)
  expect(container.querySelectorAll("li")).toHaveLength(22)
  click(m.example)
  expect(container.querySelector("h2")!.textContent).toBe(m.sampleTitle)
  expect(document.activeElement).toBe(
    screen.getByRole("textbox", { name: m.items })
  )
  fireEvent.change(screen.getByLabelText(m.paper), {
    target: { value: "Letter" },
  })
  click(m.print)
  expect(window.print).toHaveBeenCalledOnce()
  expect(
    document.querySelector('.checklist-print[data-size="Letter"] ul')?.innerHTML
  ).toBe(container.querySelector("ul")!.innerHTML)
  click(m.clear)
  click(m.clear)
  expect(container.querySelector("h2")!.textContent).toBe("")
  expect(container.querySelector("ul")!.children).toHaveLength(22)
  unmount()
  expect(document.querySelector(".checklist-print")).toBeNull()
})

it("resets pasted checkboxes while preserving order, duplicates and meaningful prefixes", () => {
  const { container } = render(view)
  fireEvent.change(screen.getByLabelText(m.title), {
    target: { value: "  Departure  " },
  })
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: m.example }).disabled
  ).toBe(true)
  fill("[ ]\n- [x]\n☐")
  expect(container.querySelectorAll("li")).toHaveLength(22)
  fill(
    " - [x] Pack\r\n\n* [ ] Keys\n- ☑ Water\n☑️ Wallet\n• Pack\n[ ] Key\n-10°C\n[ID] 4\n- Tape\n+ [x] Cable\n☐鍵\n+44 123\n• [x] Sleep\n- [ ]\n☑\n+ ☐鍵\n[x]ray"
  )
  expect(container.querySelector("h2")!.textContent).toBe("Departure")
  expect(
    Array.from(container.querySelectorAll("li")).map((li) => li.textContent)
  ).toEqual([
    "Pack",
    "Keys",
    "Water",
    "Wallet",
    "Pack",
    "Key",
    "-10°C",
    "[ID] 4",
    "Tape",
    "Cable",
    "鍵",
    "+44 123",
    "Sleep",
    "鍵",
    "[x]ray",
  ])
})

it.each(["X\n".repeat(501), "x".repeat(100001)])(
  "keeps oversized input for editing without a stale printout",
  (text) => {
    const { container } = render(view)
    fill(text)
    expect(screen.getByRole("alert").textContent).toBe(m.large)
    expect(screen.getByLabelText<HTMLTextAreaElement>(m.items).value).toBe(text)
    expect(screen.getByText(m.print).hasAttribute("disabled")).toBe(true)
    expect(document.querySelector(".checklist-print")?.textContent).toBe(
      m.large
    )
    fill("x\n".repeat(500))
    expect(container.querySelectorAll("li")).toHaveLength(500)
    expect(screen.getByText(m.print).hasAttribute("disabled")).toBe(false)
  }
)
