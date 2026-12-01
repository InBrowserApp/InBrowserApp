import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import UrlTrackingCleaner from "./client"
import messages from "./messages/en.json"

function setup() {
  render(<UrlTrackingCleaner lang="en" messages={messages} />)
  return {
    input: screen.getByRole<HTMLTextAreaElement>("textbox", {
      name: messages.input,
    }),
    output: screen.getByRole<HTMLTextAreaElement>("textbox", {
      name: messages.output,
    }),
    button: (name: string) =>
      screen.getByRole<HTMLButtonElement>("button", { name }),
  }
}

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

describe("URL Tracking Parameter Remover", () => {
  it("updates the result as input changes and only confirms copying the current output", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal("navigator", { clipboard: { writeText } })
    const { input, output, button } = setup()
    expect(button(messages.copy).disabled).toBe(true)
    fireEvent.click(button(messages.example))
    expect(document.activeElement).toBe(input)
    expect(output.value).toBe(
      "https://example.com/search?q=coffee#results\nhttps://youtu.be/VIDEO_ID?t=90"
    )
    expect(screen.getByRole("status").textContent).toBe(
      messages.removedCount.replace("{count}", "2")
    )
    expect(
      screen.getByRole("list", { name: messages.removedNames }).textContent
    ).toBe("utm_sourcesi")
    fireEvent.click(button(messages.copy))
    await waitFor(() => expect(button(messages.copied)).toBeTruthy())
    expect(writeText).toHaveBeenCalledWith(output.value)
    fireEvent.change(input, {
      target: { value: "https://example.com/?q=fresh" },
    })
    expect(output.value).toBe("https://example.com/?q=fresh")
    expect(button(messages.copy).disabled).toBe(false)
    expect(screen.getByRole("status").textContent).toBe(messages.noTracking)
    fireEvent.click(button(messages.clear))
    expect(input.value).toBe("")
    expect(output.value).toBe("")
    expect(document.activeElement).toBe(input)
  })

  it("keeps signed and invalid lines visible, and avoids copying an invalid-only result", () => {
    const { input, output, button } = setup()
    const other = "example.com/?gclid=unchanged"
    fireEvent.change(input, { target: { value: other } })
    expect(button(messages.copy).disabled).toBe(true)
    expect(screen.getByRole("status").textContent).toContain(
      messages.otherCount.replace("{count}", "1")
    )
    const signed = "https://example.com/?sig=sample&gclid=unchanged"
    fireEvent.change(input, { target: { value: signed + "\n" + other } })
    expect(output.value).toBe(signed + "\n" + other)
    expect(button(messages.copy).disabled).toBe(false)
    expect(screen.getByRole("status").textContent).toContain(
      messages.signedCount.replace("{count}", "1")
    )
    expect(screen.getByRole("status").textContent).not.toContain(
      messages.noTracking
    )
  })
})
