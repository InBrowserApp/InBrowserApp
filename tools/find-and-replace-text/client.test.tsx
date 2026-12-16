import { renderToString } from "react-dom/server"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import FindAndReplaceText from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const tool = <FindAndReplaceText messages={m} />
const edit = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
const button = (name: string) => screen.getByRole("button", { name })
const result = () => screen.getByLabelText<HTMLTextAreaElement>(m.result).value

test("previews and copies literal multiline replacements without changing the source", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(tool)
  fireEvent.click(button(m.example))
  expect(result()).toContain("https://new.example/docs")
  fireEvent.click(button(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.source))
  expect(result()).toBe("")
  const source = "A.b\n[1]\na.b\n[1]\naxb\n[1]\n"
  edit(m.source, source)
  edit(m.find, "a.b\n[1]")
  expect(result()).toBe("A.b\n[1]\n\naxb\n[1]\n")
  edit(m.replace, "$&\n$1\\")
  fireEvent.click(screen.getByRole("checkbox", { name: m.match }))
  expect(screen.getByRole("status").textContent).toBe("Matches: 2")
  fireEvent.click(button(m.copy))
  await screen.findByRole("button", { name: m.copied })
  expect(writeText).toHaveBeenCalledWith("$&\n$1\\\n$&\n$1\\\naxb\n[1]\n")
  expect(screen.getByLabelText<HTMLTextAreaElement>(m.source).value).toBe(
    source
  )
  edit(m.find, "missing")
  expect(screen.getByRole("status").textContent).toBe(m.none)
  expect(result()).toBe(source)
  fireEvent.click(button(m.clear))
  expect(screen.getByRole("checkbox").getAttribute("aria-checked")).toBe("true")
})

test("preserves early edits, blocks excessive expansion and supports full deletion", () => {
  const container = document.body.appendChild(document.createElement("div"))
  container.innerHTML = renderToString(tool)
  edit(m.source, "a".repeat(2001))
  edit(m.find, "a")
  render(tool, { container, hydrate: true })
  expect(screen.getByPlaceholderText(m.deleted)).toBeTruthy()
  edit(m.replace, "!".repeat(1000))
  expect(screen.getByRole("alert").textContent).toBe(m.large)
  expect(button(m.copy)).toHaveProperty("disabled", true)
  expect(result()).toBe("")
  edit(m.replace, "aa")
  expect(result()).toBe("a".repeat(4002))
})
