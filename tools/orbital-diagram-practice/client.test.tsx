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
    root.render(<Client lang="en" names={names.en} messages={messages} />)
  )
})

afterEach(() => {
  act(() => root.unmount())
  container.remove()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

function button(text: string) {
  return [...container.querySelectorAll("button")].find(
    (candidate) => candidate.textContent === text
  )!
}

function orbital(subshell: string, index: number) {
  const label = `\u2066${subshell}\u2069 orbital ${index} with electron count `
  return container.querySelector<HTMLButtonElement>(
    `button[aria-label^="${label}"]`
  )!
}

function click(target: HTMLButtonElement, repetitions = 1) {
  for (let index = 0; index < repetitions; index++) act(() => target.click())
}

function status() {
  return container.querySelector('[role="status"]')?.textContent
}

test("keeps the attempt while viewing the answer and supports clearing it", () => {
  const select = container.querySelector("select")!
  expect(select.options).toHaveLength(36)
  expect(select.value).toBe("7")
  expect(button(messages.clear).disabled).toBe(true)
  click(orbital("1s", 1))
  expect(orbital("1s", 1).textContent).toBe("↑")
  click(button(messages.check))
  expect(status()).toBe("Use 7 electrons for this neutral atom.")
  click(button(messages.showAnswer))
  expect(button(messages.back).getAttribute("aria-expanded")).toBe("true")
  expect(button(messages.check)).toBeUndefined()
  expect(container.textContent).toContain("1s² 2s² 2p³")
  expect(container.querySelectorAll('[role="img"]')).toHaveLength(18)
  click(button(messages.back))
  expect(orbital("1s", 1).textContent).toBe("↑")
  click(button(messages.clear))
  expect(orbital("1s", 1).textContent).toBe("")
  expect(status()).toBe("")
})

test("gives targeted feedback for mistakes and accepts a corrected diagram", () => {
  click(orbital("1s", 1), 2)
  click(orbital("2s", 1))
  click(orbital("2p", 1), 2)
  click(orbital("2p", 2), 2)
  click(button(messages.check))
  expect(status()).toContain("Recheck the number of electrons in")
  expect(status()).toContain("2s")
  click(orbital("2s", 1))
  click(orbital("2p", 2), 2)
  click(button(messages.check))
  expect(status()).toContain("orbitals singly before pairing electrons")
  expect(status()).toContain("2p")
  click(orbital("2p", 1), 2)
  expect(status()).toBe("")
  click(orbital("2p", 3))
  click(button(messages.check))
  expect(status()).toBe(messages.correct)
})

test("picking an element or a fresh challenge starts with empty boxes", () => {
  click(orbital("1s", 1))
  click(button(messages.showAnswer))
  const select = container.querySelector("select")!
  act(() => {
    select.value = "29"
    select.dispatchEvent(new Event("change", { bubbles: true }))
  })
  expect(container.querySelector("h2")?.textContent).toBe("Copper")
  expect(orbital("1s", 1).textContent).toBe("")
  vi.spyOn(Math, "random").mockReturnValue(0)
  click(button(messages.newChallenge))
  expect(select.value).toBe("1")
  expect(container.querySelector("h2")?.textContent).toBe("Hydrogen")
})
