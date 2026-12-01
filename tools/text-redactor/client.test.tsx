import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import TextRedactor from "./client"
import messages from "./messages/en.json"

function setup() {
  render(<TextRedactor lang="en" messages={messages} />)
  return {
    source: screen.getByRole<HTMLTextAreaElement>("textbox", {
      name: messages.original,
    }),
    output: screen.getByRole<HTMLTextAreaElement>("textbox", {
      name: messages.output,
    }),
    redact: screen.getByRole<HTMLButtonElement>("button", {
      name: messages.redact,
    }),
    copy: (name = messages.copy) =>
      screen.getByRole<HTMLButtonElement>("button", { name }),
  }
}

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

describe("Text Redactor", () => {
  it("loads an example, copies only the redacted result and resets after editing", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal("navigator", { clipboard: { writeText } })
    const { source, output, redact, copy } = setup()
    expect(redact.disabled).toBe(true)
    expect(copy().disabled).toBe(true)
    fireEvent.click(screen.getByRole("button", { name: messages.example }))
    expect(source.value).toBe(messages.exampleText)
    expect(document.activeElement).toBe(source)
    fireEvent.click(redact)
    expect(output.value).toBe(
      "Contact [EMAIL] or [PHONE].\nThe request came from [IP ADDRESS]."
    )
    expect(screen.getByRole("status").textContent).toBe("Replacements (3)")
    fireEvent.click(copy())
    await waitFor(() => expect(writeText).toHaveBeenCalledWith(output.value))
    await waitFor(() => expect(copy(messages.copied)).toBeTruthy())
    fireEvent.change(source, { target: { value: "Updated demo@example.com" } })
    expect(output.value).toBe("")
    expect(copy().disabled).toBe(true)
    fireEvent.click(redact)
    expect(output.value).toBe("Updated [EMAIL]")
    expect(copy().disabled).toBe(false)
    expect(writeText).toHaveBeenCalledTimes(1)
  })

  it("supports literal-only redaction and reports no matches", () => {
    const { source, output, redact } = setup()
    fireEvent.change(source, {
      target: { value: "Project A12 demo@example.com" },
    })
    for (const checkbox of screen.getAllByRole("checkbox"))
      fireEvent.click(checkbox)
    expect(redact.disabled).toBe(true)
    fireEvent.click(screen.getByText(messages.custom, { selector: "summary" }))
    const custom = screen.getByRole<HTMLTextAreaElement>("textbox", {
      name: messages.custom,
    })
    fireEvent.change(custom, { target: { value: "A12" } })
    fireEvent.click(redact)
    expect(output.value).toBe("Project [REDACTED] demo@example.com")
    fireEvent.change(custom, { target: { value: "a12" } })
    fireEvent.click(redact)
    expect(screen.getByRole("status").textContent).toBe(messages.noMatches)
    fireEvent.click(screen.getByRole("checkbox", { name: messages.email }))
    expect(output.value).toBe("")
    fireEvent.click(redact)
    expect(output.value).toBe("Project A12 [EMAIL]")
    fireEvent.click(screen.getByRole("button", { name: messages.clear }))
    expect(source.value).toBe("")
    expect(custom.value).toBe("")
    expect(output.value).toBe("")
    expect(document.activeElement).toBe(source)
  })
})
