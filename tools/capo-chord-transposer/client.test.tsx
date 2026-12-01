import { act } from "react"
import { createRoot, type Root } from "react-dom/client"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import CapoChordTransposer from "./client"
import messages from "./messages/en.json"

let container: HTMLDivElement
let root: Root

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true)
  container = document.createElement("div")
  document.body.append(container)
  root = createRoot(container)
  act(() => root.render(<CapoChordTransposer messages={messages} />))
})

afterEach(() => {
  act(() => root.unmount())
  container.remove()
  vi.unstubAllGlobals()
})

function select(index: number, value: string) {
  const control = container.querySelectorAll("select")[index]!
  act(() => {
    control.value = value
    control.dispatchEvent(new Event("change", { bubbles: true }))
  })
}

function edit(value: string) {
  const input = container.querySelector("textarea")!
  act(() => {
    Object.getOwnPropertyDescriptor(
      HTMLTextAreaElement.prototype,
      "value"
    )!.set!.call(input, value)
    input.dispatchEvent(new Event("input", { bubbles: true }))
  })
}

function result() {
  return container.querySelector("textarea[readonly]") as HTMLTextAreaElement
}

describe("capo chord transposer", () => {
  it("converts the example both ways without an extra submit action", () => {
    expect(result().value).toBe("A   E/G#   F#m   D")
    select(0, "toShapes")
    const example = [...container.querySelectorAll("button")].find(
      (button) => button.textContent === messages.example
    )!
    act(() => example.click())
    expect(result().value).toBe("G   D/F#   Em   C")
    select(1, "0")
    expect(result().value).toBe("A   E/G#   F#m   D")
  })

  it("restores a usable result when the user corrects a bad symbol", () => {
    edit("J7")
    expect(container.querySelector("[role=status]")?.textContent).toContain(
      "J7"
    )
    expect(result().value).toBe("")
    expect([...container.querySelectorAll("button")].at(-1)?.disabled).toBe(
      true
    )
    edit("B")
    select(2, "flats")
    expect(result().value).toBe("Db")
    expect(container.querySelector("[role=status]")?.textContent).toBe("")
    expect([...container.querySelectorAll("button")].at(-1)?.disabled).toBe(
      false
    )
  })
})
