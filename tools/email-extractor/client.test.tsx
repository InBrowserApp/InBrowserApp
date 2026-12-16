import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { renderToString } from "react-dom/server"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import EmailExtractor from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const app = <EmailExtractor lang="en" messages={m} />
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const field = (name: string) =>
  screen.getByRole<HTMLTextAreaElement>("textbox", { name })

test("exports the displayed addresses and retains every occurrence on request", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(app)
  click(m.example)
  const output = field(m.output)
  expect(output.value).toBe("Ana@example.org\nsam+team@events.example.com")
  expect(screen.getByRole("status").textContent).toBe("Found 3 · Listed 2")
  fireEvent.click(screen.getByRole("checkbox"))
  expect(output.value).toBe(
    "Ana@example.org\nsam+team@events.example.com\nAna@EXAMPLE.ORG"
  )
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(output.value)
  click(m.download)
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("emails.txt")
  expect(await blob.text()).toBe(output.value)
  click(m.clear)
  expect(output.value).toBe("")
})
test("preserves a paste before hydration and keeps local-part case", () => {
  const container = document.body.appendChild(document.createElement("div"))
  container.innerHTML = renderToString(app)
  field(m.input).value = "Ana@Example.org ana@example.org Ana@example.org"
  render(app, { container, hydrate: true })
  expect(field(m.output).value).toBe("Ana@Example.org\nana@example.org")
  fireEvent.change(field(m.input), {
    target: { value: "name [at] example.org" },
  })
  expect(screen.getByRole("status").textContent).toBe(m.none)
})
