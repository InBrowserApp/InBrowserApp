import { act } from "react"
import { createRoot, type Root } from "react-dom/client"
import { afterEach, beforeEach, expect, test, vi } from "vitest"

import Client from "./client"
import names from "./data/names.json"
import messages from "./messages/en.json"

let root: Root
let container: HTMLDivElement

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true)
  container = document.createElement("div")
  document.body.append(container)
  root = createRoot(container)
  act(() =>
    root.render(<Client lang="en" messages={messages} names={names.en} />)
  )
})

afterEach(() => {
  act(() => root.unmount())
  container.remove()
  vi.unstubAllGlobals()
})

function cell(number: number) {
  return container.querySelector<HTMLButtonElement>(
    `[data-element="${number}"]`
  )!
}

function heading() {
  return container.querySelector("h2")?.textContent
}

function button(name: string) {
  return [...container.querySelectorAll("button")].find(
    (candidate) =>
      (candidate.getAttribute("aria-label") ?? candidate.textContent) === name
  )!
}

function click(button: HTMLButtonElement) {
  act(() => button.click())
}

function key(target: HTMLElement, key: string) {
  act(() => {
    target.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, key }))
  })
}

function fill(value: string) {
  const input = container.querySelector("input")!
  const setValue = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value"
  )!.set!
  act(() => {
    setValue.call(input, value)
    input.dispatchEvent(new InputEvent("input", { bubbles: true }))
  })
  return input
}

test("shows all 118 entries and updates the panel by pointer or arrow-key selection", () => {
  expect(container.querySelectorAll("[data-element]")).toHaveLength(118)
  expect(heading()).toBe("Carbon")
  expect(cell(6).tabIndex).toBe(0)
  expect(cell(2).tabIndex).toBe(-1)
  click(cell(1))
  expect(heading()).toBe("Hydrogen")
  key(cell(1), "ArrowRight")
  expect(heading()).toBe("Helium")
  expect(document.activeElement).toBe(cell(2))
  key(cell(2), "ArrowUp")
  expect(heading()).toBe("Helium")
  key(cell(2), "End")
  expect(heading()).toBe("Oganesson")
  expect(container.textContent).toContain(messages.predicted)
  click(cell(57))
  expect(heading()).toBe("Lanthanum")
  expect(container.textContent).toContain("—")
})

test("uses the highest-ranked exact result and shows no-match recovery", () => {
  const field = fill("O")
  expect(heading()).toBe("Oxygen")
  expect(cell(8).disabled).toBe(false)
  expect(cell(20).disabled).toBe(true)
  key(field, "ArrowDown")
  expect(document.activeElement).toBe(cell(8))
  fill("26")
  expect(heading()).toBe("Iron")
  click(button(messages.list))
  expect(container.querySelectorAll("[data-element]")).toHaveLength(1)
  expect(cell(26).textContent).toContain("Iron")
  fill("xzyx")
  expect(container.querySelector('[role="status"]')?.textContent).toBe(
    messages.noResults
  )
  key(field, "ArrowDown")
  click(button(messages.clearSearch))
  expect(field.value).toBe("")
  expect(heading()).toBe("Carbon")
  expect(document.activeElement).toBe(field)
  click(button(messages.table))
  expect(container.querySelectorAll("[data-element]")).toHaveLength(118)
})

test("moves through the list using the keyboard", () => {
  click(button(messages.list))
  click(cell(3))
  key(cell(3), "ArrowDown")
  expect(heading()).toBe("Beryllium")
  expect(document.activeElement).toBe(cell(4))
})

test("keeps every filtered cell tabbable and lets the input method use arrows", () => {
  const field = fill("ch")
  expect(cell(17).tabIndex).toBe(0)
  expect(cell(24).tabIndex).toBe(0)
  expect(cell(43).tabIndex).toBe(0)
  expect(cell(6).tabIndex).toBe(-1)
  act(() => {
    field.focus()
    field.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: "ArrowDown",
        bubbles: true,
        isComposing: true,
      })
    )
  })
  expect(document.activeElement).toBe(field)
  click(button(messages.clearSearch))
  expect(heading()).toBe("Chlorine")
  expect(cell(24).tabIndex).toBe(-1)
})
