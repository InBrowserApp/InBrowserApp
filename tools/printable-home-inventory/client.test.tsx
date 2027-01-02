import { afterEach, expect, test, vi } from "vitest"
import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import HomeInventory from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function setup() {
  const { container } = render(<HomeInventory messages={m} />)
  return {
    input: screen.getByRole("textbox"),
    preview: screen.getByRole("combobox", { name: m.preview }),
    paper: screen.getByRole("combobox", { name: m.paper }),
    print: screen.getByRole("button", { name: m.print }),
    output: document.querySelector(".inventory-print")!,
    container,
  }
}
function change(el: Element, value: string) {
  fireEvent.change(el, { target: { value } })
}
test("starts with a single reusable worksheet and prints the selected paper size", () => {
  const { input, preview, paper, print, output } = setup()
  const spy = vi.fn()
  vi.stubGlobal("print", spy)
  change(input, "  \n\n")
  expect(preview.hasAttribute("disabled")).toBe(true)
  expect(output.querySelectorAll("tbody tr")).toHaveLength(10)
  expect(output.querySelectorAll("th")).toHaveLength(7)
  expect(output.getAttribute("data-size")).toBe("A4")
  change(paper, "Letter")
  expect(output.getAttribute("data-size")).toBe("Letter")
  fireEvent.click(print)
  expect(spy).toHaveBeenCalledOnce()
})
test("previews one page but keeps every room in order including duplicates", () => {
  const { input, preview, container, output } = setup()
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  expect((input as HTMLTextAreaElement).value).toBe(m.sample)
  change(input, "  Hall\n  \nكراج\n Hall ")
  change(preview, "1")
  expect(container.querySelector("bdi")?.textContent).toBe("كراج")
  expect(
    Array.from(output.querySelectorAll("bdi"), (e) => e.textContent)
  ).toEqual(["Hall", "كراج", "Hall"])
  fireEvent.click(screen.getByRole("button", { name: m.clear }))
  expect(container.querySelector("bdi")?.textContent).toBe("")
  expect(output.querySelectorAll("table")).toHaveLength(1)
})
test("never prints stale or truncated rooms and recovers at both limits", () => {
  const { input, print, output } = setup()
  for (const value of ["a".repeat(33), "A\n".repeat(21)]) {
    change(input, value)
    expect(screen.getByRole("alert").textContent).toBe(m.limit)
    expect(print.hasAttribute("disabled")).toBe(true)
    expect(output.textContent).toBe(m.limit)
  }
  change(input, ("🏠".repeat(32) + "\n").repeat(20))
  expect(output.querySelectorAll("table")).toHaveLength(20)
  expect(print.hasAttribute("disabled")).toBe(false)
})
test("skips invisible pasted lines without removing joiners within names", () => {
  const { input, output } = setup()
  change(input, "Hall\u2028\u200b\n\u200f\u2029👩‍🔧\u0085\u202aGarage\u202c")
  expect(
    Array.from(output.querySelectorAll("bdi"), (el) => el.textContent)
  ).toEqual(["Hall", "👩‍🔧", "Garage"])
})
test("keeps the selected preview during edits and clamps it when pages disappear", () => {
  const { input, preview, container } = setup()
  change(input, "Hall\nBedroom\nOffice")
  change(preview, "2")
  change(input, "Hall\nBedroom\nOffice 2")
  expect(container.querySelector("bdi")?.textContent).toBe("Office 2")
  change(input, "Hall\nBedroom")
  expect(container.querySelector("bdi")?.textContent).toBe("Bedroom")
  expect((preview as HTMLSelectElement).value).toBe("1")
})
