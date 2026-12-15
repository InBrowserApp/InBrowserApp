import { renderToString } from "react-dom/server"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import AddPrefixSuffix from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const tool = <AddPrefixSuffix messages={m} />
const edit = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
const button = (name: string) => screen.getByRole("button", { name })
const result = () => screen.getByLabelText<HTMLTextAreaElement>(m.result).value

test("previews an example, clears all text and copies literal wrapped rows", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(tool)
  fireEvent.click(button(m.example))
  expect(result()).toContain("https://example.com/news.html")
  fireEvent.click(button(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.source))
  expect(result()).toBe("")
  edit(m.source, "cat\n\ndog\n")
  edit(m.prefix, "[")
  edit(m.suffix, "]")
  expect(result()).toBe("[cat]\n\n[dog]\n")
  fireEvent.click(screen.getByRole("checkbox", { name: m.skip }))
  fireEvent.click(button(m.copy))
  await screen.findByRole("button", { name: m.copied })
  edit(m.suffix, "!")
  expect(button(m.copy)).toBeTruthy()
  expect(writeText).toHaveBeenCalledWith("[cat]\n[]\n[dog]\n")
  fireEvent.click(button(m.clear))
  expect(screen.getByRole("checkbox").getAttribute("aria-checked")).toBe("true")
})

test("preserves early edits and recovers from excessive expansion", () => {
  const container = document.body.appendChild(document.createElement("div"))
  container.innerHTML = renderToString(tool)
  edit(m.source, "a\n".repeat(2000))
  edit(m.prefix, "#")
  render(tool, { container, hydrate: true })
  expect(result()).toBe("#a\n".repeat(2000))
  edit(m.suffix, "!".repeat(1000))
  expect(screen.getByRole("alert").textContent).toBe(m.large)
  expect(button(m.copy)).toHaveProperty("disabled", true)
  expect(result()).toBe("")
  edit(m.suffix, "")
  expect(result()).toBe("#a\n".repeat(2000))
})
